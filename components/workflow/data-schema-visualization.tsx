"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, ArrowRight, Key, Link2 } from "lucide-react";

export function DataSchemaVisualization() {
  const tables = [
    {
      name: "customers",
      records: 8934,
      columns: ["id", "name", "email", "region_id", "created_at"],
      primaryKey: "id",
    },
    {
      name: "transactions",
      records: 12453,
      columns: ["id", "customer_id", "product_id", "amount", "date"],
      primaryKey: "id",
    },
    {
      name: "products",
      records: 342,
      columns: ["id", "name", "category", "price", "inventory"],
      primaryKey: "id",
    },
    {
      name: "campaigns",
      records: 3421,
      columns: ["id", "name", "spend", "leads", "campaign_date"],
      primaryKey: "id",
    },
  ];

  const relationships = [
    { from: "transactions", to: "customers", key: "customer_id" },
    { from: "transactions", to: "products", key: "product_id" },
    { from: "customers", to: "campaigns", key: "via leads" },
  ];

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Data Schema & Relationships</h3>
        <p className="text-sm text-muted-foreground">
          AI automatically discovered and connected {tables.length} tables with{" "}
          {relationships.length} relationships
        </p>
      </div>

      {/* Schema Visualization */}
      <div className="relative">
        <div className="grid grid-cols-2 gap-6">
          {tables.map((table, idx) => (
            <div key={table.name} className="relative">
              <Card className="p-4 bg-blue-500/5 border-blue-200 hover:bg-blue-500/10 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Database className="h-5 w-5 text-blue-600" />
                    <h4 className="font-semibold">{table.name}</h4>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {table.records.toLocaleString()} rows
                  </Badge>
                </div>

                <div className="space-y-1">
                  {table.columns.slice(0, 4).map((col) => (
                    <div
                      key={col}
                      className="flex items-center gap-2 text-xs font-mono bg-background/50 px-2 py-1"
                    >
                      {col === table.primaryKey && (
                        <Key className="h-3 w-3 text-amber-600" />
                      )}
                      <span className={col === table.primaryKey ? "font-semibold" : ""}>
                        {col}
                      </span>
                    </div>
                  ))}
                  {table.columns.length > 4 && (
                    <div className="text-xs text-muted-foreground px-2">
                      +{table.columns.length - 4} more columns
                    </div>
                  )}
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Relationship Indicators */}
        <div className="mt-6 space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Link2 className="h-4 w-4 text-emerald-600" />
            <span>Discovered Relationships</span>
          </div>
          <div className="grid gap-2">
            {relationships.map((rel, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 p-3 bg-emerald-500/5 border border-emerald-200 text-sm"
              >
                <Badge variant="outline" className="font-mono text-xs">
                  {rel.from}
                </Badge>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
                <Badge variant="outline" className="font-mono text-xs">
                  {rel.to}
                </Badge>
                <span className="text-xs text-muted-foreground ml-auto">
                  via {rel.key}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          <Card className="p-4 text-center bg-muted/50">
            <p className="text-2xl font-bold">{tables.length}</p>
            <p className="text-xs text-muted-foreground">Tables Connected</p>
          </Card>
          <Card className="p-4 text-center bg-muted/50">
            <p className="text-2xl font-bold">
              {tables.reduce((sum, t) => sum + t.records, 0).toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">Total Records</p>
          </Card>
          <Card className="p-4 text-center bg-muted/50">
            <p className="text-2xl font-bold">{relationships.length}</p>
            <p className="text-xs text-muted-foreground">Relationships</p>
          </Card>
        </div>
      </div>
    </Card>
  );
}
