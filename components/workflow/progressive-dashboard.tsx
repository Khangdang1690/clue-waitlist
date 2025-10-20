"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { DataUploadWizard } from "./data-upload-wizard";
import { DataSchemaVisualization } from "./data-schema-visualization";
import { AIGenerationAnimation } from "./ai-generation-animation";
import { InsightPanel } from "@/components/dashboard/insight-panel";
import { ActionDashboard } from "@/components/dashboard/action-dashboard";
import { DataHub } from "@/components/dashboard/data-hub";
import { useWorkflow } from "@/lib/workflow-context";
import { Sparkles, Database, Brain, Zap } from "lucide-react";

export function ProgressiveDashboard() {
  const { step, setStep } = useWorkflow();

  return (
    <div className="flex-1 space-y-6 p-6 bg-neutral-50">
      {/* Progress Indicator */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">
            {step === "empty" && "Welcome to AI Analyst"}
            {step === "etl-complete" && "Data Connected & Cleaned"}
            {step === "analyzing" && "AI Generating Your Dashboard"}
            {step === "complete" && "Analytics Dashboard"}
          </h1>
          {step !== "empty" && (
            <Button variant="outline" size="sm" onClick={() => setStep("empty")}>
              Reset Demo
            </Button>
          )}
        </div>
        <WorkflowProgressBar currentStep={step} />
      </div>

      {/* Empty State - Upload Only */}
      {step === "empty" && <EmptyState />}

      {/* ETL Complete - Show Schema & Analysis Button */}
      {step === "etl-complete" && <ETLCompleteState />}

      {/* Analyzing - Show AI Generating Everything */}
      {step === "analyzing" && <AnalyzingState />}

      {/* Complete - Show Full Dashboard */}
      {step === "complete" && <CompleteState />}
    </div>
  );
}

function WorkflowProgressBar({ currentStep }: { currentStep: string }) {
  const steps = [
    { id: "empty", label: "Upload Data", icon: Database },
    { id: "etl-complete", label: "Auto-ETL", icon: Zap },
    { id: "analyzing", label: "AI Analysis", icon: Brain },
    { id: "complete", label: "Dashboard Ready", icon: Sparkles },
  ];

  const currentIndex = steps.findIndex((s) => s.id === currentStep);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = idx <= currentIndex;
          const isCurrent = idx === currentIndex;

          return (
            <div key={step.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={`h-10 w-10 flex items-center justify-center border-2 transition-colors ${
                    isActive
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "bg-background border-muted-foreground/30 text-muted-foreground"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p
                  className={`text-xs mt-2 font-medium ${
                    isCurrent ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {step.label}
                </p>
              </div>
              {idx < steps.length - 1 && (
                <div className="flex-1 h-0.5 mx-2 bg-muted relative top-[-12px]">
                  <div
                    className={`h-full transition-all ${
                      idx < currentIndex ? "bg-blue-600" : "bg-muted"
                    }`}
                    style={{ width: idx < currentIndex ? "100%" : "0%" }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EmptyState() {
  const { setStep } = useWorkflow();

  const handleETLComplete = () => {
    setStep("etl-complete");
  };

  return (
    <div className="space-y-6">
      <DataUploadWizard onComplete={handleETLComplete} />
    </div>
  );
}

function ETLCompleteState() {
  const { setStep } = useWorkflow();

  return (
    <div className="space-y-6">
      <DataSchemaVisualization />

      <Card className="p-8 text-center bg-gradient-to-r from-blue-500/5 to-purple-500/5 border-blue-200">
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex justify-center">
            <div className="h-16 w-16 bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center">
              <Brain className="h-8 w-8 text-emerald-600" />
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">Data Ready for AI Analysis</h3>
            <p className="text-muted-foreground mb-6">
              Your data has been cleaned, standardized, and connected. AI can now analyze patterns,
              generate insights, and create actionable reports.
            </p>
            <Button size="lg" onClick={() => setStep("analyzing")} className="gap-2">
              <Sparkles className="h-5 w-5" />
              Run AI Analysis
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

function AnalyzingState() {
  return (
    <div className="space-y-6">
      <AIGenerationAnimation />
    </div>
  );
}

function CompleteState() {
  const { setStep } = useWorkflow();

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-r from-emerald-500/5 to-blue-500/5 border-emerald-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Dashboard Generated Successfully!</h3>
              <p className="text-sm text-muted-foreground">
                AI has analyzed your data and created insights, reports, and action items
              </p>
            </div>
          </div>
          <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-200 text-base px-4 py-2">
            Ready
          </Badge>
        </div>
      </Card>

      {/* Full Generated Dashboard */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <InsightPanel />
        </div>
        <div className="space-y-6">
          <DataHub />
        </div>
      </div>
      <ActionDashboard />
    </div>
  );
}
