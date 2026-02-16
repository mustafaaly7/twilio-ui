"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerTrigger, DrawerClose, DrawerFooter } from "@/components/ui/drawer"
import { Separator } from "@/components/ui/separator"
import { useIsMobile } from "@/hooks/use-mobile"

type CallLog = {
  sid: string
  from: string
  to: string
  startedAt: string
  completedAt?: string
  durationSeconds?: number
  status: string
  conclusion?: string
}

function formatDuration(seconds?: number) {
  if (!seconds || seconds <= 0) return "-"
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}m ${s}s`
}

function formatTime(value?: string) {
  if (!value) return "-"
  try {
    const d = new Date(value)
    return d.toLocaleString()
  } catch {
    return value
  }
}

function shortSid(sid: string) {
  if (sid.length <= 8) return sid
  return `${sid.slice(0, 6)}…${sid.slice(-4)}`
}

async function fetchCallLogs(): Promise<CallLog[]> {
  const base = process.env.NEXT_PUBLIC_BACKEND_URL
  if (base) {
    try {
      const res = await fetch(`${base.replace(/\/$/, "")}/calls`, { cache: "no-store" })
      if (res.ok) {
        const json = await res.json()
        if (Array.isArray(json)) return json as CallLog[]
        if (Array.isArray(json?.data)) return json.data as CallLog[]
      }
    } catch {
    }
  }
  return [
    {
      sid: "CA1234567890abcdef",
      from: "+15556667777",
      to: "+15554443333",
      startedAt: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
      completedAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
      durationSeconds: 600,
      status: "completed",
      conclusion: "Lead expressed interest in cybersecurity services; booked demo for next week.",
    },
    {
      sid: "CAabcdef1234567890",
      from: "+15559998888",
      to: "+15550001111",
      startedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      durationSeconds: 120,
      status: "answered",
      conclusion: "Qualification in progress; requested product details and pricing.",
    },
  ]
}

export function CallLogs() {
  const [calls, setCalls] = React.useState<CallLog[] | null>(null)
  const [loading, setLoading] = React.useState(true)
  const isMobile = useIsMobile()

  React.useEffect(() => {
    let mounted = true
    fetchCallLogs().then((items) => {
      if (!mounted) return
      setCalls(items)
      setLoading(false)
    })
    return () => {
      mounted = false
    }
  }, [])

  return (
    <div className="w-full overflow-hidden rounded-lg border">
      <Table>
        <TableHeader className="bg-muted sticky top-0 z-10">
          <TableRow>
            <TableHead>Call</TableHead>
            <TableHead>From</TableHead>
            <TableHead>To</TableHead>
            <TableHead>Started</TableHead>
            <TableHead>Duration</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Conclusion</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading && (
            <TableRow>
              <TableCell colSpan={8} className="h-24 text-center">Loading…</TableCell>
            </TableRow>
          )}
          {!loading && (!calls || calls.length === 0) && (
            <TableRow>
              <TableCell colSpan={8} className="h-24 text-center">No calls</TableCell>
            </TableRow>
          )}
          {!loading && calls && calls.map((c) => (
            <TableRow key={c.sid}>
              <TableCell>{shortSid(c.sid)}</TableCell>
              <TableCell>{c.from || "-"}</TableCell>
              <TableCell>{c.to || "-"}</TableCell>
              <TableCell>{formatTime(c.startedAt)}</TableCell>
              <TableCell>{formatDuration(c.durationSeconds)}</TableCell>
              <TableCell>
                <Badge variant="outline" className="text-muted-foreground px-1.5">
                  {c.status || "-"}
                </Badge>
              </TableCell>
              <TableCell className="max-w-[320px] truncate">
                {c.conclusion || "-"}
              </TableCell>
              <TableCell>
                <Drawer direction={isMobile ? "bottom" : "right"}>
                  <DrawerTrigger asChild>
                    <Button variant="outline" size="sm">View</Button>
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader className="gap-1">
                      <DrawerTitle>Call {shortSid(c.sid)}</DrawerTitle>
                      <DrawerDescription>Details and conclusion</DrawerDescription>
                    </DrawerHeader>
                    <div className="flex flex-col gap-4 overflow-y-auto px-4 text-sm">
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <div className="grid gap-1">
                          <span className="text-muted-foreground">From</span>
                          <span>{c.from || "-"}</span>
                        </div>
                        <div className="grid gap-1">
                          <span className="text-muted-foreground">To</span>
                          <span>{c.to || "-"}</span>
                        </div>
                        <div className="grid gap-1">
                          <span className="text-muted-foreground">Started</span>
                          <span>{formatTime(c.startedAt)}</span>
                        </div>
                        <div className="grid gap-1">
                          <span className="text-muted-foreground">Completed</span>
                          <span>{formatTime(c.completedAt)}</span>
                        </div>
                        <div className="grid gap-1">
                          <span className="text-muted-foreground">Duration</span>
                          <span>{formatDuration(c.durationSeconds)}</span>
                        </div>
                        <div className="grid gap-1">
                          <span className="text-muted-foreground">Status</span>
                          <span>{c.status || "-"}</span>
                        </div>
                      </div>
                      <Separator />
                      <div className="grid gap-2">
                        <span className="text-muted-foreground">Conclusion</span>
                        <span className="leading-relaxed">{c.conclusion || "-"}</span>
                      </div>
                    </div>
                    <DrawerFooter>
                      <DrawerClose asChild>
                        <Button variant="outline">Close</Button>
                      </DrawerClose>
                    </DrawerFooter>
                  </DrawerContent>
                </Drawer>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
