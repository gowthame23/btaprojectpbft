"use client"
import AdvancedNetworkViz from "./advanced-network-viz"

interface Props {
  nodeCount: number
  faultyNodes: number[]
  nodeStatuses: Record<number, string>
  messages: any[]
  isSimulating: boolean
}

export default function NetworkVisualization(props: Props) {
  return <AdvancedNetworkViz {...props} />
}

// function getNodeColor(status: string, isFaulty: boolean): string {
//   if (isFaulty) return "#dc2626" // Red
//   if (status === "primary") return "#3b82f6" // Blue
//   if (status === "synced") return "#10b981" // Green
//   return "#8b5cf6" // Purple
// }

// function getNodeBorderColor(status: string, isFaulty: boolean): string {
//   if (isFaulty) return "#fca5a5" // Light red
//   if (status === "primary") return "#60a5fa" // Light blue
//   if (status === "synced") return "#34d399" // Light green
//   return "#a78bfa" // Light purple
// }

// function getMessageColor(type: string): string {
//   if (type === "pre-prepare") return "#fbbf24"
//   if (type === "prepare") return "#60a5fa"
//   if (type === "commit") return "#34d399"
//   return "#a78bfa"
// }
