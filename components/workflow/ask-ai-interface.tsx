"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sparkles,
  Send,
  User,
  BarChart3,
  TrendingUp,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
  hasChart?: boolean;
  insights?: string[];
}

export function AskAIInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      content: "Hello! I'm your AI Analyst. Ask me anything about your business data. For example:\n• Why did revenue decrease this quarter?\n• Which marketing channels have the best ROI?\n• What are the top-performing products?\n• Show me customer churn analysis",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const suggestedQuestions = [
    "Why did revenue decrease in Q4?",
    "Which region is underperforming?",
    "What's our customer acquisition cost trend?",
    "Show me the marketing ROI analysis",
  ];

  const handleSendMessage = async (question?: string) => {
    const messageText = question || input;
    if (!messageText.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: messageText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1500));

    let aiResponse: Message;

    if (messageText.toLowerCase().includes("revenue")) {
      aiResponse = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: `I've analyzed the revenue data for Q4. Here's what I found:

**Primary Cause: Marketing Budget Reduction in Central Region**

The Central region experienced a 23% revenue decline ($134,000 loss) in Q4, while other regions grew 8-12%.

**Root Cause Analysis:**
1. Marketing spend in Central dropped 65% (from $78K to $27K/month)
2. This led to 47% fewer new customers
3. Customer churn increased by 12%
4. Meanwhile, competitors increased ad presence by 40%

**The Numbers:**
• Revenue correlation with marketing: 0.89 (very strong)
• Historical ROI in Central: $5.40 per $1 spent
• Total revenue loss: $134,000

I've created a detailed analysis session with charts and code execution logs. Would you like me to generate the full report?`,
        timestamp: new Date(),
        hasChart: true,
        insights: [
          "Central region down 32% month-over-month",
          "Marketing spend cut by 65% in November",
          "Strong 0.89 correlation between marketing and revenue",
        ],
      };
    } else if (messageText.toLowerCase().includes("region")) {
      aiResponse = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: `**Regional Performance Analysis:**

Based on Q4 data across all regions:

**Underperforming:**
• Central Region: -23% revenue ($134K loss)
  - Lowest customer acquisition: -47%
  - Highest churn rate: +12%
  - Marketing spend: Reduced 65%

**Top Performing:**
• North Region: +12% revenue ($98K gain)
  - Strong customer retention: 91%
  - Efficient marketing ROI: $6.2 per $1

• South Region: +8% revenue ($62K gain)
  - Growing market share: +3.2%

**Recommendation:** Reallocate marketing budget to Central region to recover lost ground and counter increased competitor activity.`,
        timestamp: new Date(),
        hasChart: true,
        insights: [
          "Central region needs immediate attention",
          "North region shows best practices to replicate",
          "Overall: 3 regions growing, 1 declining",
        ],
      };
    } else {
      aiResponse = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: `I'll analyze that for you. Let me query the data and run the analysis...

Based on the available data, I can provide insights on:
• Revenue trends across time periods
• Regional and product performance
• Customer behavior patterns
• Marketing efficiency metrics
• Operational KPIs

Please provide more specific context or choose from the suggested questions above for a detailed analysis.`,
        timestamp: new Date(),
      };
    }

    setMessages((prev) => [...prev, aiResponse]);
    setIsTyping(false);
  };

  return (
    <div className="flex flex-col h-[700px]">
      <Card className="flex-1 flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Ask AI Analyst</h3>
                <p className="text-xs text-muted-foreground">
                  Natural language business intelligence
                </p>
              </div>
            </div>
            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-700 border-emerald-200">
              Online
            </Badge>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.type === "ai" && (
                  <div className="h-8 w-8 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="h-4 w-4 text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  } p-4 space-y-3`}
                >
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">
                    {message.content}
                  </p>

                  {message.insights && message.insights.length > 0 && (
                    <div className="pt-3 border-t border-border/50 space-y-2">
                      <p className="text-xs font-semibold flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        Key Insights
                      </p>
                      {message.insights.map((insight, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs">
                          <TrendingUp className="h-3 w-3 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>{insight}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {message.hasChart && (
                    <Button size="sm" variant="secondary" className="gap-2 w-full">
                      <BarChart3 className="h-4 w-4" />
                      View Interactive Dashboard
                    </Button>
                  )}

                  <p className="text-xs opacity-70">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
                {message.type === "user" && (
                  <div className="h-8 w-8 bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                    JD
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3">
                <div className="h-8 w-8 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
                <div className="bg-muted p-4">
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm text-muted-foreground">
                      AI is analyzing your data...
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-4 border-t space-y-3">
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((question, idx) => (
              <Button
                key={idx}
                variant="outline"
                size="sm"
                onClick={() => handleSendMessage(question)}
                disabled={isTyping}
                className="text-xs"
              >
                {question}
              </Button>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Ask me anything about your business data..."
              className="flex-1 h-10 px-4 bg-muted/50 border-0 focus:bg-background focus:ring-1 focus:ring-ring text-sm"
              disabled={isTyping}
            />
            <Button
              onClick={() => handleSendMessage()}
              disabled={isTyping || !input.trim()}
              className="gap-2"
            >
              <Send className="h-4 w-4" />
              Send
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
