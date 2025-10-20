"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function WaitlistPage() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !company) return;

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, company }),
      });

      if (response.ok) {
        setSubmitted(true);
        setEmail("");
        setCompany("");
      } else {
        console.error('Failed to submit waitlist');
      }
    } catch (error) {
      console.error('Error submitting waitlist:', error);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-950">
      {/* Animated Grid Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-slate-950"></div>
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-30 animate-grid-flow"></div>
      </div>

      {/* Hero Section with Demo Video Side by Side */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-20">
        <div className="grid md:grid-cols-[40%_60%] gap-12 items-center">
          {/* Left: Hero Text and Form */}
          <div className="space-y-8">
            <h1 className="text-6xl md:text-7xl font-light leading-tight tracking-tight font-mono">
              <span className="text-white">clue</span>
              <span className="text-blue-400">.</span>
            </h1>

            <p className="text-xl text-slate-400 font-light max-w-lg">
              Not the best, but the only data team you&apos;ll ever need.
            </p>

            {/* Waitlist Form */}
            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 px-4 text-base bg-slate-900 border-slate-800 text-white placeholder:text-slate-500 focus:border-blue-500 font-light"
                  required
                />
                <Input
                  type="text"
                  placeholder="Company name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="h-12 px-4 text-base bg-slate-900 border-slate-800 text-white placeholder:text-slate-500 focus:border-blue-500 font-light"
                  required
                />
                <Button type="submit" size="lg" className="gap-2 h-12 px-6 bg-blue-600 hover:bg-blue-700 text-white font-light">
                  Join
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            ) : (
              <Card className="p-6 max-w-md bg-emerald-950/50 border-emerald-800">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                  <p className="font-light text-emerald-300">
                    You&apos;re on the list! We&apos;ll be in touch soon.
                  </p>
                </div>
              </Card>
            )}
          </div>

          {/* Right: Demo Video */}
          <div className="relative">
            <div className="aspect-video relative border border-slate-800 overflow-hidden animate-fade-in-up">
              <video
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              >
                <source src="/demo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Q&A Accordion Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 pb-32">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-light mb-3 text-white font-mono">Frequently Asked Questions</h2>
          <p className="text-slate-400 font-light">
            Everything you need to know about clue
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          <AccordionItem value="item-1" className="border border-slate-800 px-6 bg-slate-900/50">
            <AccordionTrigger className="text-left font-light hover:no-underline text-white">
              What is clue?
            </AccordionTrigger>
            <AccordionContent className="text-slate-400 font-light">
              clue is an AI-powered data analysis platform that automatically processes your data
              from any source (Excel, CSV, databases, APIs) and generates actionable insights, reports,
              and recommendations without requiring any coding skills.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="border border-slate-800 px-6 bg-slate-900/50">
            <AccordionTrigger className="text-left font-light hover:no-underline text-white">
              How does the AI understand my data?
            </AccordionTrigger>
            <AccordionContent className="text-slate-400 font-light">
              Our AI uses advanced machine learning to understand your business context, automatically
              clean and structure your data, discover relationships between datasets, and identify
              patterns and trends. It learns from your data schema, column names, and values to provide
              relevant insights.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="border border-slate-800 px-6 bg-slate-900/50">
            <AccordionTrigger className="text-left font-light hover:no-underline text-white">
              What data sources are supported?
            </AccordionTrigger>
            <AccordionContent className="text-slate-400 font-light">
              clue supports Excel files, CSV files, SQL databases (PostgreSQL, MySQL, etc.),
              REST APIs, and integrations with popular tools like Salesforce, HubSpot, Google Sheets,
              and more. We&apos;re continuously adding new integrations.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4" className="border border-slate-800 px-6 bg-slate-900/50">
            <AccordionTrigger className="text-left font-light hover:no-underline text-white">
              Do I need technical or coding skills?
            </AccordionTrigger>
            <AccordionContent className="text-slate-400 font-light">
              No technical skills required! clue is designed for business users, analysts, and
              decision-makers who want insights without writing SQL, Python, or any code. Simply upload
              your data and let the AI do the work.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5" className="border border-slate-800 px-6 bg-slate-900/50">
            <AccordionTrigger className="text-left font-light hover:no-underline text-white">
              What kind of insights and actions does it generate?
            </AccordionTrigger>
            <AccordionContent className="text-slate-400 font-light">
              clue generates interactive dashboards, identifies trends and anomalies, creates
              automated reports, drafts email summaries, suggests actions, and can even open tickets
              in tools like Jira for critical issues. It focuses on actionable insights, not just charts.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-6" className="border border-slate-800 px-6 bg-slate-900/50">
            <AccordionTrigger className="text-left font-light hover:no-underline text-white">
              Is my data secure?
            </AccordionTrigger>
            <AccordionContent className="text-slate-400 font-light">
              Yes! We use enterprise-grade encryption for data in transit and at rest. Your data is
              never shared with third parties, and you have full control over data access and retention.
              We&apos;re SOC 2 compliant and follow industry best practices for data security.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-7" className="border border-slate-800 px-6 bg-slate-900/50">
            <AccordionTrigger className="text-left font-light hover:no-underline text-white">
              When will clue be available?
            </AccordionTrigger>
            <AccordionContent className="text-slate-400 font-light">
              We&apos;re currently in closed beta and will be launching publicly soon. Join the waitlist
              to be among the first to get early access and exclusive updates about our launch.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  );
}
