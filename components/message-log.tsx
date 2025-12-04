"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import MessageTimeline from "./message-timeline"
import MessageFlowDiagram from "./message-flow-diagram"

interface Message {
  from: number
  to: number
  type: string
  round: number
  timestamp: number
  viewNumber: number
}

interface Props {
  messages: Message[]
}

export default function MessageLog({ messages }: Props) {
  const getMessageIcon = (type: string) => {
    const icons: Record<string, string> = {
      "pre-prepare": "📋",
      prepare: "✓",
      commit: "✓✓",
      reply: "✉️",
    }
    return icons[type] || "→"
  }

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      "pre-prepare": "text-yellow-700",
      prepare: "text-cyan-700",
      commit: "text-green-700",
      reply: "text-purple-700",
    }
    return colors[type] || "text-slate-700"
  }

  return (
    <div className="space-y-6">
      {/* Message Timeline and Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MessageTimeline messages={messages} />
        <MessageFlowDiagram />
      </div>

      {/* Detailed Message Log */}
      <Card className="bg-white border-cyan-300 shadow-sm">
        <CardHeader className="bg-cyan-50 border-b border-cyan-200">
          <CardTitle className="text-slate-900 text-lg">Detailed Message Log</CardTitle>
          <CardDescription className="text-slate-600">
            Complete record of all consensus messages in order
          </CardDescription>
        </CardHeader>
        <CardContent className="mt-4">
          <ScrollArea className="h-96 w-full rounded-lg border-2 border-cyan-300 p-4 bg-cyan-50">
            <div className="space-y-2">
              {messages.length === 0 ? (
                <p className="text-sm text-slate-700 text-center py-8 font-semibold">
                  No messages yet. Start a consensus round to see messages here.
                </p>
              ) : (
                messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 pb-3 border-b border-cyan-300 last:border-0 text-xs hover:bg-cyan-100 p-2 rounded transition-colors"
                  >
                    <span className="text-lg min-w-fit">{getMessageIcon(msg.type)}</span>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-cyan-700 font-bold">N{msg.from}</span>
                        <span className="text-slate-700">→</span>
                        <span className="font-mono text-cyan-700 font-bold">
                          {msg.to === -1 ? "Broadcast" : `N${msg.to}`}
                        </span>
                        <span className={`font-bold uppercase ${getTypeColor(msg.type)}`}>{msg.type}</span>
                        <span className="ml-auto text-slate-600 text-xs font-bold">#{idx + 1}</span>
                      </div>
                      <div className="text-slate-600 text-xs flex gap-4">
                        <span className="font-mono">R:{msg.round}</span>
                        <span className="font-mono">V:{msg.viewNumber}</span>
                        <span className="font-mono">{new Date(msg.timestamp).toLocaleTimeString()}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
