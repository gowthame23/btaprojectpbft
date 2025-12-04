"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Phase } from "@/lib/pbft-algorithm"

interface Props {
  onStart: () => void
  onReset: () => void
  isSimulating: boolean
  currentPhase: Phase
}

export default function ConsensusControls({ onStart, onReset, isSimulating, currentPhase }: Props) {
  const phaseDescriptions: Record<Phase, { title: string; desc: string; color: string }> = {
    "pre-prepare": {
      title: "Pre-Prepare Phase",
      desc: "Primary broadcasts proposal to all replicas",
      color: "from-yellow-100 to-yellow-50 border-yellow-300",
    },
    prepare: {
      title: "Prepare Phase",
      desc: "Replicas acknowledge the proposal with prepare messages",
      color: "from-cyan-100 to-cyan-50 border-cyan-300",
    },
    commit: {
      title: "Commit Phase",
      desc: "Nodes commit after receiving sufficient prepare messages",
      color: "from-green-100 to-green-50 border-green-300",
    },
    reply: {
      title: "Reply Phase",
      desc: "Consensus reached, nodes send reply messages",
      color: "from-purple-100 to-purple-50 border-purple-300",
    },
  }

  const phase = phaseDescriptions[currentPhase]

  return (
    <Card className="bg-white border-cyan-300 hover:border-cyan-400 transition-colors shadow-sm">
      <CardHeader className="bg-cyan-50 border-b border-cyan-200">
        <CardTitle className="text-slate-900 text-lg">Consensus Controls</CardTitle>
        <CardDescription className="text-slate-600">Manage PBFT simulation and consensus rounds</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 mt-4">
        <div className={`space-y-2 bg-gradient-to-r ${phase.color} rounded-lg p-4 border-2`}>
          <p className="text-sm font-semibold text-slate-700">Current Phase</p>
          <p className="text-lg font-bold text-slate-900 capitalize">{phase.title}</p>
          <p className="text-sm text-slate-600">{phase.desc}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            onClick={onStart}
            disabled={isSimulating}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold text-base py-6 transition-all disabled:opacity-50"
            size="lg"
          >
            ▶ {isSimulating ? "Running..." : "Start Consensus"}
          </Button>
          <Button
            onClick={onReset}
            disabled={isSimulating}
            variant="outline"
            className="flex-1 border-2 border-orange-500 text-orange-700 hover:bg-orange-50 font-bold text-base py-6 transition-all bg-white"
            size="lg"
          >
            🔄 Reset
          </Button>
        </div>

        {/* Simulation info */}
        <div className="bg-cyan-50 border-2 border-cyan-300 rounded-lg p-4 space-y-2">
          <div className="text-slate-900 font-bold mb-3">Simulation Details:</div>
          <div className="text-sm text-slate-700 space-y-2">
            <div className="flex gap-2">
              <span>•</span>
              <span>Click "Start Consensus" to run a complete Byzantine consensus round</span>
            </div>
            <div className="flex gap-2">
              <span>•</span>
              <span>Watch as nodes exchange messages through all phases in real-time</span>
            </div>
            <div className="flex gap-2">
              <span>•</span>
              <span>Message delays are simulated for better visualization</span>
            </div>
            <div className="flex gap-2">
              <span>•</span>
              <span>Faulty nodes are automatically excluded from consensus</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
