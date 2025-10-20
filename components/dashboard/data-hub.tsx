"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockDataSources, type DataSource } from "@/lib/mock-data";
import { DataUploadWizard } from "@/components/workflow/data-upload-wizard";
import {
  Database,
  FileSpreadsheet,
  Cloud,
  Building2,
  Users,
  RefreshCw,
  Plus,
  ChevronRight,
  Upload,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const iconMap = {
  excel: FileSpreadsheet,
  csv: FileSpreadsheet,
  sql: Database,
  api: Cloud,
  erp: Building2,
  crm: Users,
  'google-sheets': FileSpreadsheet,
};

const statusColors = {
  connected: 'bg-emerald-500/10 text-emerald-700 border-emerald-200',
  processing: 'bg-amber-500/10 text-amber-700 border-amber-200',
  error: 'bg-red-500/10 text-red-700 border-red-200',
};

export function DataHub() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Data Hub</h2>
          <p className="text-sm text-muted-foreground">
            Connected data sources and active integrations
          </p>
        </div>
      </div>

      <Tabs defaultValue="sources" className="space-y-4">
        <TabsList>
          <TabsTrigger value="sources">Connected Sources</TabsTrigger>
          <TabsTrigger value="upload">
            <Upload className="h-4 w-4 mr-2" />
            Upload & Auto-ETL
          </TabsTrigger>
          <TabsTrigger value="quality">Data Quality</TabsTrigger>
        </TabsList>

        <TabsContent value="sources" className="space-y-4">
          <div className="flex items-center justify-end mb-4">
            <Button size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              Add Source
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {mockDataSources.map((source) => (
              <DataSourceCard key={source.id} source={source} />
            ))}
          </div>

          <Card className="p-4 border-dashed">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
                  <Plus className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-sm">Connect New Data Source</p>
                  <p className="text-xs text-muted-foreground">
                    Excel, CSV, SQL, API, ERP, CRM, Google Sheets
                  </p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="upload">
          <DataUploadWizard />
        </TabsContent>

        <TabsContent value="quality" className="space-y-4">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Data Quality Overview</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-emerald-500/5 border border-emerald-200">
                <div>
                  <p className="text-sm font-medium">Completeness</p>
                  <p className="text-xs text-muted-foreground">98.5% of records complete</p>
                </div>
                <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-200">
                  Excellent
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-emerald-500/5 border border-emerald-200">
                <div>
                  <p className="text-sm font-medium">Accuracy</p>
                  <p className="text-xs text-muted-foreground">No data integrity issues detected</p>
                </div>
                <Badge className="bg-emerald-500/10 text-emerald-700 border-emerald-200">
                  Excellent
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-500/5 border border-blue-200">
                <div>
                  <p className="text-sm font-medium">Consistency</p>
                  <p className="text-xs text-muted-foreground">95.2% format consistency</p>
                </div>
                <Badge className="bg-blue-500/10 text-blue-700 border-blue-200">
                  Good
                </Badge>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function DataSourceCard({ source }: { source: DataSource }) {
  const Icon = iconMap[source.type];

  return (
    <Card className="p-4 hover:bg-accent/50 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 border bg-background flex items-center justify-center">
            <Icon className="h-5 w-5 text-muted-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">{source.name}</h3>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              {source.type}
            </p>
          </div>
        </div>
        <Badge
          variant="outline"
          className={statusColors[source.status]}
        >
          {source.status}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <p className="text-xs text-muted-foreground">Records</p>
          <p className="text-sm font-semibold">
            {source.recordCount.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Tables</p>
          <p className="text-sm font-semibold">{source.tables.length}</p>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground" suppressHydrationWarning>
          Last sync {formatDistanceToNow(source.lastSync, { addSuffix: true })}
        </span>
        <Button variant="ghost" size="sm" className="h-7 gap-1 px-2">
          <RefreshCw className="h-3 w-3" />
          Sync
        </Button>
      </div>

      <div className="mt-3 pt-3 border-t">
        <p className="text-xs font-medium mb-2 text-muted-foreground">Tables</p>
        <div className="flex flex-wrap gap-1">
          {source.tables.slice(0, 4).map((table) => (
            <Badge
              key={table}
              variant="secondary"
              className="text-xs font-normal"
            >
              {table}
            </Badge>
          ))}
          {source.tables.length > 4 && (
            <Badge variant="secondary" className="text-xs font-normal">
              +{source.tables.length - 4}
            </Badge>
          )}
        </div>
      </div>
    </Card>
  );
}
