"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  mockInsights,
  mockKPIs,
  mockRevenueData,
  mockDepartmentMetrics,
  type Insight,
  type KPI,
} from "@/lib/mock-data";
import { AIAnalysisSession } from "@/components/workflow/ai-analysis-session";
import {
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  AlertTriangle,
  Info,
  Sparkles,
  MessageSquare,
  ArrowUp,
  ArrowDown,
  Minus,
  Brain,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const severityConfig = {
  critical: {
    icon: AlertCircle,
    color: "text-red-600",
    bg: "bg-red-500/10",
    border: "border-red-200",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-amber-600",
    bg: "bg-amber-500/10",
    border: "border-amber-200",
  },
  info: {
    icon: Info,
    color: "text-blue-600",
    bg: "bg-blue-500/10",
    border: "border-blue-200",
  },
  positive: {
    icon: CheckCircle,
    color: "text-emerald-600",
    bg: "bg-emerald-500/10",
    border: "border-emerald-200",
  },
};

const categoryColors = {
  finance: "bg-purple-500/10 text-purple-700 border-purple-200",
  marketing: "bg-blue-500/10 text-blue-700 border-blue-200",
  operations: "bg-orange-500/10 text-orange-700 border-orange-200",
  hr: "bg-green-500/10 text-green-700 border-green-200",
  "supply-chain": "bg-indigo-500/10 text-indigo-700 border-indigo-200",
};

export function InsightPanel() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">AI Insights</h2>
          <p className="text-sm text-muted-foreground">
            Real-time analytics and intelligent recommendations
          </p>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <MessageSquare className="h-4 w-4" />
          Ask AI
        </Button>
      </div>

      <Tabs defaultValue="insights" className="space-y-4">
        <TabsList>
          <TabsTrigger value="insights">Insights</TabsTrigger>
          <TabsTrigger value="analysis">
            <Brain className="h-4 w-4 mr-2" />
            AI Analysis
          </TabsTrigger>
          <TabsTrigger value="kpis">Key Metrics</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
        </TabsList>

        <TabsContent value="insights" className="space-y-4">
          {mockInsights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </TabsContent>

        <TabsContent value="analysis">
          <AIAnalysisSession />
        </TabsContent>

        <TabsContent value="kpis" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockKPIs.map((kpi) => (
              <KPICard key={kpi.id} kpi={kpi} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card className="p-6">
            <div className="mb-4">
              <h3 className="font-semibold">Revenue & Profit Trends</h3>
              <p className="text-sm text-muted-foreground">
                Quarterly performance overview
              </p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12 }}
                  stroke="#6b7280"
                />
                <YAxis tick={{ fontSize: 12 }} stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "6px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="profit"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: "#10b981", r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ fill: "#ef4444", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <div className="mb-4">
              <h3 className="font-semibold">Customer Growth</h3>
              <p className="text-sm text-muted-foreground">
                Active customer base expansion
              </p>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={mockRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 12 }}
                  stroke="#6b7280"
                />
                <YAxis tick={{ fontSize: 12 }} stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "6px",
                  }}
                />
                <Bar dataKey="customers" fill="#8b5cf6" radius={[0, 0, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        <TabsContent value="departments" className="space-y-4">
          <Card className="p-6">
            <div className="mb-4">
              <h3 className="font-semibold">Department Performance</h3>
              <p className="text-sm text-muted-foreground">
                Budget utilization and efficiency metrics
              </p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockDepartmentMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="department"
                  tick={{ fontSize: 12 }}
                  stroke="#6b7280"
                />
                <YAxis tick={{ fontSize: 12 }} stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "6px",
                  }}
                />
                <Legend />
                <Bar dataKey="budget" fill="#94a3b8" radius={[0, 0, 0, 0]} />
                <Bar dataKey="spent" fill="#3b82f6" radius={[0, 0, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockDepartmentMetrics.map((dept) => (
              <Card key={dept.department} className="p-4">
                <h4 className="font-semibold text-sm mb-3">{dept.department}</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Budget Used</span>
                      <span className="font-medium">
                        {((dept.spent / dept.budget) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <Progress
                      value={(dept.spent / dept.budget) * 100}
                      className="h-2"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Efficiency</span>
                      <span className="font-medium">{dept.efficiency}%</span>
                    </div>
                    <Progress value={dept.efficiency} className="h-2" />
                  </div>
                  <div className="pt-2 border-t grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <p className="text-muted-foreground">Budget</p>
                      <p className="font-semibold">
                        ${(dept.budget / 1000).toFixed(0)}K
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Spent</p>
                      <p className="font-semibold">
                        ${(dept.spent / 1000).toFixed(0)}K
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function InsightCard({ insight }: { insight: Insight }) {
  const config = severityConfig[insight.severity];
  const Icon = config.icon;

  return (
    <Card className={`p-4 border-l-4 ${config.border}`}>
      <div className="flex items-start gap-4">
        <div className={`p-2 rounded ${config.bg}`}>
          <Icon className={`h-5 w-5 ${config.color}`} />
        </div>
        <div className="flex-1 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-sm">{insight.title}</h3>
                <Badge variant="outline" className={categoryColors[insight.category]}>
                  {insight.category}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {insight.description}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Sparkles className="h-3 w-3 text-muted-foreground" />
              <span className="font-medium">{insight.confidence}%</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {insight.metrics.map((metric, idx) => (
              <div key={idx} className="bg-muted/50 p-2 rounded">
                <p className="text-xs text-muted-foreground mb-0.5">
                  {metric.name}
                </p>
                <p className="text-sm font-semibold">{metric.value}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
            <span suppressHydrationWarning>
              {formatDistanceToNow(insight.timestamp, { addSuffix: true })}
            </span>
            <Button variant="link" size="sm" className="h-auto p-0 text-xs">
              View Details →
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}

function KPICard({ kpi }: { kpi: KPI }) {
  const TrendIcon =
    kpi.trend === "up"
      ? ArrowUp
      : kpi.trend === "down"
      ? ArrowDown
      : Minus;

  const trendColor =
    kpi.trend === "up"
      ? "text-emerald-600"
      : kpi.trend === "down"
      ? "text-red-600"
      : "text-gray-600";

  const changeColor =
    kpi.changeType === "increase"
      ? "text-emerald-600 bg-emerald-500/10"
      : "text-red-600 bg-red-500/10";

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm text-muted-foreground">{kpi.name}</p>
        <TrendIcon className={`h-4 w-4 ${trendColor}`} />
      </div>
      <div className="mb-2">
        <p className="text-2xl font-bold">
          {kpi.unit === "$" && "$"}
          {kpi.value.toLocaleString()}
          {kpi.unit !== "$" && kpi.unit}
        </p>
      </div>
      <div className="flex items-center justify-between">
        <span className={`text-xs font-medium px-2 py-1 rounded ${changeColor}`}>
          {kpi.changeType === "increase" ? "+" : ""}
          {kpi.change}%
        </span>
        <span className="text-xs text-muted-foreground">{kpi.period}</span>
      </div>
    </Card>
  );
}
