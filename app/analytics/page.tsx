"use client"
import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { CALL_STATUS_EVENTS, CALL_SUMMARIES, CALL_CONCLUSIONS, type CallSummary } from "@/lib/constants"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { AreaChart, Area, CartesianGrid, XAxis, BarChart, Bar, Tooltip as ReTooltip, PieChart, Pie, Cell } from "recharts"
import { CallLogs } from "@/components/call-logs"

function toDateLabel(iso?: string) {
  if (!iso) return "-"
  try {
    const d = new Date(iso)
    return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`
  } catch {
    return iso
  }
}

const COLORS = ["#0ea5e9", "#22c55e", "#f97316", "#a855f7", "#ef4444"]

export default function Page() {
  const statusByTime = CALL_STATUS_EVENTS.map((e) => ({
    time: toDateLabel(e.timestamp),
    status: e.callStatus,
    duration: typeof e.callDuration === "string" ? Number(e.callDuration) : e.callDuration || 0,
  }))

  const durationSeries = CALL_SUMMARIES.map((s) => ({
    callSid: s.callSid,
    duration: s.completedStatusDurationSeconds || 0,
    label: s.callSid.slice(0, 6),
  }))

  const offeringDistribution = Object.values(
    CALL_SUMMARIES.reduce<Record<string, number>>((acc, s) => {
      acc[s.offeringType] = (acc[s.offeringType] || 0) + 1
      return acc
    }, {})
  ).map((count, idx) => ({
    name: Object.keys(
      CALL_SUMMARIES.reduce<Record<string, number>>((acc, s) => {
        acc[s.offeringType] = (acc[s.offeringType] || 0) + 1
        return acc
      }, {})
    )[idx],
    value: count,
  }))

  const totals = CALL_STATUS_EVENTS.reduce(
    (acc, e) => {
      if (e.callStatus === "answered") acc.answered += 1
      if (e.callStatus === "completed") acc.completed += 1
      if (e.callStatus === "failed" || e.callStatus === "busy" || e.callStatus === "no-answer") acc.denied += 1
      acc.total += 1
      return acc
    },
    { total: 0, answered: 0, completed: 0, denied: 0 }
  )

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">
                <h1 className="text-xl font-semibold">Analytics</h1>
                <p className="text-muted-foreground">
                  Derived from current backend event shape, using constants for now
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 px-4 md:grid-cols-4 lg:px-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Answered</CardTitle>
                  </CardHeader>
                  <CardContent className="text-2xl font-semibold">
                    {totals.answered} / {totals.total}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Completed</CardTitle>
                  </CardHeader>
                  <CardContent className="text-2xl font-semibold">
                    {totals.completed} / {totals.total}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Denied/Failed</CardTitle>
                  </CardHeader>
                  <CardContent className="text-2xl font-semibold">
                    {totals.denied} / {totals.total}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Active Calls</CardTitle>
                  </CardHeader>
                  <CardContent className="text-2xl font-semibold">
                    {totals.total - totals.completed - totals.denied}
                  </CardContent>
                </Card>
              </div>
              <div className="grid grid-cols-1 gap-4 px-4 lg:grid-cols-2 lg:px-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Call Status over Time</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AreaChart
                      width={600}
                      height={260}
                      data={statusByTime}
                      margin={{ left: 0, right: 10 }}
                    >
                      <CartesianGrid vertical={false} />
                      <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} />
                      <ReTooltip />
                      <Area
                        dataKey="duration"
                        type="natural"
                        fill="var(--primary)"
                        fillOpacity={0.2}
                        stroke="var(--primary)"
                      />
                    </AreaChart>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Completed Call Durations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <BarChart width={600} height={260} data={durationSeries}>
                      <CartesianGrid vertical={false} />
                      <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
                      <ReTooltip />
                      <Bar dataKey="duration" fill="var(--primary)" />
                    </BarChart>
                  </CardContent>
                </Card>
              </div>
              <div className="grid grid-cols-1 gap-4 px-4 lg:grid-cols-3 lg:px-6">
                <Card className="col-span-1">
                  <CardHeader>
                    <CardTitle>Offering Distribution</CardTitle>
                  </CardHeader>
                  <CardContent className="flex items-center justify-center">
                    <PieChart width={320} height={240}>
                      <Pie data={offeringDistribution} dataKey="value" nameKey="name" outerRadius={100}>
                        {offeringDistribution.map((_, idx) => (
                          <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                        ))}
                      </Pie>
                      <ReTooltip />
                    </PieChart>
                  </CardContent>
                </Card>
                <Card className="col-span-2">
                  <CardHeader>
                    <CardTitle>Recent Calls</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {CALL_SUMMARIES.map((s: CallSummary) => (
                      <div key={s.callSid} className="grid grid-cols-1 gap-2 sm:grid-cols-5">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{s.offeringType}</Badge>
                          <span className="text-sm text-muted-foreground">{s.stageEndedAt}</span>
                        </div>
                        <div className="text-sm">Turns: {s.turnsCompleted}</div>
                        <div className="text-sm">Model avg: {s.modelLatencyAvgMs}ms</div>
                        <div className="text-sm">KB hits: {s.kbHits}/{s.kbLookups}</div>
                        <div className="text-sm truncate">
                          {CALL_CONCLUSIONS[s.callSid] || "-"}
                        </div>
                        <Separator className="sm:col-span-5" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
              <div className="px-4 lg:px-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Calls Table</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CallLogs />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
