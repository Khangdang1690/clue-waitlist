"use client";

import { useState } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { AskAIInterface } from "@/components/workflow/ask-ai-interface";
import { Bell, Search, HelpCircle, Settings, Sparkles } from "lucide-react";

export function ModernHeader() {
  const [askAIOpen, setAskAIOpen] = useState(false);

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4">
      <div className="flex flex-1 items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="h-4" />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Dashboard</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex items-center gap-2">
        <Dialog open={askAIOpen} onOpenChange={setAskAIOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2 hidden md:flex">
              <Sparkles className="h-4 w-4" />
              Ask AI
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl h-[80vh] p-0">
            <DialogHeader className="p-6 pb-0">
              <DialogTitle>Ask AI Analyst</DialogTitle>
            </DialogHeader>
            <div className="px-6 pb-6 h-full overflow-hidden">
              <AskAIInterface />
            </div>
          </DialogContent>
        </Dialog>

        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setAskAIOpen(true)}>
          <Sparkles className="h-4 w-4" />
        </Button>

        <Button variant="ghost" size="icon">
          <HelpCircle className="h-4 w-4" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-4 w-4" />
              <Badge
                variant="destructive"
                className="absolute -right-1 -top-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
              >
                3
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="max-h-[300px] overflow-y-auto">
              <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                <div className="flex items-center gap-2 w-full">
                  <Badge variant="destructive" className="text-xs">
                    Critical
                  </Badge>
                  <span className="text-xs text-muted-foreground">2m ago</span>
                </div>
                <p className="text-sm font-medium">Revenue declined in Central region</p>
                <p className="text-xs text-muted-foreground">
                  23% decrease detected. Immediate action recommended.
                </p>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                <div className="flex items-center gap-2 w-full">
                  <Badge className="text-xs bg-emerald-500/10 text-emerald-700 border-emerald-200">
                    Success
                  </Badge>
                  <span className="text-xs text-muted-foreground">1h ago</span>
                </div>
                <p className="text-sm font-medium">Data sync completed</p>
                <p className="text-xs text-muted-foreground">
                  All data sources synchronized successfully.
                </p>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex flex-col items-start gap-1 p-3">
                <div className="flex items-center gap-2 w-full">
                  <Badge className="text-xs bg-amber-500/10 text-amber-700 border-amber-200">
                    Warning
                  </Badge>
                  <span className="text-xs text-muted-foreground">3h ago</span>
                </div>
                <p className="text-sm font-medium">Marketing ROI opportunity</p>
                <p className="text-xs text-muted-foreground">
                  Reallocate budget to increase efficiency by 34%.
                </p>
              </DropdownMenuItem>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-center text-sm font-medium">
              View all notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="ghost" size="icon">
          <Settings className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
