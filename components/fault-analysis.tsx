"use client"

import { useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Props {
  nodeCount: number
  faultyNodes: Set<number>
  messages: any[]
}

export default function FaultAnalysis({ nodeCount, faultyNodes, messages }: Props) {
  const maxFaultTolerance = Math.floor((nodeCount - 1) / 3)
  const isSafe = faultyNodes.size <= maxFaultTolerance

  const stats = useMemo(() => {
    const honest = nodeCount - faultyNodes.size
    const faultyPercentage = ((faultyNodes.size / nodeCount) * 100).toFixed(1)
    const maxFaultyPercentage = ((maxFaultTolerance / nodeCount) * 100).toFixed(1)

    return {
      honest,
      faultyPercentage,
      maxFaultyPercentage,
      consensusCanReach: honest > faultyNodes.size,
    }
  }, [nodeCount, faultyNodes, maxFaultTolerance])

  const faultModes = [
    {
      name: "Crash Fault",
      description: "Node stops responding entirely",
      impact: "Messages from node are ignored",
      emoji: "💥",
      color: "bg-red-100 border-red-300",
    },
    {
      name: "Byzantine Fault",
      description: "Node sends conflicting messages",
      impact: "Messages are filtered by quorum",
      emoji: "⚡",
      color: "bg-orange-100 border-orange-300",
    },
    {
      name: "Timing Fault",
      description: "Node sends delayed messages",
      impact: "May miss consensus window",
      emoji: "⏱️",
      color: "bg-yellow-100 border-yellow-300",
    },
  ]

  return (
    <div className="space-y-4">
      <Card className={`${isSafe ? "bg-green-50 border-green-300" : "bg-red-50 border-red-300"} shadow-sm`}>
        <CardHeader
          className={`pb-3 bg-gradient-to-r ${isSafe ? "from-green-100 to-green-50" : "from-red-100 to-red-50"} border-b ${isSafe ? "border-green-200" : "border-red-200"}`}
        >
          <div className="flex items-center gap-2">
            <span className="text-2xl">{isSafe ? "✓" : "✗"}</span>
            <CardTitle className={`text-base ${isSafe ? "text-green-900" : "text-red-900"}`}>
              {isSafe ? "Consensus Safe" : "Consensus At Risk"}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="mt-4">
          <p className={`text-sm font-semibold ${isSafe ? "text-green-800" : "text-red-800"}`}>
            {isSafe
              ? `✓ System can tolerate current faults. Maximum allowed: ${maxFaultTolerance} nodes.`
              : `✗ Too many faults! System compromised. Maximum allowed: ${maxFaultTolerance}, Current: ${faultyNodes.size}`}
          </p>
        </CardContent>
      </Card>

      {/* Statistics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card className="bg-cyan-50 border-cyan-300 shadow-sm">
          <CardContent className="pt-4">
            <p className="text-xs text-slate-600 font-bold">Total Nodes</p>
            <p className="text-2xl font-bold text-slate-900">{nodeCount}</p>
          </CardContent>
        </Card>
        <Card className="bg-green-50 border-green-300 shadow-sm">
          <CardContent className="pt-4">
            <p className="text-xs text-slate-600 font-bold">Honest Nodes</p>
            <p className="text-2xl font-bold text-green-700">{stats.honest}</p>
          </CardContent>
        </Card>
        <Card className="bg-red-50 border-red-300 shadow-sm">
          <CardContent className="pt-4">
            <p className="text-xs text-slate-600 font-bold">Faulty Nodes</p>
            <p className="text-2xl font-bold text-red-700">{faultyNodes.size}</p>
          </CardContent>
        </Card>
        <Card className="bg-purple-50 border-purple-300 shadow-sm">
          <CardContent className="pt-4">
            <p className="text-xs text-slate-600 font-bold">Max Tolerance</p>
            <p className="text-2xl font-bold text-purple-700">{maxFaultTolerance}</p>
          </CardContent>
        </Card>
      </div>

      {/* Fault Distribution */}
      <Card className="bg-white border-cyan-300 shadow-sm">
        <CardHeader className="bg-cyan-50 border-b border-cyan-200">
          <CardTitle className="text-base text-slate-900">Fault Distribution</CardTitle>
          <CardDescription className="text-slate-600">Current system resilience metrics</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 mt-4">
          {/* Percentage Bars */}
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-700 font-bold">Honest Nodes</span>
                <span className="text-green-700 font-semibold">{100 - Number.parseFloat(stats.faultyPercentage)}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 border border-slate-300">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${100 - Number.parseFloat(stats.faultyPercentage)}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-700 font-bold">Faulty Nodes</span>
                <span className="text-red-700 font-semibold">{stats.faultyPercentage}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 border border-slate-300">
                <div
                  className="bg-red-500 h-2 rounded-full"
                  style={{ width: `${Number.parseFloat(stats.faultyPercentage)}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-700 font-bold">Maximum Tolerance</span>
                <span className="text-purple-700 font-semibold">{stats.maxFaultyPercentage}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2 border border-slate-300">
                <div
                  className="bg-purple-500 h-2 rounded-full"
                  style={{ width: `${Number.parseFloat(stats.maxFaultyPercentage)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Consensus Info */}
          <div className="bg-cyan-50 rounded-lg p-3 border-2 border-cyan-300 text-xs text-slate-700 space-y-1 font-semibold">
            <p>
              • Honest nodes: {stats.honest} / {nodeCount}
            </p>
            <p>
              • Faulty nodes: {faultyNodes.size} / {maxFaultTolerance}
            </p>
            <p>• Consensus majority: {Math.ceil((nodeCount + 1) / 2)} nodes</p>
            <p>• Byzantine quorum: {Math.ceil((2 * nodeCount + 1) / 3)} nodes</p>
          </div>
        </CardContent>
      </Card>

      {/* Fault Modes Explanation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {faultModes.map((fault, idx) => (
          <Card key={idx} className={`${fault.color} border-2 shadow-sm`}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base text-slate-900 flex items-center gap-2">
                <span className="text-2xl">{fault.emoji}</span>
                {fault.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-xs text-slate-700 font-semibold">{fault.description}</p>
              <p className="text-xs text-slate-600 border-t border-slate-300 pt-2">📌 Impact: {fault.impact}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Mathematical Guarantees */}
      <Card className="bg-white border-cyan-300 shadow-sm">
        <CardHeader className="bg-cyan-50 border-b border-cyan-200">
          <CardTitle className="text-base text-slate-900">Mathematical Guarantees</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm mt-4">
          <div className="bg-slate-100 p-4 rounded border-2 border-slate-300 font-mono text-xs space-y-3 text-slate-800">
            <div>
              <p className="text-green-700 font-bold">✓ Safety Condition: f &lt; n/3</p>
              <p className="text-slate-700 mt-1">
                Current: {faultyNodes.size} &lt; {(nodeCount / 3).toFixed(1)} →{" "}
                {faultyNodes.size < nodeCount / 3 ? "✓ SAFE" : "✗ UNSAFE"}
              </p>
            </div>
            <div className="border-t border-slate-300 pt-3">
              <p className="text-purple-700 font-bold">✓ Liveness Condition: n - f &gt; 2f</p>
              <p className="text-slate-700 mt-1">
                Current: {stats.honest} &gt; {2 * faultyNodes.size} →{" "}
                {stats.honest > 2 * faultyNodes.size ? "✓ CAN PROGRESS" : "✗ BLOCKED"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
