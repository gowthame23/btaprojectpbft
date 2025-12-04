"use client"

import { useState, useCallback, useEffect } from "react"
import { PBFTSimulator, type Phase } from "@/lib/pbft-algorithm"
import NetworkVisualization from "./network-visualization"
import ConsensusControls from "./consensus-controls"
import MessageLog from "./message-log"
import FaultInjection from "./fault-injection"
import StepwalkThrough from "./stepwalk-through"
import StatisticsPanel from "./statistics-panel"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function PBFTVisualizer() {
  const [simulator, setSimulator] = useState<PBFTSimulator | null>(null)
  const [isSimulating, setIsSimulating] = useState(false)
  const [messages, setMessages] = useState<any[]>([])
  const [faultyNodes, setFaultyNodes] = useState<Set<number>>(new Set())
  const [currentPhase, setCurrentPhase] = useState<Phase>("pre-prepare")
  const [activeTab, setActiveTab] = useState("visualization")
  const [simulationTime, setSimulationTime] = useState(0)
  const [consensusReached, setConsensusReached] = useState(false)

  // Initialize simulator
  useEffect(() => {
    const newSimulator = new PBFTSimulator(4, 1)
    setSimulator(newSimulator)
  }, [])

  const handleStartConsensus = useCallback(async () => {
    if (!simulator) return

    setIsSimulating(true)
    setMessages([])
    setSimulationTime(0)
    setConsensusReached(false)
    simulator.reset()

    const startTime = Date.now()

    try {
      await simulator.runConsensus()
      setMessages(simulator.getMessageHistory())
      setCurrentPhase("reply")
      setConsensusReached(true)
      setSimulationTime(Date.now() - startTime)
    } finally {
      setIsSimulating(false)
    }
  }, [simulator])

  const handleReset = useCallback(() => {
    if (simulator) {
      simulator.reset()
      setMessages([])
      setCurrentPhase("pre-prepare")
      setFaultyNodes(new Set())
      setIsSimulating(false)
      setSimulationTime(0)
      setConsensusReached(false)
    }
  }, [simulator])

  const handleInjectFault = useCallback(
    (nodeId: number) => {
      if (isSimulating) return

      const newFaultyNodes = new Set(faultyNodes)
      if (newFaultyNodes.has(nodeId)) {
        newFaultyNodes.delete(nodeId)
      } else {
        newFaultyNodes.add(nodeId)
      }
      setFaultyNodes(newFaultyNodes)
      if (simulator) {
        simulator.setFaultyNodes(Array.from(newFaultyNodes))
      }
    },
    [faultyNodes, simulator, isSimulating],
  )

  const getNodeStatuses = useCallback(() => {
    if (!simulator) return {}
    return simulator.getNodeStatuses()
  }, [simulator])

  if (!simulator) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="space-y-4 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-cyan-400 border-t-cyan-600 mx-auto"></div>
          <p className="text-slate-700 font-semibold">Initializing PBFT Simulator...</p>
        </div>
      </div>
    )
  }

  const stats = {
    totalMessages: messages.length,
    messagesByType: {
      "pre-prepare": messages.filter((m) => m.type === "pre-prepare").length,
      prepare: messages.filter((m) => m.type === "prepare").length,
      commit: messages.filter((m) => m.type === "commit").length,
      reply: messages.filter((m) => m.type === "reply").length,
    },
    faultyNodesCount: faultyNodes.size,
    honestNodesCount: simulator.nodeCountValue - faultyNodes.size,
    simulationTime: simulationTime,
  }

  return (
    <div className="space-y-6">
      {consensusReached && (
        <div className="bg-gradient-to-r from-green-100 to-green-50 border-2 border-green-400 rounded-lg p-4 animate-pulse">
          <p className="text-green-900 font-bold text-center text-lg">✓ Consensus Reached!</p>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <Card className="bg-cyan-50 border-cyan-300 hover:border-cyan-500 transition-colors">
          <CardContent className="pt-4">
            <p className="text-xs text-slate-600 font-semibold">Nodes</p>
            <p className="text-2xl font-bold text-slate-900">{simulator.nodeCountValue}</p>
          </CardContent>
        </Card>
        <Card className="bg-green-50 border-green-300 hover:border-green-500 transition-colors">
          <CardContent className="pt-4">
            <p className="text-xs text-slate-600 font-semibold">Honest</p>
            <p className="text-2xl font-bold text-green-700">{stats.honestNodesCount}</p>
          </CardContent>
        </Card>
        <Card className="bg-red-50 border-red-300 hover:border-red-500 transition-colors">
          <CardContent className="pt-4">
            <p className="text-xs text-slate-600 font-semibold">Faulty</p>
            <p className="text-2xl font-bold text-red-700">{stats.faultyNodesCount}</p>
          </CardContent>
        </Card>
        <Card className="bg-orange-50 border-orange-300 hover:border-orange-500 transition-colors">
          <CardContent className="pt-4">
            <p className="text-xs text-slate-600 font-semibold">Messages</p>
            <p className="text-2xl font-bold text-orange-700">{stats.totalMessages}</p>
          </CardContent>
        </Card>
        <Card className="bg-purple-50 border-purple-300 hover:border-purple-500 transition-colors">
          <CardContent className="pt-4">
            <p className="text-xs text-slate-600 font-semibold">Time</p>
            <p className="text-2xl font-bold text-purple-700">{stats.simulationTime}ms</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-4xl grid-cols-4 bg-white border-2 border-cyan-200 rounded-lg p-1">
          <TabsTrigger
            value="visualization"
            className="text-xs md:text-sm font-semibold data-[state=active]:bg-cyan-500 data-[state=active]:text-white text-slate-700"
          >
            Network
          </TabsTrigger>
          <TabsTrigger
            value="stepwalk"
            className="text-xs md:text-sm font-semibold data-[state=active]:bg-cyan-500 data-[state=active]:text-white text-slate-700"
          >
            Walkthrough
          </TabsTrigger>
          <TabsTrigger
            value="details"
            className="text-xs md:text-sm font-semibold data-[state=active]:bg-cyan-500 data-[state=active]:text-white text-slate-700"
          >
            Messages
          </TabsTrigger>
          <TabsTrigger
            value="stats"
            className="text-xs md:text-sm font-semibold data-[state=active]:bg-cyan-500 data-[state=active]:text-white text-slate-700"
          >
            Stats
          </TabsTrigger>
        </TabsList>

        {/* Visualization Tab */}
        <TabsContent value="visualization" className="space-y-6 mt-6">
          <NetworkVisualization
            nodeCount={simulator.nodeCountValue}
            faultyNodes={Array.from(faultyNodes)}
            nodeStatuses={getNodeStatuses()}
            messages={messages}
            isSimulating={isSimulating}
          />

          <ConsensusControls
            onStart={handleStartConsensus}
            onReset={handleReset}
            isSimulating={isSimulating}
            currentPhase={currentPhase}
          />

          <FaultInjection
            nodeCount={simulator.nodeCountValue}
            faultyNodes={faultyNodes}
            onInjectFault={handleInjectFault}
            isSimulating={isSimulating}
            messages={messages}
          />
        </TabsContent>

        {/* Walkthrough Tab */}
        <TabsContent value="stepwalk" className="mt-6">
          <StepwalkThrough simulator={simulator} />
        </TabsContent>

        {/* Details Tab */}
        <TabsContent value="details" className="mt-6">
          <MessageLog messages={messages} />
        </TabsContent>

        {/* Statistics Tab */}
        <TabsContent value="stats" className="mt-6">
          <StatisticsPanel stats={stats} nodeCount={simulator.nodeCountValue} faultyNodes={faultyNodes} />
        </TabsContent>
      </Tabs>

      <Card className="bg-cyan-50 border-cyan-300">
        <CardHeader>
          <CardTitle className="text-base text-slate-900">Quick Start Guide</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 border border-cyan-200">
              <h4 className="font-bold text-slate-900 mb-2">1. Run Simulation</h4>
              <p className="text-sm text-slate-600">
                Click "Start Consensus" to watch nodes exchange messages and reach consensus.
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-cyan-200">
              <h4 className="font-bold text-slate-900 mb-2">2. Simulate Faults</h4>
              <p className="text-sm text-slate-600">
                Click node buttons to inject Byzantine faults. System tolerates f {"<"} (n-1)/3.
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-cyan-200">
              <h4 className="font-bold text-slate-900 mb-2">3. Learn Algorithm</h4>
              <p className="text-sm text-slate-600">
                Use Walkthrough tab for step-by-step learning of the PBFT consensus process.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
