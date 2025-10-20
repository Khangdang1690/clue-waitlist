"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sparkles,
  Play,
  Brain,
  Code,
  BarChart3,
  FileText,
  Check,
  Loader2,
  Terminal,
  Lightbulb,
  TrendingDown,
  AlertCircle,
} from "lucide-react";

interface ThinkingStep {
  id: string;
  type: "reasoning" | "code" | "execution" | "insight";
  title: string;
  content: string;
  status: "pending" | "processing" | "completed";
  timestamp?: string;
}

export function AIAnalysisSession() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [thinkingSteps, setThinkingSteps] = useState<ThinkingStep[]>([]);
  const [showReport, setShowReport] = useState(false);

  const runAnalysis = async () => {
    setIsAnalyzing(true);
    setShowReport(false);
    setAnalysisProgress(0);
    setThinkingSteps([]);

    const steps: ThinkingStep[] = [
      {
        id: "1",
        type: "reasoning",
        title: "Understanding the Question",
        content: `Analyzing query: "Why did revenue decrease in Q4?"

Key aspects to investigate:
• Temporal analysis: Comparing Q4 with Q3 and previous Q4
• Dimensional breakdown: By region, product category, customer segment
• External factors: Market conditions, seasonality, competition
• Internal metrics: Pricing changes, marketing spend, customer retention

Hypothesis generation:
1. Regional performance variance
2. Product mix changes
3. Marketing efficiency decline
4. Customer churn increase`,
        status: "pending",
      },
      {
        id: "2",
        type: "code",
        title: "Data Extraction Query",
        content: `-- Extracting Q4 revenue breakdown by region
SELECT
    r.region_name,
    DATE_TRUNC('month', s.sale_date) as month,
    SUM(s.revenue) as total_revenue,
    COUNT(DISTINCT s.customer_id) as unique_customers,
    AVG(s.order_value) as avg_order_value
FROM sales s
JOIN customers c ON s.customer_id = c.id
JOIN regions r ON c.region_id = r.id
WHERE s.sale_date BETWEEN '2024-10-01' AND '2024-12-31'
GROUP BY r.region_name, DATE_TRUNC('month', s.sale_date)
ORDER BY month, total_revenue DESC;`,
        status: "pending",
      },
      {
        id: "3",
        type: "execution",
        title: "Query Execution Results",
        content: `Retrieved 36 rows in 0.23s

Sample results:
┌──────────────┬────────────┬────────────────┬──────────────────┬──────────────────┐
│ region_name  │ month      │ total_revenue  │ unique_customers │ avg_order_value  │
├──────────────┼────────────┼────────────────┼──────────────────┼──────────────────┤
│ North        │ 2024-10-01 │    $845,230    │      2,341       │      $361        │
│ South        │ 2024-10-01 │    $723,450    │      2,012       │      $360        │
│ Central      │ 2024-10-01 │    $423,120    │      1,245       │      $340        │
│ ...          │ ...        │    ...         │      ...         │      ...         │
└──────────────┴────────────┴────────────────┴──────────────────┴──────────────────┘

✓ Data quality: No nulls, all regions present
✓ Completeness: 100% coverage`,
        status: "pending",
      },
      {
        id: "4",
        type: "reasoning",
        title: "Pattern Detection",
        content: `Analyzing trends and anomalies...

KEY FINDING #1: Central Region Decline
• Oct: $423K → Nov: $378K → Dec: $289K (-32% total)
• Other regions stable or growing (+8-12%)

Correlation analysis:
✗ Not seasonal (previous years showed +15% in Q4)
✗ Not product-related (all categories affected)
✓ IDENTIFIED: Marketing spend in Central reduced by 65% in Nov

KEY FINDING #2: Customer Acquisition
• New customers in Central: -47% vs Q3
• Customer churn: +12% in Central region
• Average order value stable ($340-$360)

Root cause hypothesis strengthened:
→ Reduced marketing → Fewer new customers → Revenue decline`,
        status: "pending",
      },
      {
        id: "5",
        type: "code",
        title: "Marketing Correlation Analysis",
        content: `-- Analyzing marketing spend vs revenue
WITH marketing_data AS (
    SELECT
        region_name,
        DATE_TRUNC('month', campaign_date) as month,
        SUM(spend) as marketing_spend,
        COUNT(DISTINCT lead_id) as leads_generated
    FROM marketing_campaigns
    WHERE campaign_date BETWEEN '2024-07-01' AND '2024-12-31'
    GROUP BY region_name, month
)
SELECT
    m.region_name,
    m.month,
    m.marketing_spend,
    m.leads_generated,
    s.total_revenue,
    ROUND(s.total_revenue / NULLIF(m.marketing_spend, 0), 2) as roi
FROM marketing_data m
JOIN sales_summary s ON m.region_name = s.region AND m.month = s.month
ORDER BY m.region_name, m.month;`,
        status: "pending",
      },
      {
        id: "6",
        type: "insight",
        title: "Root Cause Identified",
        content: `🎯 CONFIRMED: Marketing Budget Reallocation is Primary Cause

Evidence:
1. Central region marketing spend dropped from $78K/month to $27K/month
2. Correlation coefficient: 0.89 between marketing spend and revenue
3. ROI in Central historically strong: $5.40 per $1 spent

Impact cascade:
Marketing Cut (-65%)
  ↓
Fewer Leads (-47%)
  ↓
Lower Customer Acquisition
  ↓
Revenue Decline (-32% or $134K)

Competitive analysis:
• Competitor X increased digital ad presence in Central by 40%
• Market share loss: 8.5% to competitors in Q4

Financial Impact: $134,000 revenue loss in Q4`,
        status: "pending",
      },
    ];

    for (let i = 0; i < steps.length; i++) {
      setThinkingSteps((prev) => [...prev, { ...steps[i], status: "processing" }]);
      setAnalysisProgress(((i + 1) / steps.length) * 100);

      await new Promise((resolve) => setTimeout(resolve, 2500));

      setThinkingSteps((prev) =>
        prev.map((step, idx) =>
          idx === i ? { ...step, status: "completed", timestamp: new Date().toLocaleTimeString() } : step
        )
      );
    }

    setIsAnalyzing(false);
    setShowReport(true);
  };

  const getStepIcon = (type: string, status: string) => {
    if (status === "processing") {
      return <Loader2 className="h-4 w-4 animate-spin text-blue-600" />;
    }
    if (status === "completed") {
      return <Check className="h-4 w-4 text-emerald-600" />;
    }
    switch (type) {
      case "reasoning":
        return <Brain className="h-4 w-4 text-purple-600" />;
      case "code":
        return <Code className="h-4 w-4 text-blue-600" />;
      case "execution":
        return <Terminal className="h-4 w-4 text-green-600" />;
      case "insight":
        return <Lightbulb className="h-4 w-4 text-amber-600" />;
      default:
        return <Sparkles className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Analysis Control */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold mb-1">Analysis Session</h3>
            <p className="text-sm text-muted-foreground">
              Question: Why did revenue decrease in Q4?
            </p>
          </div>
          <Button
            onClick={runAnalysis}
            disabled={isAnalyzing}
            className="gap-2"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Run Analysis
              </>
            )}
          </Button>
        </div>

        {isAnalyzing && (
          <div className="mt-4">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{Math.round(analysisProgress)}%</span>
            </div>
            <Progress value={analysisProgress} className="h-2" />
          </div>
        )}
      </Card>

      {/* AI Thinking Process */}
      {thinkingSteps.length > 0 && (
        <Tabs defaultValue="thinking" className="space-y-4">
          <TabsList>
            <TabsTrigger value="thinking">AI Thinking Process</TabsTrigger>
            <TabsTrigger value="report" disabled={!showReport}>
              Final Report
            </TabsTrigger>
          </TabsList>

          <TabsContent value="thinking">
            <ScrollArea className="h-[600px]">
              <div className="space-y-3 pr-4">
                {thinkingSteps.map((step, idx) => (
                  <Card key={step.id} className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 flex-shrink-0">
                        {getStepIcon(step.type, step.status)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-sm">{step.title}</h4>
                            <Badge
                              variant="outline"
                              className={
                                step.type === "reasoning"
                                  ? "bg-purple-500/10 text-purple-700 border-purple-200"
                                  : step.type === "code"
                                  ? "bg-blue-500/10 text-blue-700 border-blue-200"
                                  : step.type === "execution"
                                  ? "bg-green-500/10 text-green-700 border-green-200"
                                  : "bg-amber-500/10 text-amber-700 border-amber-200"
                              }
                            >
                              {step.type}
                            </Badge>
                          </div>
                          {step.timestamp && (
                            <span className="text-xs text-muted-foreground">
                              {step.timestamp}
                            </span>
                          )}
                        </div>
                        <div
                          className={`text-sm font-mono whitespace-pre-wrap p-3 bg-muted/50 overflow-x-auto ${
                            step.type === "code" ? "text-xs" : ""
                          }`}
                        >
                          {step.content}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="report">
            <Card className="p-6">
              <div className="space-y-6">
                {/* Report Header */}
                <div className="border-b pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">
                        Q4 Revenue Decline Analysis
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        Generated by AI Analyst • {new Date().toLocaleDateString()}
                      </p>
                    </div>
                    <Badge className="bg-red-500/10 text-red-700 border-red-200">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      Critical
                    </Badge>
                  </div>
                </div>

                {/* Executive Summary */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Executive Summary
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Analysis reveals that Q4 revenue declined by 23% ($134,000) in the Central
                    region, while other regions showed healthy growth (8-12%). The primary root
                    cause is a 65% reduction in marketing budget allocation to the Central region,
                    resulting in a 47% decrease in new customer acquisition and 12% increase in
                    churn. This occurred during a period when competitor presence increased by 40%,
                    leading to an 8.5% market share loss.
                  </p>
                </div>

                {/* Key Findings */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <TrendingDown className="h-5 w-5" />
                    Key Findings
                  </h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-red-500/5 border border-red-200">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="h-4 w-4 text-red-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-sm">Central Region Revenue Decline</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Revenue dropped from $423K (Oct) to $289K (Dec), representing a 32%
                            decline and $134K revenue loss
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 bg-amber-500/5 border border-amber-200">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-sm">Marketing Budget Reduction</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Central region marketing spend decreased from $78K/month to $27K/month
                            (-65%), historically generating $5.40 ROI per dollar spent
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 bg-blue-500/5 border border-blue-200">
                      <div className="flex items-start gap-2">
                        <Lightbulb className="h-4 w-4 text-blue-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-sm">Strong Correlation Confirmed</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            0.89 correlation coefficient between marketing spend and revenue,
                            indicating direct causation
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div>
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Sparkles className="h-5 w-5" />
                    Recommended Actions
                  </h3>
                  <div className="space-y-2">
                    <div className="flex items-start gap-3 p-3 bg-emerald-500/5 border border-emerald-200">
                      <div className="h-6 w-6 bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-emerald-700">1</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">
                          Restore Marketing Budget in Central Region
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Increase budget to $75K/month. Expected impact: +$147K revenue recovery
                          within 8 weeks
                        </p>
                        <Button size="sm" className="mt-2 gap-2">
                          Send to Jira
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t">
                  <Button className="gap-2">
                    <FileText className="h-4 w-4" />
                    Download Full Report
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <BarChart3 className="h-4 w-4" />
                    View Dashboard
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
