"use client"

import { useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface StatsProps {
  totalMessages: number
  messagesByType: Record<string, number>
  faultyNodesCount: number
  honestNodesCount: number
  simulationTime: number
}

interface Props {
  stats: StatsProps
  nodeCount: number
  faultyNodes: Set<number>
}

export default function StatisticsPanel({ stats, nodeCount, faultyNodes }: Props) {
  const maxFaultTolerance = Math.floor((nodeCount - 1) / 3)
  const isSafe = faultyNodes.size <= maxFaultTolerance

  const consensusMetrics = useMemo(() => {
    return {
      byzantineQuorum: Math.ceil((2 * nodeCount + 1) / 3),
      majorityQuorum: Math.ceil((nodeCount + 1) / 2),
      averageMessagesPerNode: stats.totalMessages === 0 ? 0 : (stats.totalMessages / nodeCount).toFixed(2),
    }
  }, [stats, nodeCount])

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card className="bg-cyan-50 border-cyan-300 hover:border-cyan-400 transition-colors shadow-sm">
          <CardContent className="pt-4">
            <p className="text-xs text-slate-600 font-bold">Byzantine Quorum</p>
            <p className="text-2xl font-bold text-green-700">{consensusMetrics.byzantineQuorum}</p>
            <p className="text-xs text-slate-600 mt-1">⌈(2n+1)/3⌉</p>
          </CardContent>
        </Card>
        <Card className="bg-purple-50 border-purple-300 hover:border-purple-400 transition-colors shadow-sm">
          <CardContent className="pt-4">
            <p className="text-xs text-slate-600 font-bold">Majority Quorum</p>
            <p className="text-2xl font-bold text-purple-700">{consensusMetrics.majorityQuorum}</p>
            <p className="text-xs text-slate-600 mt-1">⌈(n+1)/2⌉</p>
          </CardContent>
        </Card>
        <Card className="bg-orange-50 border-orange-300 hover:border-orange-400 transition-colors shadow-sm">
          <CardContent className="pt-4">
            <p className="text-xs text-slate-600 font-bold">Avg Msg/Node</p>
            <p className="text-2xl font-bold text-orange-700">{consensusMetrics.averageMessagesPerNode}</p>
            <p className="text-xs text-slate-600 mt-1">Per round</p>
          </CardContent>
        </Card>
        <Card className={`${isSafe ? "bg-green-50 border-green-300" : "bg-red-50 border-red-300"} shadow-sm`}>
          <CardContent className="pt-4">
            <p className={`text-xs font-bold ${isSafe ? "text-slate-600" : "text-slate-600"}`}>Safety Status</p>
            <p className={`text-2xl font-bold ${isSafe ? "text-green-700" : "text-red-700"}`}>
              {isSafe ? "✓ Safe" : "✗ Risk"}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {faultyNodes.size}/{maxFaultTolerance} faults
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Message Breakdown */}
      <Card className="bg-white border-cyan-300 shadow-sm">
        <CardHeader className="bg-cyan-50 border-b border-cyan-200">
          <CardTitle className="text-base text-slate-900">Message Statistics</CardTitle>
          <CardDescription className="text-slate-600">Breakdown by consensus phase</CardDescription>
        </CardHeader>
        <CardContent className="mt-4">
          {stats.totalMessages === 0 ? (
            <div className="h-48 flex items-center justify-center text-slate-700 text-sm font-semibold">
              Run a simulation to see message statistics
            </div>
          ) : (
            <div className="space-y-4">
              {[
                {
                  phase: "Pre-Prepare",
                  count: stats.messagesByType["pre-prepare"] || 0,
                  color: "bg-yellow-100 border-yellow-300",
                },
                {
                  phase: "Prepare",
                  count: stats.messagesByType["prepare"] || 0,
                  color: "bg-cyan-100 border-cyan-300",
                },
                {
                  phase: "Commit",
                  count: stats.messagesByType["commit"] || 0,
                  color: "bg-green-100 border-green-300",
                },
                {
                  phase: "Reply",
                  count: stats.messagesByType["reply"] || 0,
                  color: "bg-purple-100 border-purple-300",
                },
              ].map((msg) => {
                const percent = ((msg.count / stats.totalMessages) * 100).toFixed(1)
                return (
                  <div key={msg.phase} className={`${msg.color} border-2 rounded-lg p-4`}>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-slate-900 font-bold">{msg.phase}</p>
                      <span className="text-slate-700 font-mono text-lg">{msg.count} msgs</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2 border border-slate-300">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-green-400 to-cyan-400 transition-all"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{percent}% of total messages</p>
                  </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Node Status Summary */}
      <Card className="bg-white border-cyan-300 shadow-sm">
        <CardHeader className="bg-cyan-50 border-b border-cyan-200">
          <CardTitle className="text-base text-slate-900">Node Status Summary</CardTitle>
          <CardDescription className="text-slate-600">Honest vs Faulty nodes</CardDescription>
        </CardHeader>
        <CardContent className="mt-4">
          <div className="space-y-4">
            <div className="bg-green-100 border-2 border-green-300 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-green-900 font-bold">✓ Honest Nodes</p>
                <span className="text-2xl font-bold text-green-700">{stats.honestNodesCount}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3 border-2 border-green-300">
                <div
                  className="h-full rounded-full bg-green-500"
                  style={{ width: `${(stats.honestNodesCount / nodeCount) * 100}%` }}
                />
              </div>
              <p className="text-xs text-green-700 mt-2">
                {((stats.honestNodesCount / nodeCount) * 100).toFixed(0)}% of network
              </p>
            </div>

            <div className="bg-red-100 border-2 border-red-300 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-red-900 font-bold">✗ Faulty Nodes</p>
                <span className="text-2xl font-bold text-red-700">{stats.faultyNodesCount}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3 border-2 border-red-300">
                <div
                  className="h-full rounded-full bg-red-500"
                  style={{ width: `${(stats.faultyNodesCount / nodeCount) * 100}%` }}
                />
              </div>
              <p className="text-xs text-red-700 mt-2">
                {((stats.faultyNodesCount / nodeCount) * 100).toFixed(0)}% of network
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <Card className="bg-white border-cyan-300 shadow-sm">
        <CardHeader className="bg-cyan-50 border-b border-cyan-200">
          <CardTitle className="text-base text-slate-900">Performance Metrics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-cyan-50 p-4 rounded border-2 border-cyan-300">
              <p className="text-xs text-slate-600 font-bold mb-2">Total Messages</p>
              <p className="text-3xl font-bold text-green-700">{stats.totalMessages}</p>
              <p className="text-xs text-slate-600 mt-2">Exchanged in simulation</p>
            </div>
            <div className="bg-cyan-50 p-4 rounded border-2 border-cyan-300">
              <p className="text-xs text-slate-600 font-bold mb-2">Time Elapsed</p>
              <p className="text-3xl font-bold text-orange-700">{stats.simulationTime}ms</p>
              <p className="text-xs text-slate-600 mt-2">For complete round</p>
            </div>
            <div className="bg-cyan-50 p-4 rounded border-2 border-cyan-300">
              <p className="text-xs text-slate-600 font-bold mb-2">Byzantine Tolerance</p>
              <p className="text-3xl font-bold text-purple-700">{maxFaultTolerance}</p>
              <p className="text-xs text-slate-600 mt-2">Max faulty nodes</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Algorithm Complexity */}
      <Card className="bg-white border-cyan-300 shadow-sm">
        <CardHeader className="bg-cyan-50 border-b border-cyan-200">
          <CardTitle className="text-base text-slate-900">Algorithm Analysis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="bg-slate-100 p-3 rounded border-2 border-slate-300">
              <p className="text-slate-700 font-bold mb-1">Message Complexity</p>
              <p className="font-mono text-lg text-green-700">O(n²)</p>
              <p className="text-xs text-slate-600 mt-1">Per consensus round</p>
            </div>
            <div className="bg-slate-100 p-3 rounded border-2 border-slate-300">
              <p className="text-slate-700 font-bold mb-1">Time Complexity</p>
              <p className="font-mono text-lg text-green-700">O(1)</p>
              <p className="text-xs text-slate-600 mt-1">Rounds to consensus</p>
            </div>
          </div>
          <div className="bg-slate-100 p-3 rounded border-2 border-slate-300 space-y-2">
            <div className="text-slate-700 text-xs font-semibold flex gap-2">
              <span>✓</span>
              <span>Safety: No two honest nodes commit different values</span>
            </div>
            <div className="text-slate-700 text-xs font-semibold flex gap-2">
              <span>✓</span>
              <span>Liveness: Consensus reached if f {"<"} n/3 faults</span>
            </div>
            <div className="text-slate-700 text-xs font-semibold flex gap-2">
              <span>✓</span>
              <span>Total Ordering: Requests ordered consistently across all nodes</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
