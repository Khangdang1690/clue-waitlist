"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useWorkflow } from "@/lib/workflow-context";
import {
  Sparkles,
  Brain,
  BarChart3,
  FileText,
  Send,
  Mail,
  CheckCircle2,
  Loader2,
  TrendingUp,
  Target,
} from "lucide-react";

interface GenerationStep {
  id: string;
  type: "insight" | "chart" | "report" | "action" | "email";
  title: string;
  description: string;
  status: "pending" | "generating" | "completed";
  icon: React.ComponentType<{ className?: string }>;
  preview?: React.ReactNode;
}

export function AIGenerationAnimation() {
  const { setStep, addGeneratedItem } = useWorkflow();
  const [progress, setProgress] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [steps, setSteps] = useState<GenerationStep[]>([
    {
      id: "1",
      type: "insight",
      title: "Revenue Decline Analysis",
      description: "Analyzing Q4 revenue patterns and identifying root causes...",
      status: "pending",
      icon: TrendingUp,
    },
    {
      id: "2",
      type: "insight",
      title: "Marketing ROI Insights",
      description: "Calculating marketing efficiency and optimization opportunities...",
      status: "pending",
      icon: Brain,
    },
    {
      id: "3",
      type: "chart",
      title: "Revenue Trends Dashboard",
      description: "Creating interactive visualizations for revenue, profit, and customers...",
      status: "pending",
      icon: BarChart3,
    },
    {
      id: "4",
      type: "chart",
      title: "Regional Performance Charts",
      description: "Generating breakdown by region with comparative analysis...",
      status: "pending",
      icon: BarChart3,
    },
    {
      id: "5",
      type: "report",
      title: "Executive Summary Report",
      description: "Compiling findings into narrative business report...",
      status: "pending",
      icon: FileText,
    },
    {
      id: "6",
      type: "action",
      title: "Jira Tickets Created",
      description: "Creating 3 action items: Marketing budget, warehouse optimization, pricing review",
      status: "pending",
      icon: Target,
    },
    {
      id: "7",
      type: "email",
      title: "Email Drafts Generated",
      description: "Preparing notifications for Marketing Director and Operations Manager...",
      status: "pending",
      icon: Mail,
    },
  ]);

  useEffect(() => {
    runGeneration();
  }, []);

  const runGeneration = async () => {
    for (let i = 0; i < steps.length; i++) {
      // Mark as generating
      setCurrentStepIndex(i);
      setSteps((prev) =>
        prev.map((step, idx) =>
          idx === i ? { ...step, status: "generating" } : step
        )
      );

      // Simulate generation time
      await new Promise((resolve) => setTimeout(resolve, 2500));

      // Mark as completed
      setSteps((prev) =>
        prev.map((step, idx) =>
          idx === i ? { ...step, status: "completed" } : step
        )
      );

      addGeneratedItem(steps[i].title);
      setProgress(((i + 1) / steps.length) * 100);

      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    // All complete - transition to complete state
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setStep("complete");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="p-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-200">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-blue-600 flex items-center justify-center animate-pulse">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg">AI Generating Your Dashboard</h3>
            <p className="text-sm text-muted-foreground">
              Creating insights, visualizations, reports, and actions...
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">{Math.round(progress)}%</p>
            <p className="text-xs text-muted-foreground">Complete</p>
          </div>
        </div>
        <Progress value={progress} className="mt-4 h-2" />
      </Card>

      {/* Generation Steps */}
      <div className="space-y-3">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = idx === currentStepIndex;
          const isCompleted = step.status === "completed";
          const isGenerating = step.status === "generating";

          return (
            <Card
              key={step.id}
              className={`p-4 transition-all ${
                isActive
                  ? "ring-2 ring-blue-500 bg-blue-500/5"
                  : isCompleted
                  ? "bg-emerald-500/5 border-emerald-200"
                  : "opacity-60"
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`h-10 w-10 flex items-center justify-center border-2 transition-colors ${
                    isCompleted
                      ? "bg-emerald-500/10 border-emerald-500"
                      : isGenerating
                      ? "bg-blue-500/10 border-blue-500"
                      : "bg-background border-muted-foreground/30"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  ) : isGenerating ? (
                    <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
                  ) : (
                    <Icon className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-sm">{step.title}</h4>
                    <Badge
                      variant="outline"
                      className={
                        isCompleted
                          ? "bg-emerald-500/10 text-emerald-700 border-emerald-200"
                          : isGenerating
                          ? "bg-blue-500/10 text-blue-700 border-blue-200"
                          : "bg-muted"
                      }
                    >
                      {isCompleted ? "Completed" : isGenerating ? "Generating" : "Pending"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{step.description}</p>

                  {isGenerating && (
                    <div className="mt-3">
                      <Progress value={60} className="h-1" />
                    </div>
                  )}

                  {isCompleted && (
                    <div className="mt-3 p-3 bg-background/50 border border-emerald-200">
                      <div className="flex items-center gap-2 text-xs text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        <span className="font-medium">
                          {step.type === "insight" && "Insight generated and saved"}
                          {step.type === "chart" && "Visualization created"}
                          {step.type === "report" && "Report compiled"}
                          {step.type === "action" && "3 tickets created in Jira"}
                          {step.type === "email" && "2 email drafts prepared"}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Summary Stats */}
      {progress === 100 && (
        <Card className="p-6 bg-gradient-to-r from-emerald-500/5 to-blue-500/5 border-emerald-200">
          <h3 className="font-semibold mb-4">Generation Complete!</h3>
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold">2</p>
              <p className="text-xs text-muted-foreground">Insights</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">2</p>
              <p className="text-xs text-muted-foreground">Dashboards</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">3</p>
              <p className="text-xs text-muted-foreground">Jira Tickets</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">2</p>
              <p className="text-xs text-muted-foreground">Email Drafts</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
