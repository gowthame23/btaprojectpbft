"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function MessageFlowDiagram() {
  return (
    <Card className="bg-blue-100 border-blue-300">
      <CardHeader className="bg-blue-200">
        <CardTitle className="text-lg text-blue-900">Consensus Message Flow</CardTitle>
        <CardDescription className="text-slate-700">Standard sequence for Byzantine consensus</CardDescription>
      </CardHeader>
      <CardContent className="mt-4">
        <div className="space-y-6">
          {/* Phase 1 */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-yellow-200 border-2 border-yellow-600 flex items-center justify-center text-yellow-700 font-bold text-sm">
                1
              </div>
              <div>
                <h4 className="font-semibold text-yellow-900">Pre-Prepare</h4>
                <p className="text-xs text-slate-700">Primary → Replicas</p>
              </div>
            </div>
            <div className="ml-11 text-sm text-slate-700 space-y-1">
              <p>• Primary broadcasts message with sequence number</p>
              <p>• All replicas receive identical proposal</p>
              <p>
                • Complexity: <span className="font-mono font-bold">O(n)</span>
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-6 ml-4 border-l-2 border-dashed border-blue-400" />

          {/* Phase 2 */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-cyan-500/30 border-2 border-cyan-500 flex items-center justify-center text-cyan-300 font-bold text-sm">
                2
              </div>
              <div>
                <h4 className="font-semibold text-cyan-200">Prepare</h4>
                <p className="text-xs text-slate-700">Replicas → All Nodes</p>
              </div>
            </div>
            <div className="ml-11 text-sm text-slate-700 space-y-1">
              <p>• Each replica sends prepare message to others</p>
              <p>• Need ⌈(2n+1)/3⌉ prepares to proceed</p>
              <p>
                • Complexity: <span className="font-mono font-bold">O(n²)</span>
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-6 ml-4 border-l-2 border-dashed border-blue-400" />

          {/* Phase 3 */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-500/30 border-2 border-green-500 flex items-center justify-center text-green-300 font-bold text-sm">
                3
              </div>
              <div>
                <h4 className="font-semibold text-green-200">Commit</h4>
                <p className="text-xs text-slate-700">All Nodes → All Nodes</p>
              </div>
            </div>
            <div className="ml-11 text-sm text-slate-700 space-y-1">
              <p>• After receiving enough prepares, commit locally</p>
              <p>• Broadcast commit message to all peers</p>
              <p>
                • Complexity: <span className="font-mono font-bold">O(n²)</span>
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-6 ml-4 border-l-2 border-dashed border-blue-400" />

          {/* Phase 4 */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-500/30 border-2 border-purple-500 flex items-center justify-center text-purple-300 font-bold text-sm">
                4
              </div>
              <div>
                <h4 className="font-semibold text-purple-200">Reply</h4>
                <p className="text-xs text-slate-700">Nodes → Client</p>
              </div>
            </div>
            <div className="ml-11 text-sm text-slate-700 space-y-1">
              <p>• Node replies to client with committed value</p>
              <p>• Client needs ⌈(n+1)/2⌉ identical replies</p>
              <p>• Transaction finalized</p>
            </div>
          </div>

          {/* Summary Box */}
          <div className="bg-blue-900/40 rounded-lg p-4 border-2 border-blue-400/30 mt-6">
            <p className="text-sm font-semibold text-blue-100 mb-2">✓ Key Invariants:</p>
            <ul className="text-xs text-slate-700 space-y-1">
              <li>✓ All honest nodes see same message order</li>
              <li>✓ At least n - f commit the same value</li>
              <li>✓ Safety: Never commit conflicting values</li>
              <li>✓ Liveness: Always progress if &lt; n/3 faulty</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
