"use client"

import { useState } from "react"
import type { PBFTSimulator } from "@/lib/pbft-algorithm"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Props {
  simulator: PBFTSimulator
}

const phases = [
  {
    name: "Pre-Prepare Phase",
    description: "The primary node selects a value and broadcasts a PRE-PREPARE message to all replica nodes.",
    steps: [
      {
        title: "Client Request Reception",
        content: "A client sends a request with operation details. The primary node receives this request.",
        pseudocode: `if request.client then
  store request
  assign sequence_number s
end if`,
      },
      {
        title: "Message Creation",
        content: "The primary creates a PRE-PREPARE message with the request, sequence number, and current view.",
        pseudocode: `msg := {
  type: PRE-PREPARE,
  view: v,
  sequence: s,
  request: req,
  digest: digest(req)
}`,
      },
      {
        title: "Broadcast to Replicas",
        content: "The primary broadcasts PRE-PREPARE to all replicas (not to itself).",
        pseudocode: `for each replica i in [1, n] do
  send msg to replica_i
end for`,
      },
      {
        title: "Local Logging",
        content: "The primary logs the message locally for safety and recovery purposes.",
        pseudocode: `log.add(msg)
prepare_count[s] := 1  // count self`,
      },
    ],
    details: [
      "Primary: Node 0 collects client request",
      "Assigns monotonic sequence number s",
      "Creates PRE-PREPARE(v, s, m) where v is view, m is request",
      "Sends to all replicas in parallel",
      "O(n) messages for this phase",
    ],
    complexity: "O(n)",
    quorum: "N/A - Primary only",
    invariant: "All replicas receive identical PRE-PREPARE",
  },
  {
    name: "Prepare Phase",
    description: "Replicas receive PRE-PREPARE, validate it, and send PREPARE messages to all nodes.",
    steps: [
      {
        title: "Message Validation",
        content: "Replica validates PRE-PREPARE authenticity and request format.",
        pseudocode: `if valid_signature(msg) and valid_format(msg.request) then
  accept_prepare := true
else
  reject := true
end if`,
      },
      {
        title: "Sequence Check",
        content: "Replica checks if sequence number is within valid range [h, H].",
        pseudocode: `h := low_watermark
H := high_watermark
if msg.sequence < h or msg.sequence > H then
  reject := true
end if`,
      },
      {
        title: "Value Acceptance",
        content: "If all checks pass, replica accepts the value and prepares to commit.",
        pseudocode: `if not reject then
  prepare_count[msg.sequence] += 1
  accepted_requests[msg.sequence] := msg.request
end if`,
      },
      {
        title: "PREPARE Broadcast",
        content: "Replica sends PREPARE message to all nodes (including primary).",
        pseudocode: `prepare_msg := {
  type: PREPARE,
  view: v,
  sequence: s,
  digest: digest(m)
}
broadcast(prepare_msg)`,
      },
    ],
    details: [
      "Each replica i validates PRE-PREPARE(v, s, m)",
      "Checks: valid signature, view matches, not received duplicate",
      "Sequence number h ≤ s ≤ H (within watermarks)",
      "If valid, sends PREPARE to all nodes",
      "Waits for ⌈(2n+1)/3⌉ PREPARE messages",
    ],
    complexity: "O(n²)",
    quorum: "⌈(2n+1)/3⌉ prepares",
    invariant: "Honest nodes send PREPARE only for valid PRE-PREPAREs",
  },
  {
    name: "Commit Phase",
    description: "After receiving sufficient PREPARE messages, nodes broadcast COMMIT messages.",
    steps: [
      {
        title: "Prepare Quorum Check",
        content: "Node counts received PREPARE messages and checks if quorum reached.",
        pseudocode: `prepare_quorum := ⌈(2n+1)/3⌉
if prepare_count[s] >= prepare_quorum then
  prepared := true
end if`,
      },
      {
        title: "Commit Predicate",
        content: "After preparing, node can safely commit without waiting for all PREPARE.",
        pseudocode: `# Guarantees: ≥ f+1 honest nodes prepared
# At least one will be in next round
# So value will not be replaced by another

if prepared then
  commit_count[s] := 1  # count self
end if`,
      },
      {
        title: "COMMIT Broadcast",
        content: "Node broadcasts COMMIT message indicating willingness to commit.",
        pseudocode: `commit_msg := {
  type: COMMIT,
  view: v,
  sequence: s,
  digest: digest(m)
}
broadcast(commit_msg)`,
      },
      {
        title: "Commit Execution",
        content: "After receiving sufficient COMMITs, execute request and update state.",
        pseudocode: `commit_quorum := ⌈(2n+1)/3⌉
if commit_count[s] >= commit_quorum then
  execute(request[s])
  state_updated := true
end if`,
      },
    ],
    details: [
      "Node prepares after receiving ⌈(2n+1)/3⌉ PREPARE",
      "This guarantees ≥ f+1 honest nodes prepared same value",
      "If view change occurs, safety is preserved",
      "Node broadcasts COMMIT to all peers",
      "Commits value after ⌈(2n+1)/3⌉ COMMIT messages",
    ],
    complexity: "O(n²)",
    quorum: "⌈(2n+1)/3⌉ commits",
    invariant: "No two honest nodes commit different values for same sequence",
  },
  {
    name: "Reply Phase",
    description: "Nodes reply to the client that consensus has been reached.",
    steps: [
      {
        title: "Committed State Check",
        content: "Node verifies that the value has been committed safely.",
        pseudocode: `if committed[s] and executed[s] then
  reply_ready := true
end if`,
      },
      {
        title: "Reply Generation",
        content: "Node generates REPLY with result of request execution.",
        pseudocode: `reply := {
  type: REPLY,
  timestamp: current_time,
  client_id: request.client_id,
  sequence: s,
  result: execute_result(request)
}`,
      },
      {
        title: "Send to Client",
        content: "Node sends REPLY directly to the requesting client.",
        pseudocode: `send(reply, request.client_address)
log.add(reply)  # log for audit trail`,
      },
      {
        title: "Client Finalization",
        content: "Client accepts request after receiving f+1 identical replies.",
        pseudocode: `replies_received := collect_replies(request_id)
if count_identical_replies(replies_received) >= f+1 then
  transaction_final := true
  update_client_state(result)
end if`,
      },
    ],
    details: [
      "Node sends REPLY to client with execution result",
      "Client needs ⌈(n+1)/2⌉ identical replies for safety",
      "Even if f nodes are faulty, f+1 honest nodes will reply correctly",
      "Transaction becomes final after client receives threshold",
      "Round completes successfully",
    ],
    complexity: "O(1) per node (point-to-point)",
    quorum: "⌈(n+1)/2⌉ identical replies",
    invariant: "All honest clients receive same result for same request",
  },
  {
    name: "View Change (Advanced)",
    description: "If primary fails, trigger view change to select new primary.",
    steps: [
      {
        title: "Timeout Detection",
        content: "Replica detects that primary has stopped making progress.",
        pseudocode: `if timeout_expired and not_received_preprepare then
  initiate_view_change := true
  new_view := current_view + 1
end if`,
      },
      {
        title: "VIEW-CHANGE Broadcast",
        content: "Node sends VIEW-CHANGE message with proof of prepared values.",
        pseudocode: `viewchange_msg := {
  type: VIEW-CHANGE,
  new_view: new_view,
  prepared_values: P,
  prepared_proofs: proof(P)
}
broadcast(viewchange_msg)`,
      },
      {
        title: "New Primary Selection",
        content: "New primary selected deterministically: p = new_view mod n",
        pseudocode: `new_primary := new_view mod n
backup_node := (new_view + 1) mod n
# Deterministic selection prevents multiple primaries`,
      },
      {
        title: "NEW-VIEW Message",
        content: "New primary collects VIEW-CHANGE messages and broadcasts proof.",
        pseudocode: `if primary_for_newview then
  collected := collect_viewchange_messages()
  new_view_msg := {
    type: NEW-VIEW,
    view: new_view,
    view_changes: collected
  }
  broadcast(new_view_msg)
end if`,
      },
    ],
    details: [
      "Timeout triggers view change mechanism",
      "Need ⌈(2n+1)/3⌉ VIEW-CHANGE messages",
      "New primary: p = v mod n",
      "New primary creates NEW-VIEW with proof",
      "Replicas verify and install new view",
      "Consensus resumes with new primary",
    ],
    complexity: "O(n²)",
    quorum: "⌈(2n+1)/3⌉ view-changes",
    invariant: "All prepared values are preserved across view changes",
  },
]

