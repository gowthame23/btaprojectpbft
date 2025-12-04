"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import FaultAnalysis from "./fault-analysis"

interface Props {
  nodeCount: number
  faultyNodes: Set<number>
  onInjectFault: (nodeId: number) => void
  isSimulating: boolean
  messages: any[]
}

export default function FaultInjection({ nodeCount, faultyNodes, onInjectFault, isSimulating, messages }: Props) {
  const maxFaultTolerance = Math.floor((nodeCount - 1) / 3)

  return (
    <div className="space-y-4">
      <Card className="bg-white border-red-300 shadow-sm">
        <CardHeader className="bg-red-50 border-b border-red-200">
          <CardTitle className="text-red-900 text-lg">Fault Tolerance Simulation</CardTitle>
          <CardDescription className="text-red-700">
            Inject Byzantine faults to test consensus robustness
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 mt-4">
          <div className="space-y-3">
            <p className="text-sm text-slate-700 font-semibold">
              Click nodes to inject faults (Byzantine behavior, node failures, message delays):
            </p>
            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: nodeCount }).map((_, i) => (
                <Button
                  key={i}
                  onClick={() => onInjectFault(i)}
                  disabled={isSimulating}
                  className={`font-bold text-base py-6 transition-all ${
                    faultyNodes.has(i)
                      ? "bg-red-600 hover:bg-red-700 text-white border-2 border-red-400 shadow-lg"
                      : "bg-cyan-50 hover:bg-cyan-100 text-cyan-900 border-2 border-cyan-300 hover:border-cyan-400"
                  }`}
                >
                  {faultyNodes.has(i) ? "🔴" : "🔵"} N{i}
                </Button>
              ))}
            </div>
          </div>

          <div
            className={`rounded-lg p-4 border-2 font-semibold ${
              faultyNodes.size <= maxFaultTolerance
                ? "bg-green-100 border-green-400 text-green-800"
                : "bg-red-100 border-red-400 text-red-800"
            }`}
          >
            {faultyNodes.size <= maxFaultTolerance
              ? `✓ System is SAFE with ${faultyNodes.size} fault(s). Max allowed: ${maxFaultTolerance}`
              : `✗ WARNING: ${faultyNodes.size} faults EXCEED maximum of ${maxFaultTolerance}. Consensus may FAIL!`}
          </div>

          {faultyNodes.size > 0 && (
            <div className="bg-orange-100 border-2 border-orange-300 rounded-lg p-3">
              <p className="text-sm font-semibold text-orange-800">
                🔴 Faulty nodes: {Array.from(faultyNodes).join(", ")} ({faultyNodes.size}/{maxFaultTolerance})
              </p>
            </div>
          )}

          {faultyNodes.size === 0 && (
            <div className="bg-green-100 border-2 border-green-300 rounded-lg p-3">
              <p className="text-sm font-semibold text-green-800">✓ No faults injected - Perfect consensus will run</p>
            </div>
          )}
        </CardContent>
      </Card>

      <FaultAnalysis nodeCount={nodeCount} faultyNodes={faultyNodes} messages={messages} />
    </div>
  )
}
