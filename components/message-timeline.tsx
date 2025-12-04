"use client"

import { useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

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

export default function MessageTimeline({ messages }: Props) {
  // Group messages by phase
  const groupedMessages = useMemo(() => {
    const phases: Record<string, Message[]> = {
      "pre-prepare": [],
      prepare: [],
      commit: [],
      reply: [],
    }

    messages.forEach((msg) => {
      if (phases[msg.type]) {
        phases[msg.type].push(msg)
      }
    })

    return phases
  }, [messages])

  const stats = useMemo(() => {
    return {
      total: messages.length,
      prePrepare: groupedMessages["pre-prepare"].length,
      prepare: groupedMessages["prepare"].length,
      commit: groupedMessages["commit"].length,
      reply: groupedMessages["reply"].length,
    }
  }, [messages, groupedMessages])

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-5 gap-2">
        <Card className="bg-blue-100 border-blue-300">
          <CardContent className="pt-4">
            <p className="text-xs font-bold text-slate-700">Total Messages</p>
            <p className="text-2xl font-bold text-blue-900">{stats.total}</p>
          </CardContent>
        </Card>
        <Card className="bg-yellow-100 border-yellow-300">
          <CardContent className="pt-4">
            <p className="text-xs font-bold text-slate-700">Pre-Prepare</p>
            <p className="text-2xl font-bold text-yellow-900">{stats.prePrepare}</p>
          </CardContent>
        </Card>
        <Card className="bg-cyan-100 border-cyan-300">
          <CardContent className="pt-4">
            <p className="text-xs font-bold text-slate-700">Prepare</p>
            <p className="text-2xl font-bold text-cyan-900">{stats.prepare}</p>
          </CardContent>
        </Card>
        <Card className="bg-green-100 border-green-300">
          <CardContent className="pt-4">
            <p className="text-xs font-bold text-slate-700">Commit</p>
            <p className="text-2xl font-bold text-green-900">{stats.commit}</p>
          </CardContent>
        </Card>
        <Card className="bg-purple-100 border-purple-300">
          <CardContent className="pt-4">
            <p className="text-xs font-bold text-slate-700">Reply</p>
            <p className="text-2xl font-bold text-purple-900">{stats.reply}</p>
          </CardContent>
        </Card>
      </div>

      {/* Timeline Phases */}
      <Card className="bg-blue-50 border-blue-300">
        <CardHeader className="bg-blue-100">
          <CardTitle className="text-base text-blue-900">Message Flow Timeline</CardTitle>
          <CardDescription className="text-slate-700">
            Chronological view of consensus messages by phase
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 mt-4">
          {(["pre-prepare", "prepare", "commit", "reply"] as const).map((phase) => (
            <div key={phase}>
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-3 h-3 rounded-full ${getPhaseIndicatorColor(phase)}`} />
                <h4 className="text-sm font-semibold text-slate-900 capitalize">{phase.replace("-", " ")} Phase</h4>
                <span className="text-xs font-bold ml-auto text-slate-700">
                  {groupedMessages[phase].length} messages
                </span>
              </div>

              {groupedMessages[phase].length > 0 ? (
                <div className="space-y-2 ml-6">
                  {groupedMessages[phase].slice(0, 5).map((msg, idx) => (
                    <div
                      key={idx}
                      className="text-xs font-mono text-slate-700 bg-blue-100 p-2 rounded border border-blue-300"
                    >
                      <div className="flex justify-between items-start">
                        <span>
                          <span className="text-blue-900 font-bold">Node {msg.from}</span>
                          <span className="text-slate-500 mx-1">→</span>
                          <span className="text-blue-900 font-bold">
                            {msg.to === -1 ? "Broadcast" : `Node ${msg.to}`}
                          </span>
                        </span>
                        <span className="text-slate-500">#{idx + 1}</span>
                      </div>
                    </div>
                  ))}
                  {groupedMessages[phase].length > 5 && (
                    <p className="text-xs text-center py-2 font-semibold text-slate-600">
                      +{groupedMessages[phase].length - 5} more messages
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-xs ml-6 italic text-slate-500">No messages in this phase</p>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

function getPhaseIndicatorColor(phase: string): string {
  const colors: Record<string, string> = {
    "pre-prepare": "bg-yellow-500",
    prepare: "bg-cyan-500",
    commit: "bg-green-500",
    reply: "bg-purple-500",
  }
  return colors[phase] || "bg-blue-500"
}