export default function StepwalkThrough({ simulator }: Props) {
  const [currentPhase, setCurrentPhase] = useState(0)
  const [currentStep, setCurrentStep] = useState(0)
  const [viewMode, setViewMode] = useState<"overview" | "detailed" | "code">("overview")

  const handleNextPhase = () => {
    if (currentPhase < phases.length - 1) {
      setCurrentPhase(currentPhase + 1)
      setCurrentStep(0)
    }
  }

  const handlePrevPhase = () => {
    if (currentPhase > 0) {
      setCurrentPhase(currentPhase - 1)
      setCurrentStep(0)
    }
  }

  const handleNextStep = () => {
    const phase = phases[currentPhase]
    if (currentStep < phase.steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else if (currentPhase < phases.length - 1) {
      handleNextPhase()
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    } else if (currentPhase > 0) {
      setCurrentPhase(currentPhase - 1)
      setCurrentStep(phases[currentPhase - 1].steps.length - 1)
    }
  }

  const phase = phases[currentPhase]
  const step = phase.steps[currentStep]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
        {phases.map((p, idx) => (
          <button
            key={idx}
            onClick={() => {
              setCurrentPhase(idx)
              setCurrentStep(0)
            }}
            className={`px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
              idx === currentPhase
                ? "bg-cyan-600 text-white border-2 border-cyan-400 shadow-lg"
                : "bg-white text-slate-700 hover:bg-cyan-50 border-2 border-cyan-200"
            }`}
          >
            {idx + 1}. {p.name.split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Phase Header */}
      <Card className="bg-white border-cyan-300 shadow-sm">
        <CardHeader className="bg-cyan-50 border-b border-cyan-200">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <CardTitle className="text-2xl text-slate-900 mb-2">{phase.name}</CardTitle>
              <CardDescription className="text-base text-slate-600">{phase.description}</CardDescription>
            </div>
            <div className="text-xs text-slate-600 text-right space-y-1 font-bold">
              <div>
                Phase {currentPhase + 1}/{phases.length}
              </div>
              <div className="text-green-700">
                Step {currentStep + 1}/{phase.steps.length}
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* View Mode Tabs */}
      <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as any)}>
        <TabsList className="grid w-full max-w-xs grid-cols-3 bg-white border-2 border-cyan-300 rounded-lg p-1">
          <TabsTrigger
            value="overview"
            className="text-xs font-bold data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-slate-700"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="detailed"
            className="text-xs font-bold data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-slate-700"
          >
            Detailed
          </TabsTrigger>
          <TabsTrigger
            value="code"
            className="text-xs font-bold data-[state=active]:bg-cyan-600 data-[state=active]:text-white text-slate-700"
          >
            Code
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4 mt-4">
          <Card className="bg-white border-cyan-300 shadow-sm">
            <CardHeader className="bg-cyan-50 border-b border-cyan-200">
              <CardTitle className="text-base text-slate-900">Phase Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-cyan-50 p-3 rounded border-2 border-cyan-300">
                  <p className="text-xs text-slate-600 font-bold mb-1">Message Complexity</p>
                  <p className="text-2xl font-bold text-green-700">{phase.complexity}</p>
                </div>
                <div className="bg-cyan-50 p-3 rounded border-2 border-cyan-300">
                  <p className="text-xs text-slate-600 font-bold mb-1">Quorum Required</p>
                  <p className="text-xl font-bold text-purple-700">{phase.quorum}</p>
                </div>
              </div>

              <div className="bg-cyan-50 p-3 rounded border-2 border-cyan-300">
                <p className="text-xs text-slate-600 font-bold mb-2">Key Invariant</p>
                <p className="text-sm text-slate-700 leading-relaxed">{phase.invariant}</p>
              </div>

              <ul className="space-y-2">
                {phase.details.map((detail, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-slate-700">
                    <span className="text-green-600 font-bold min-w-fit">✓</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Detailed Tab */}
        <TabsContent value="detailed" className="space-y-4 mt-4">
          <div className="space-y-2 mb-4">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {phase.steps.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentStep(idx)}
                  className={`px-3 py-1 rounded text-xs font-bold whitespace-nowrap transition-all ${
                    idx === currentStep
                      ? "bg-cyan-600 text-white border border-cyan-400"
                      : "bg-white text-slate-700 hover:bg-cyan-50 border border-cyan-300"
                  }`}
                >
                  {idx + 1}. {s.title}
                </button>
              ))}
            </div>
          </div>

          <Card className="bg-white border-cyan-300 shadow-sm">
            <CardHeader className="bg-cyan-50 border-b border-cyan-200">
              <CardTitle className="text-base text-slate-900">{step.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 mt-4">
              <p className="text-slate-700 leading-relaxed">{step.content}</p>
              <div className="bg-slate-100 p-3 rounded border-2 border-slate-300">
                <p className="text-xs text-slate-700 font-bold mb-2">Pseudocode:</p>
                <pre className="text-xs font-mono text-slate-900 overflow-x-auto">{step.pseudocode}</pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Code Tab */}
        <TabsContent value="code" className="mt-4">
          <Card className="bg-white border-cyan-300 shadow-sm">
            <CardHeader className="bg-cyan-50 border-b border-cyan-200">
              <CardTitle className="text-base text-slate-900">Full Phase Pseudocode</CardTitle>
            </CardHeader>
            <CardContent className="mt-4">
              <pre className="text-xs font-mono text-slate-900 bg-slate-100 p-4 rounded border-2 border-slate-300 overflow-x-auto">
                {phase.steps.map((s) => s.pseudocode).join("\n\n---\n\n")}
              </pre>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Navigation */}
      <div className="flex justify-between items-center gap-4">
        <Button
          onClick={handlePrevStep}
          disabled={currentPhase === 0 && currentStep === 0}
          variant="outline"
          className="border-2 border-orange-500 text-orange-700 hover:bg-orange-50 font-bold bg-white"
        >
          ◀ Previous
        </Button>
        <div className="text-sm text-slate-700 flex-1 text-center font-bold">
          Phase {currentPhase + 1}/{phases.length} • Step {currentStep + 1}/{phase.steps.length}
        </div>
        <Button
          onClick={handleNextStep}
          disabled={currentPhase === phases.length - 1 && currentStep === phase.steps.length - 1}
          className="bg-green-600 hover:bg-green-700 text-white font-bold"
        >
          Next ▶
        </Button>
      </div>
    </div>
  )
}
