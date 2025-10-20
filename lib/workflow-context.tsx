"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export type WorkflowStep = "empty" | "etl-complete" | "analyzing" | "complete";

interface WorkflowContextType {
  step: WorkflowStep;
  setStep: (step: WorkflowStep) => void;
  generatedItems: string[];
  addGeneratedItem: (item: string) => void;
  resetWorkflow: () => void;
}

const WorkflowContext = createContext<WorkflowContextType | undefined>(undefined);

export function WorkflowProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState<WorkflowStep>("empty");
  const [generatedItems, setGeneratedItems] = useState<string[]>([]);

  const addGeneratedItem = (item: string) => {
    setGeneratedItems((prev) => [...prev, item]);
  };

  const resetWorkflow = () => {
    setStep("empty");
    setGeneratedItems([]);
  };

  return (
    <WorkflowContext.Provider
      value={{
        step,
        setStep,
        generatedItems,
        addGeneratedItem,
        resetWorkflow,
      }}
    >
      {children}
    </WorkflowContext.Provider>
  );
}

export function useWorkflow() {
  const context = useContext(WorkflowContext);
  if (context === undefined) {
    throw new Error("useWorkflow must be used within a WorkflowProvider");
  }
  return context;
}
