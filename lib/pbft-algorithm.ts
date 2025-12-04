export type Phase = "pre-prepare" | "prepare" | "commit" | "reply"
export type NodeStatus = "primary" | "replica" | "faulty" | "synced"
export type MessageType = "pre-prepare" | "prepare" | "commit" | "reply"

export interface Message {
  from: number
  to: number
  type: MessageType
  round: number
  timestamp: number
  viewNumber: number
}

export interface NodeState {
  id: number
  status: NodeStatus
  prepareCount: number
  commitCount: number
  view: number
  isFaulty: boolean
}

export class PBFTSimulator {
  private nodeCount: number
  private faultTolerance: number
  private nodes: Map<number, NodeState> = new Map()
  private messages: Message[] = []
  private messageHistory: Message[] = []
  private currentRound = 0
  private faultyNodes: Set<number> = new Set()
  private phases: Phase[] = ["pre-prepare", "prepare", "commit", "reply"]
  private currentPhaseIndex = 0

  constructor(nodeCount: number, faultTolerance: number) {
    this.nodeCount = nodeCount
    this.faultTolerance = faultTolerance
    this.initializeNodes()
  }

  get nodeCountValue() {
    return this.nodeCount
  }

  private initializeNodes() {
    for (let i = 0; i < this.nodeCount; i++) {
      this.nodes.set(i, {
        id: i,
        status: i === 0 ? "primary" : "replica",
        prepareCount: 0,
        commitCount: 0,
        view: 0,
        isFaulty: false,
      })
    }
  }

  setFaultyNodes(nodeIds: number[]) {
    this.faultyNodes = new Set(nodeIds)
    nodeIds.forEach((id) => {
      const node = this.nodes.get(id)
      if (node) {
        node.isFaulty = true
        node.status = "faulty"
      }
    })
  }

  async runConsensus() {
    this.messages = []
    this.currentRound = 0

    // Phase 1: Pre-Prepare
    await this.prePreparePhase()

    // Phase 2: Prepare
    await this.preparePhase()

    // Phase 3: Commit
    await this.commitPhase()

    // Phase 4: Reply
    await this.replyPhase()
  }

  private async prePreparePhase() {
    const primaryNode = 0

    // Primary sends pre-prepare messages to all replicas
    for (let i = 1; i < this.nodeCount; i++) {
      if (!this.faultyNodes.has(primaryNode) && !this.faultyNodes.has(i)) {
        const message: Message = {
          from: primaryNode,
          to: i,
          type: "pre-prepare",
          round: this.currentRound,
          timestamp: Date.now(),
          viewNumber: 0,
        }
        this.messages.push(message)
        this.messageHistory.push(message)
        await this.delay(200)
      }
    }
  }

  private async preparePhase() {
    // Replicas send prepare messages to all other nodes
    for (let i = 1; i < this.nodeCount; i++) {
      if (!this.faultyNodes.has(i)) {
        const node = this.nodes.get(i)
        if (node) node.prepareCount++

        // Send prepare to all others
        for (let j = 0; j < this.nodeCount; j++) {
          if (i !== j && !this.faultyNodes.has(j)) {
            const message: Message = {
              from: i,
              to: j,
              type: "prepare",
              round: this.currentRound,
              timestamp: Date.now(),
              viewNumber: 0,
            }
            this.messages.push(message)
            this.messageHistory.push(message)
            await this.delay(150)
          }
        }
      }
    }
  }

  private async commitPhase() {
    // Nodes commit after receiving sufficient prepares
    for (let i = 0; i < this.nodeCount; i++) {
      if (!this.faultyNodes.has(i)) {
        const node = this.nodes.get(i)
        if (node) {
          node.commitCount++
          node.status = "synced"
        }

        // Send commit messages
        for (let j = 0; j < this.nodeCount; j++) {
          if (i !== j && !this.faultyNodes.has(j)) {
            const message: Message = {
              from: i,
              to: j,
              type: "commit",
              round: this.currentRound,
              timestamp: Date.now(),
              viewNumber: 0,
            }
            this.messages.push(message)
            this.messageHistory.push(message)
            await this.delay(150)
          }
        }
      }
    }
  }

  private async replyPhase() {
    // Nodes send replies (simulation of consensus reached)
    for (let i = 0; i < this.nodeCount; i++) {
      if (!this.faultyNodes.has(i)) {
        const message: Message = {
          from: i,
          to: -1, // Broadcast
          type: "reply",
          round: this.currentRound,
          timestamp: Date.now(),
          viewNumber: 0,
        }
        this.messages.push(message)
        this.messageHistory.push(message)
        await this.delay(100)
      }
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  getMessageHistory(): Message[] {
    return this.messageHistory
  }

  getNodeStatuses() {
    const statuses: Record<number, NodeStatus> = {}
    this.nodes.forEach((node, id) => {
      statuses[id] = node.status
    })
    return statuses
  }

  reset() {
    this.messages = []
    this.messageHistory = []
    this.currentRound = 0
    this.currentPhaseIndex = 0
    this.initializeNodes()
  }
}
