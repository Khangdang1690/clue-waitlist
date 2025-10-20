"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { mockActionItems, type ActionItem } from "@/lib/mock-data";
import {
  Send,
  MoreVertical,
  Target,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Mail,
} from "lucide-react";

const priorityConfig = {
  high: {
    color: "bg-red-500/10 text-red-700 border-red-200",
    icon: AlertCircle,
  },
  medium: {
    color: "bg-amber-500/10 text-amber-700 border-amber-200",
    icon: TrendingUp,
  },
  low: {
    color: "bg-blue-500/10 text-blue-700 border-blue-200",
    icon: Target,
  },
};

const categoryColors: Record<string, string> = {
  Marketing: "bg-blue-500/10 text-blue-700 border-blue-200",
  Operations: "bg-orange-500/10 text-orange-700 border-orange-200",
  Finance: "bg-purple-500/10 text-purple-700 border-purple-200",
  Sales: "bg-green-500/10 text-green-700 border-green-200",
  Technology: "bg-indigo-500/10 text-indigo-700 border-indigo-200",
};

export function ActionDashboard() {
  const highPriority = mockActionItems.filter((item) => item.priority === "high");
  const mediumPriority = mockActionItems.filter((item) => item.priority === "medium");

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Action Dashboard</h2>
          <p className="text-sm text-muted-foreground">
            AI-recommended actions with estimated business impact
          </p>
        </div>
        <Button size="sm" variant="outline" className="gap-2">
          <Mail className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-4 border-red-200 bg-red-500/5">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <h3 className="font-semibold">High Priority</h3>
          </div>
          <p className="text-3xl font-bold mb-1">{highPriority.length}</p>
          <p className="text-xs text-muted-foreground">Actions requiring immediate attention</p>
        </Card>

        <Card className="p-4 border-amber-200 bg-amber-500/5">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-5 w-5 text-amber-600" />
            <h3 className="font-semibold">Medium Priority</h3>
          </div>
          <p className="text-3xl font-bold mb-1">{mediumPriority.length}</p>
          <p className="text-xs text-muted-foreground">Optimization opportunities</p>
        </Card>

        <Card className="p-4 border-emerald-200 bg-emerald-500/5">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            <h3 className="font-semibold">Projected Impact</h3>
          </div>
          <p className="text-3xl font-bold mb-1">$482K</p>
          <p className="text-xs text-muted-foreground">Estimated revenue opportunity</p>
        </Card>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-red-600" />
            High Priority Actions
          </h3>
          <div className="space-y-3">
            {highPriority.map((item) => (
              <ActionCard key={item.id} action={item} />
            ))}
          </div>
        </div>

        <div className="pt-4">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-amber-600" />
            Medium Priority Actions
          </h3>
          <div className="space-y-3">
            {mediumPriority.map((item) => (
              <ActionCard key={item.id} action={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionCard({ action }: { action: ActionItem }) {
  const config = priorityConfig[action.priority];
  const PriorityIcon = config.icon;

  return (
    <Card className="p-4 hover:bg-accent/50 transition-colors">
      <div className="flex items-start gap-4">
        <div className="flex-1 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-semibold text-sm">{action.title}</h3>
                <Badge variant="outline" className={config.color}>
                  {action.priority}
                </Badge>
                <Badge variant="outline" className={categoryColors[action.category] || "bg-gray-500/10 text-gray-700 border-gray-200"}>
                  {action.category}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                {action.description}
              </p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>View Details</DropdownMenuItem>
                <DropdownMenuItem>Edit Action</DropdownMenuItem>
                <DropdownMenuItem>Mark Complete</DropdownMenuItem>
                <DropdownMenuItem className="text-red-600">
                  Dismiss
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="bg-muted/50 p-3 rounded space-y-2">
            <div className="flex items-start gap-2">
              <Target className="h-4 w-4 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground mb-0.5">
                  Recommended Action
                </p>
                <p className="text-sm font-medium">{action.recommendedAction}</p>
              </div>
            </div>
            <div className="flex items-start gap-2 pt-2 border-t border-border/50">
              <TrendingUp className="h-4 w-4 text-emerald-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground mb-0.5">
                  Estimated Impact
                </p>
                <p className="text-sm font-semibold text-emerald-600">
                  {action.estimatedImpact}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button size="sm" className="gap-2">
              <Send className="h-3 w-3" />
              Send to Jira
            </Button>
            <Button size="sm" variant="outline" className="gap-2">
              <svg
                className="h-3 w-3"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
              </svg>
              Send to Slack
            </Button>
            <Button size="sm" variant="outline">
              Assign
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
