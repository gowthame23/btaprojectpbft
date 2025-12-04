"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface AnimatedNode {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  status: string
  isFaulty: boolean
}

interface AnimatedMessage {
  fromId: number
  toId: number
  progress: number
  type: string
  createdAt: number
}

interface Props {
  nodeCount: number
  faultyNodes: number[]
  nodeStatuses: Record<number, string>
  messages: any[]
  isSimulating: boolean
}

export default function AdvancedNetworkViz({ nodeCount, faultyNodes, nodeStatuses, messages, isSimulating }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [nodes, setNodes] = useState<AnimatedNode[]>([])
  const [animatedMessages, setAnimatedMessages] = useState<AnimatedMessage[]>([])
  const animationFrameRef = useRef<number | null>(null)
  const timeRef = useRef(0)

  // Initialize nodes with physics simulation
  useEffect(() => {
    const newNodes: AnimatedNode[] = []
    const centerX = 400
    const centerY = 300
    const radius = 150

    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2
      newNodes.push({
        id: i,
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        vx: 0,
        vy: 0,
        status: nodeStatuses[i] || "replica",
        isFaulty: faultyNodes.includes(i),
      })
    }
    setNodes(newNodes)
  }, [nodeCount, faultyNodes, nodeStatuses])

  // Handle new messages with animation
  useEffect(() => {
    const newMessages: AnimatedMessage[] = messages.slice(-5).map((msg, idx) => ({
      fromId: msg.from,
      toId: msg.to === -1 ? (msg.from + 1) % nodeCount : msg.to,
      progress: 0,
      type: msg.type,
      createdAt: Date.now(),
    }))
    setAnimatedMessages(newMessages)
  }, [messages, nodeCount])

  // Animation loop
  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const animate = () => {
      timeRef.current += 1 / 60

      // Clear canvas with gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, "#0f172a")
      gradient.addColorStop(1, "#1a1f35")
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw background grid with glow
      ctx.strokeStyle = "rgba(30, 41, 59, 0.3)"
      ctx.lineWidth = 0.5
      for (let i = 0; i < canvas.width; i += 50) {
        ctx.beginPath()
        ctx.moveTo(i, 0)
        ctx.lineTo(i, canvas.height)
        ctx.stroke()
      }
      for (let i = 0; i < canvas.height; i += 50) {
        ctx.beginPath()
        ctx.moveTo(0, i)
        ctx.lineTo(canvas.width, i)
        ctx.stroke()
      }

      // Draw connections between all nodes
      ctx.strokeStyle = "rgba(100, 116, 139, 0.1)"
      ctx.lineWidth = 1
      nodes.forEach((node, i) => {
        nodes.slice(i + 1).forEach((otherNode) => {
          ctx.beginPath()
          ctx.moveTo(node.x, node.y)
          ctx.lineTo(otherNode.x, otherNode.y)
          ctx.stroke()
        })
      })

      // Draw animated messages
      animatedMessages.forEach((msg, idx) => {
        const fromNode = nodes[msg.fromId]
        const toNode = nodes[msg.toId]

        if (fromNode && toNode) {
          msg.progress += 0.02
          if (msg.progress > 1.2) {
            setAnimatedMessages((prev) => prev.filter((_, i) => i !== idx))
            return
          }

          const progress = Math.min(msg.progress, 1)
          const x = fromNode.x + (toNode.x - fromNode.x) * progress
          const y = fromNode.y + (toNode.y - fromNode.y) * progress

          // Message trail
          ctx.strokeStyle = getMessageColor(msg.type, 0.3)
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.moveTo(fromNode.x, fromNode.y)
          ctx.lineTo(x, y)
          ctx.stroke()

          // Message particle
          ctx.fillStyle = getMessageColor(msg.type, 1)
          ctx.beginPath()
          ctx.arc(x, y, 5, 0, Math.PI * 2)
          ctx.fill()

          // Glow effect
          ctx.fillStyle = getMessageColor(msg.type, 0.3)
          ctx.beginPath()
          ctx.arc(x, y, 12, 0, Math.PI * 2)
          ctx.fill()
        }
      })

      // Draw nodes with enhanced effects
      nodes.forEach((node, i) => {
        const nodeSize = 35
        const isFaulty = faultyNodes.includes(i)

        // Outer glow
        const glowSize = isSimulating && !isFaulty ? 60 + Math.sin(timeRef.current * 3) * 10 : 50
        ctx.fillStyle = getNodeGlowColor(nodeStatuses[i], isFaulty, 0.2)
        ctx.beginPath()
        ctx.arc(node.x, node.y, glowSize, 0, Math.PI * 2)
        ctx.fill()

        // Inner glow
        ctx.fillStyle = getNodeGlowColor(nodeStatuses[i], isFaulty, 0.4)
        ctx.beginPath()
        ctx.arc(node.x, node.y, nodeSize + 8, 0, Math.PI * 2)
        ctx.fill()

        // Main node circle
        ctx.fillStyle = getNodeColor(nodeStatuses[i], isFaulty)
        ctx.beginPath()
        ctx.arc(node.x, node.y, nodeSize, 0, Math.PI * 2)
        ctx.fill()

        // Border
        ctx.strokeStyle = getNodeBorderColor(nodeStatuses[i], isFaulty)
        ctx.lineWidth = 3
        ctx.stroke()

        // Inner gradient
        const innerGradient = ctx.createRadialGradient(
          node.x - nodeSize / 3,
          node.y - nodeSize / 3,
          0,
          node.x,
          node.y,
          nodeSize,
        )
        innerGradient.addColorStop(0, "rgba(255, 255, 255, 0.3)")
        innerGradient.addColorStop(1, "rgba(255, 255, 255, 0)")
        ctx.fillStyle = innerGradient
        ctx.beginPath()
        ctx.arc(node.x, node.y, nodeSize, 0, Math.PI * 2)
        ctx.fill()

        // Node label
        ctx.fillStyle = "#ffffff"
        ctx.font = "bold 16px Arial"
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText(`N${i}`, node.x, node.y - 5)

        // Status indicator
        ctx.font = "9px Arial"
        ctx.fillStyle = isFaulty ? "#fca5a5" : "#cbd5e1"
        ctx.fillText(isFaulty ? "FAULTY" : nodeStatuses[i]?.substring(0, 3).toUpperCase() || "REP", node.x, node.y + 15)
      })

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [nodes, animatedMessages, faultyNodes, nodeStatuses, isSimulating, nodeCount])

  return (
    <Card className="bg-slate-800/50 border-slate-700/50">
      <CardHeader>
        <CardTitle className="text-lg">Enhanced Network Visualization</CardTitle>
        <CardDescription>Real-time animated node communication with physics-based simulation</CardDescription>
      </CardHeader>
      <CardContent>
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          className="w-full border border-slate-700/50 rounded-lg bg-gradient-to-br from-slate-900 to-slate-950"
        />
      </CardContent>
    </Card>
  )
}

function getNodeColor(status: string, isFaulty: boolean): string {
  if (isFaulty) return "#dc2626"
  if (status === "primary") return "#3b82f6"
  if (status === "synced") return "#10b981"
  return "#8b5cf6"
}

function getNodeBorderColor(status: string, isFaulty: boolean): string {
  if (isFaulty) return "#fca5a5"
  if (status === "primary") return "#60a5fa"
  if (status === "synced") return "#34d399"
  return "#a78bfa"
}

function getNodeGlowColor(status: string, isFaulty: boolean, alpha: number): string {
  const color = getNodeColor(status, isFaulty)
  // Convert hex to rgba
  const r = Number.parseInt(color.slice(1, 3), 16)
  const g = Number.parseInt(color.slice(3, 5), 16)
  const b = Number.parseInt(color.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function getMessageColor(type: string, alpha = 1): string {
  let r, g, b
  if (type === "pre-prepare") {
    r = 251
    g = 191
    b = 36
  } else if (type === "prepare") {
    r = 96
    g = 165
    b = 250
  } else if (type === "commit") {
    r = 52
    g = 211
    b = 153
  } else {
    r = 167
    g = 139
    b = 250
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
