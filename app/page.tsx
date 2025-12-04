"use client"

import { useState } from "react"
import PBFTVisualizer from "@/components/pbft-visualizer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Home() {
  const [activeTab, setActiveTab] = useState("visualizer")

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-50">
      {/* Header */}
      <header className="border-b border-cyan-200 bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">PBFT Consensus Visualizer</h1>
              <p className="text-sm text-slate-600 mt-2">Practical Byzantine Fault Tolerance - Real-time Simulation</p>
            </div>
            <div className="hidden md:flex flex-col items-end text-right">
              <div className="text-xs bg-cyan-100 px-3 py-2 rounded-lg border border-cyan-300">
                <p className="text-cyan-900 font-semibold">Interactive Educational Tool</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-1 bg-white border-2 border-cyan-200 rounded-lg p-1">
            <TabsTrigger
              value="visualizer"
              className="text-sm font-semibold data-[state=active]:bg-cyan-500 data-[state=active]:text-white text-slate-700 hover:text-cyan-700"
            >
              Visualizer & Controls
            </TabsTrigger>
          </TabsList>

          <TabsContent value="visualizer" className="mt-8">
            <PBFTVisualizer />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer - Simplified */}
      <footer className="border-t border-cyan-200 bg-white/50 backdrop-blur-sm mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-900">PBFT Algorithm</h3>
              <p className="text-sm text-slate-600">
                Practical Byzantine Fault Tolerance consensus with live visualization and interactive simulation.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-900">Key Features</h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>✓ Real-time message visualization</li>
                <li>✓ Byzantine fault simulation</li>
                <li>✓ Step-by-step algorithm walkthrough</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-900">Getting Started</h3>
              <p className="text-sm text-slate-600">
                Use the visualizer to understand how PBFT achieves consensus in distributed systems.
              </p>
            </div>
          </div>
          <div className="border-t border-cyan-200 mt-8 pt-6 text-center text-xs text-slate-500">
            <p>PBFT Consensus Educational Simulator</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
