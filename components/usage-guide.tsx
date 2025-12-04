"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function UsageGuide() {
  return (
    <div className="space-y-6">
      <Card className="border-green-500/50 bg-green-500/10">
        <CardHeader className="bg-green-500/20">
          <CardTitle className="text-blue-100 text-xl">⚡ Quick Start - Get Running in 30 Seconds</CardTitle>
          <CardDescription className="text-blue-300">
            Follow these simple steps to see the algorithm in action
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 mt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex gap-3 bg-blue-900/40 p-4 rounded-lg border border-green-500/30">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500/40 flex items-center justify-center text-green-300 font-bold">
                1
              </div>
              <div>
                <p className="font-bold text-green-200">Open Network View</p>
                <p className="text-sm text-blue-300 mt-1">
                  The first tab shows 4 nodes arranged in a circle ready to run consensus.
                </p>
              </div>
            </div>
            <div className="flex gap-3 bg-blue-900/40 p-4 rounded-lg border border-green-500/30">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500/40 flex items-center justify-center text-green-300 font-bold">
                2
              </div>
              <div>
                <p className="font-bold text-green-200">Click Start Consensus</p>
                <p className="text-sm text-blue-300 mt-1">
                  Watch nodes exchange messages through all phases and reach agreement.
                </p>
              </div>
            </div>
            <div className="flex gap-3 bg-blue-900/40 p-4 rounded-lg border border-green-500/30">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500/40 flex items-center justify-center text-green-300 font-bold">
                3
              </div>
              <div>
                <p className="font-bold text-green-200">Explore Other Tabs</p>
                <p className="text-sm text-blue-300 mt-1">
                  Check Walkthrough, Messages, and Stats for deeper insights.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Tabs */}
      <Tabs defaultValue="network" className="w-full">
        <TabsList className="grid w-full max-w-4xl grid-cols-4 bg-blue-500/20 border-2 border-blue-400/50 rounded-lg p-1">
          <TabsTrigger
            value="network"
            className="text-xs md:text-sm font-semibold data-[state=active]:bg-blue-500 data-[state=active]:text-white text-blue-300"
          >
            🎨 Network
          </TabsTrigger>
          <TabsTrigger
            value="faults"
            className="text-xs md:text-sm font-semibold data-[state=active]:bg-blue-500 data-[state=active]:text-white text-blue-300"
          >
            ⚠️ Faults
          </TabsTrigger>
          <TabsTrigger
            value="walkthrough"
            className="text-xs md:text-sm font-semibold data-[state=active]:bg-blue-500 data-[state=active]:text-white text-blue-300"
          >
            🚶 Steps
          </TabsTrigger>
          <TabsTrigger
            value="analysis"
            className="text-xs md:text-sm font-semibold data-[state=active]:bg-blue-500 data-[state=active]:text-white text-blue-300"
          >
            📊 Data
          </TabsTrigger>
        </TabsList>

        {/* Network View Tab */}
        <TabsContent value="network" className="space-y-4 mt-6">
          <Card className="bg-blue-500/20 border-blue-400/50">
            <CardHeader className="bg-blue-500/30">
              <CardTitle className="text-blue-100">Network Visualization</CardTitle>
              <CardDescription className="text-blue-300">See how nodes communicate</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 mt-4">
              <div>
                <h4 className="font-bold text-blue-100 mb-3">Node Colors Explained</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 bg-blue-900/40 p-3 rounded-lg border-l-4 border-green-500">
                    <span className="text-green-300 font-bold">●</span>
                    <span className="text-blue-300">
                      <span className="text-green-200 font-bold">Green Node:</span> Primary (leader)
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-blue-900/40 p-3 rounded-lg border-l-4 border-blue-500">
                    <span className="text-blue-300 font-bold">●</span>
                    <span className="text-blue-300">
                      <span className="text-blue-200 font-bold">Blue Nodes:</span> Replicas (participants)
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-blue-900/40 p-3 rounded-lg border-l-4 border-red-500">
                    <span className="text-red-300 font-bold">●</span>
                    <span className="text-blue-300">
                      <span className="text-red-200 font-bold">Red Nodes:</span> Faulty/Byzantine
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-blue-900/40 p-3 rounded-lg border-l-4 border-yellow-500">
                    <span className="text-yellow-300 font-bold">●</span>
                    <span className="text-blue-300">
                      <span className="text-yellow-200 font-bold">Yellow Nodes:</span> Reached consensus
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-blue-100 mb-3">Control Buttons</h4>
                <div className="space-y-2">
                  <div className="bg-blue-900/40 p-3 rounded-lg border border-blue-400/30">
                    <p className="text-green-200 font-semibold">▶️ Start Consensus</p>
                    <p className="text-blue-300 text-sm mt-1">Runs the full Byzantine consensus algorithm simulation</p>
                  </div>
                  <div className="bg-blue-900/40 p-3 rounded-lg border border-blue-400/30">
                    <p className="text-orange-200 font-semibold">🔄 Reset</p>
                    <p className="text-blue-300 text-sm mt-1">Clears all messages and state, ready for next run</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Faults Tab */}
        <TabsContent value="faults" className="space-y-4 mt-6">
          <Card className="bg-red-500/10 border-red-500/50">
            <CardHeader className="bg-red-500/20">
              <CardTitle className="text-red-100">Byzantine Fault Tolerance</CardTitle>
              <CardDescription className="text-red-300">Simulate faults and see robustness</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 mt-4">
              <div>
                <h4 className="font-bold text-blue-100 mb-3">How to Inject Faults</h4>
                <div className="bg-blue-900/40 p-4 rounded-lg border border-blue-400/30 space-y-2">
                  <p className="text-blue-300">
                    <span className="text-blue-200 font-bold">1.</span> Scroll down to "Fault Injection" section
                  </p>
                  <p className="text-blue-300">
                    <span className="text-blue-200 font-bold">2.</span> Click any node number to toggle fault (red =
                    faulty)
                  </p>
                  <p className="text-blue-300">
                    <span className="text-blue-200 font-bold">3.</span> System shows max faults allowed
                  </p>
                  <p className="text-blue-300">
                    <span className="text-blue-200 font-bold">4.</span> Click "Start Consensus" to run with faults
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-blue-100 mb-3">The Safety Theorem</h4>
                <div className="bg-blue-900/60 p-4 rounded-lg border-2 border-yellow-500/50 font-mono text-center">
                  <p className="text-yellow-300 text-lg font-bold">f {"<"} (n - 1) / 3</p>
                  <p className="text-blue-300 text-sm mt-2">Max faulty nodes = ⌊(n-1)/3⌋</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-blue-900/40 p-3 rounded-lg border border-blue-400/30">
                  <p className="text-green-200 font-bold text-sm">4 Nodes</p>
                  <p className="text-blue-300 text-xs mt-1">Max: 1 fault</p>
                </div>
                <div className="bg-blue-900/40 p-3 rounded-lg border border-blue-400/30">
                  <p className="text-green-200 font-bold text-sm">7 Nodes</p>
                  <p className="text-blue-300 text-xs mt-1">Max: 2 faults</p>
                </div>
                <div className="bg-blue-900/40 p-3 rounded-lg border border-blue-400/30">
                  <p className="text-green-200 font-bold text-sm">10 Nodes</p>
                  <p className="text-blue-300 text-xs mt-1">Max: 3 faults</p>
                </div>
              </div>

              <div className="bg-red-900/40 border-l-4 border-red-500 p-3 rounded-r">
                <p className="text-red-200 font-semibold text-sm">⚠️ Important:</p>
                <p className="text-red-300 text-xs mt-1">You can only inject faults when the simulation is stopped</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Walkthrough Tab */}
        <TabsContent value="walkthrough" className="space-y-4 mt-6">
          <Card className="bg-purple-500/10 border-purple-500/50">
            <CardHeader className="bg-purple-500/20">
              <CardTitle className="text-purple-100">Step-by-Step Algorithm</CardTitle>
              <CardDescription className="text-purple-300">Learn each consensus phase</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 mt-4">
              <div className="space-y-2">
                {[
                  { num: 1, name: "Pre-Prepare", desc: "Primary proposes value to all replicas", msgs: "n-1" },
                  { num: 2, name: "Prepare", desc: "Replicas acknowledge and vote", msgs: "n²" },
                  { num: 3, name: "Commit", desc: "Replicas commit after quorum reached", msgs: "n²" },
                  { num: 4, name: "Reply", desc: "Final confirmation to clients", msgs: "n" },
                  { num: 5, name: "View Change", desc: "Handles primary failures", msgs: "n²" },
                ].map((phase) => (
                  <div key={phase.num} className="bg-blue-900/40 p-3 rounded-lg border border-purple-400/50">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-3">
                        <div className="text-purple-300 font-bold text-lg w-6">{phase.num}</div>
                        <div>
                          <p className="font-bold text-purple-200">{phase.name}</p>
                          <p className="text-blue-300 text-sm">{phase.desc}</p>
                        </div>
                      </div>
                      <span className="text-xs bg-purple-500/30 text-purple-300 px-2 py-1 rounded font-mono">
                        {phase.msgs} msgs
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-blue-900/40 p-3 rounded-lg border border-blue-400/30">
                <p className="text-blue-200 font-bold mb-2">📖 How to Use Walkthrough Tab</p>
                <ul className="space-y-1 text-sm text-blue-300">
                  <li>• Click "Walkthrough" tab in main interface</li>
                  <li>• Choose a phase to study</li>
                  <li>• Read detailed explanations and pseudocode</li>
                  <li>• Navigate through sub-steps with arrow buttons</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analysis Tab */}
        <TabsContent value="analysis" className="space-y-4 mt-6">
          <Card className="bg-orange-500/10 border-orange-500/50">
            <CardHeader className="bg-orange-500/20">
              <CardTitle className="text-orange-100">Understanding the Data</CardTitle>
              <CardDescription className="text-orange-300">Interpret metrics and statistics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 mt-4">
              <div>
                <h4 className="font-bold text-blue-100 mb-3">Quick Stats Cards</h4>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs">
                  <div className="bg-blue-900/40 p-2 rounded border border-blue-400/30">
                    <p className="text-blue-300 font-bold">Nodes</p>
                    <p className="text-blue-200">Total size</p>
                  </div>
                  <div className="bg-green-900/40 p-2 rounded border border-green-400/30">
                    <p className="text-green-300 font-bold">Honest</p>
                    <p className="text-green-200">Good nodes</p>
                  </div>
                  <div className="bg-red-900/40 p-2 rounded border border-red-400/30">
                    <p className="text-red-300 font-bold">Faulty</p>
                    <p className="text-red-200">Bad nodes</p>
                  </div>
                  <div className="bg-orange-900/40 p-2 rounded border border-orange-400/30">
                    <p className="text-orange-300 font-bold">Messages</p>
                    <p className="text-orange-200">Total sent</p>
                  </div>
                  <div className="bg-purple-900/40 p-2 rounded border border-purple-400/30">
                    <p className="text-purple-300 font-bold">Time</p>
                    <p className="text-purple-200">Duration ms</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-blue-100 mb-3">Message Types</h4>
                <div className="space-y-2">
                  <div className="bg-blue-900/40 p-2 rounded text-sm border-l-2 border-green-500">
                    <p className="text-green-200 font-bold">Pre-Prepare</p>
                    <p className="text-blue-300 text-xs">Primary proposes (n-1 messages)</p>
                  </div>
                  <div className="bg-blue-900/40 p-2 rounded text-sm border-l-2 border-blue-500">
                    <p className="text-blue-200 font-bold">Prepare</p>
                    <p className="text-blue-300 text-xs">Replicas broadcast voting (n² messages)</p>
                  </div>
                  <div className="bg-blue-900/40 p-2 rounded text-sm border-l-2 border-orange-500">
                    <p className="text-orange-200 font-bold">Commit</p>
                    <p className="text-blue-300 text-xs">Commit after quorum (n² messages)</p>
                  </div>
                  <div className="bg-blue-900/40 p-2 rounded text-sm border-l-2 border-purple-500">
                    <p className="text-purple-200 font-bold">Reply</p>
                    <p className="text-blue-300 text-xs">Final confirmation (n messages)</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-900/40 p-3 rounded-lg border border-blue-400/30">
                <p className="text-blue-200 font-bold mb-2">📊 Tabs & Analysis</p>
                <ul className="space-y-1 text-sm text-blue-300">
                  <li>
                    <span className="font-bold text-blue-100">Messages Tab:</span> View complete log of all messages
                  </li>
                  <li>
                    <span className="font-bold text-blue-100">Stats Tab:</span> See charts, metrics, and complexity
                    analysis
                  </li>
                  <li>
                    <span className="font-bold text-blue-100">Network Tab:</span> Watch real-time message visualization
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* FAQ Section */}
      <Card className="bg-blue-500/20 border-blue-400/50">
        <CardHeader className="bg-blue-500/30">
          <CardTitle className="text-blue-100">❓ FAQ</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 mt-4">
          <div className="border-l-4 border-blue-400 pl-3 py-1">
            <p className="text-blue-200 font-bold text-sm">Q: How many faults can PBFT tolerate?</p>
            <p className="text-blue-300 text-sm mt-1">
              A: Up to ⌊(n-1)/3⌋ Byzantine faults. This guarantees safety and liveness.
            </p>
          </div>
          <div className="border-l-4 border-blue-400 pl-3 py-1">
            <p className="text-blue-200 font-bold text-sm">Q: What's message complexity?</p>
            <p className="text-blue-300 text-sm mt-1">
              A: O(n²) in prepare and commit phases. Each node talks to every other node.
            </p>
          </div>
          <div className="border-l-4 border-blue-400 pl-3 py-1">
            <p className="text-blue-200 font-bold text-sm">Q: Can I run without faults?</p>
            <p className="text-blue-300 text-sm mt-1">
              A: Yes! Just don't click any nodes in Fault Injection. Perfect network consensus.
            </p>
          </div>
          <div className="border-l-4 border-blue-400 pl-3 py-1">
            <p className="text-blue-200 font-bold text-sm">Q: What does "Synced" mean?</p>
            <p className="text-blue-300 text-sm mt-1">
              A: Yellow nodes have reached consensus and committed the value.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
