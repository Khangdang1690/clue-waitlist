"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Upload,
  FileSpreadsheet,
  Database,
  Network,
  Check,
  Loader2,
  Sparkles,
  ChevronRight,
  Plus,
} from "lucide-react";

interface ETLStep {
  id: string;
  title: string;
  description: string;
  status: "pending" | "processing" | "completed";
  details?: string[];
}

interface DataUploadWizardProps {
  onComplete?: () => void;
}

interface UploadedFile {
  name: string;
  size: string;
  rows: number;
  type: "excel" | "csv" | "sql" | "api" | "erp" | "crm";
}

export function DataUploadWizard({ onComplete }: DataUploadWizardProps = {}) {
  const [uploadStep, setUploadStep] = useState<"upload" | "processing" | "complete">("upload");
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([
    { name: "sales_data_q4.csv", size: "2.4 MB", rows: 12453, type: "csv" },
    { name: "customer_database.xlsx", size: "5.1 MB", rows: 8934, type: "excel" },
    { name: "marketing_campaigns.csv", size: "1.2 MB", rows: 3421, type: "csv" },
    { name: "inventory_export.xlsx", size: "3.8 MB", rows: 15672, type: "excel" },
  ]);
  const [etlSteps, setETLSteps] = useState<ETLStep[]>([
    {
      id: "1",
      title: "Understanding Business Context",
      description: "AI analyzing data structure and business domain...",
      status: "pending",
      details: [],
    },
    {
      id: "2",
      title: "Data Type Detection",
      description: "Identifying columns, data types, and formats...",
      status: "pending",
      details: [],
    },
    {
      id: "3",
      title: "Data Cleaning & Standardization",
      description: "Fixing errors, handling nulls, standardizing formats...",
      status: "pending",
      details: [],
    },
    {
      id: "4",
      title: "Relationship Discovery",
      description: "Finding connections between tables and entities...",
      status: "pending",
      details: [],
    },
    {
      id: "5",
      title: "Schema Generation",
      description: "Creating optimized data model...",
      status: "pending",
      details: [],
    },
  ]);

  const [showExcelDialog, setShowExcelDialog] = useState(false);
  const [showSQLDialog, setShowSQLDialog] = useState(false);
  const [showAPIDialog, setShowAPIDialog] = useState(false);

  const handleAddFile = (file: UploadedFile) => {
    setUploadedFiles((prev) => [...prev, file]);
  };

  const simulateETL = async () => {
    setUploadStep("processing");

    const stepDetails = [
      [
        "Detected domain: E-commerce & Retail",
        "Industry metrics: Revenue, CAC, LTV identified",
        "Business context mapped to 4 departments",
      ],
      [
        "Found 47 columns across " + uploadedFiles.length + " files",
        "Detected: 12 numeric, 18 text, 8 dates, 9 categorical",
        "Identified 4 primary keys, 6 foreign key relationships",
      ],
      [
        "Fixed 234 date format inconsistencies",
        "Standardized 89 currency values",
        "Handled 156 null values with intelligent imputation",
        "Removed 23 duplicate records",
      ],
      [
        "Discovered customer_id links: sales ↔ customers",
        "Found product_id relationships across inventory & sales",
        "Mapped campaign_id to customer acquisition",
        "Created 8 relationship constraints",
      ],
      [
        "Generated star schema with 1 fact table, 3 dimension tables",
        "Created 15 calculated fields and KPIs",
        "Optimized for analytical queries",
      ],
    ];

    for (let i = 0; i < etlSteps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setETLSteps((prev) =>
        prev.map((step, idx) => {
          if (idx === i) {
            return {
              ...step,
              status: "processing",
            };
          }
          return step;
        })
      );

      await new Promise((resolve) => setTimeout(resolve, 1500));

      setETLSteps((prev) =>
        prev.map((step, idx) => {
          if (idx === i) {
            return {
              ...step,
              status: "completed",
              details: stepDetails[i],
            };
          }
          return step;
        })
      );
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));
    setUploadStep("complete");

    // Notify parent component that ETL is complete
    if (onComplete) {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      {uploadStep === "upload" && (
        <Card className="p-8">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="h-20 w-20 bg-blue-500/10 flex items-center justify-center border-2 border-dashed border-blue-500/30">
                <Upload className="h-10 w-10 text-blue-600" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Upload Your Data Sources</h3>
              <p className="text-sm text-muted-foreground">
                Connect to databases, APIs, ERP, CRM systems or upload files
              </p>
            </div>

            <div className="flex gap-3 justify-center flex-wrap">
              <Dialog open={showExcelDialog} onOpenChange={setShowExcelDialog}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <FileSpreadsheet className="h-4 w-4" />
                    Excel / CSV
                  </Button>
                </DialogTrigger>
                <ExcelUploadDialog onAdd={handleAddFile} onClose={() => setShowExcelDialog(false)} />
              </Dialog>

              <Dialog open={showSQLDialog} onOpenChange={setShowSQLDialog}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Database className="h-4 w-4" />
                    SQL Database
                  </Button>
                </DialogTrigger>
                <SQLConnectionDialog onAdd={handleAddFile} onClose={() => setShowSQLDialog(false)} />
              </Dialog>

              <Dialog open={showAPIDialog} onOpenChange={setShowAPIDialog}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Network className="h-4 w-4" />
                    API / ERP / CRM
                  </Button>
                </DialogTrigger>
                <APIConnectionDialog onAdd={handleAddFile} onClose={() => setShowAPIDialog(false)} />
              </Dialog>
            </div>

            <Separator className="my-6" />

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Connected Data Sources ({uploadedFiles.length})</p>
              </div>
              {uploadedFiles.map((file, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-muted/50 text-left"
                >
                  <div className="flex items-center gap-3">
                    {file.type === "sql" ? (
                      <Database className="h-5 w-5 text-blue-600" />
                    ) : file.type === "api" || file.type === "erp" || file.type === "crm" ? (
                      <Network className="h-5 w-5 text-purple-600" />
                    ) : (
                      <FileSpreadsheet className="h-5 w-5 text-emerald-600" />
                    )}
                    <div>
                      <p className="text-sm font-medium">{file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {file.size} • {file.rows.toLocaleString()} rows
                      </p>
                    </div>
                  </div>
                  <Check className="h-4 w-4 text-emerald-600" />
                </div>
              ))}
            </div>

            {uploadedFiles.length > 0 && (
              <Button onClick={simulateETL} className="gap-2 mt-4" size="lg">
                <Sparkles className="h-5 w-5" />
                Start AI Auto-ETL
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* Processing Section */}
      {uploadStep === "processing" && (
        <div className="space-y-4">
          <Card className="p-6 bg-gradient-to-r from-blue-500/5 to-purple-500/5 border-blue-200">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-blue-500/10">
                <Sparkles className="h-6 w-6 text-blue-600 animate-pulse" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">AI Auto-ETL in Progress</h3>
                <p className="text-sm text-muted-foreground">
                  Our AI is analyzing your data, understanding context, and preparing it for analysis
                </p>
              </div>
            </div>
          </Card>

          <div className="space-y-3">
            {etlSteps.map((step, idx) => (
              <Card key={step.id} className="p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    {step.status === "completed" ? (
                      <div className="h-6 w-6 bg-emerald-500/10 flex items-center justify-center">
                        <Check className="h-4 w-4 text-emerald-600" />
                      </div>
                    ) : step.status === "processing" ? (
                      <div className="h-6 w-6 bg-blue-500/10 flex items-center justify-center">
                        <Loader2 className="h-4 w-4 text-blue-600 animate-spin" />
                      </div>
                    ) : (
                      <div className="h-6 w-6 border-2 border-muted" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-sm">{step.title}</h4>
                      <Badge
                        variant="outline"
                        className={
                          step.status === "completed"
                            ? "bg-emerald-500/10 text-emerald-700 border-emerald-200"
                            : step.status === "processing"
                            ? "bg-blue-500/10 text-blue-700 border-blue-200"
                            : "bg-muted"
                        }
                      >
                        {step.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{step.description}</p>

                    {step.status === "processing" && (
                      <Progress value={45} className="h-1 mb-2" />
                    )}

                    {step.details && step.details.length > 0 && (
                      <div className="mt-3 space-y-1 bg-muted/50 p-3">
                        {step.details.map((detail, detailIdx) => (
                          <div key={detailIdx} className="flex items-start gap-2 text-xs">
                            <Check className="h-3 w-3 text-emerald-600 mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">{detail}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Complete Section */}
      {uploadStep === "complete" && (
        <Card className="p-8">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="h-20 w-20 bg-emerald-500/10 flex items-center justify-center border-2 border-emerald-500/30">
                <Check className="h-10 w-10 text-emerald-600" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Data Ready for Analysis!</h3>
              <p className="text-sm text-muted-foreground">
                AI has successfully processed and optimized your data
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 my-6">
              <div className="p-4 bg-muted/50">
                <p className="text-2xl font-bold">{uploadedFiles.length}</p>
                <p className="text-xs text-muted-foreground">Data Sources</p>
              </div>
              <div className="p-4 bg-muted/50">
                <p className="text-2xl font-bold">
                  {uploadedFiles.reduce((sum, f) => sum + f.rows, 0).toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">Total Records</p>
              </div>
              <div className="p-4 bg-muted/50">
                <p className="text-2xl font-bold">8</p>
                <p className="text-xs text-muted-foreground">Relationships</p>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

// Excel/CSV Upload Dialog
function ExcelUploadDialog({
  onAdd,
  onClose,
}: {
  onAdd: (file: UploadedFile) => void;
  onClose: () => void;
}) {
  const demoFiles = [
    "revenue_analysis.xlsx",
    "customer_churn_data.csv",
    "product_performance.xlsx",
    "quarterly_sales.csv",
    "user_engagement.xlsx",
  ];
  const randomDemoFile = demoFiles[Math.floor(Math.random() * demoFiles.length)];

  const [fileName, setFileName] = useState(randomDemoFile);

  const handleUpload = () => {
    if (!fileName) return;
    onAdd({
      name: fileName,
      size: "3.2 MB",
      rows: Math.floor(Math.random() * 10000) + 5000,
      type: fileName.endsWith(".csv") ? "csv" : "excel",
    });
    setFileName("");
    onClose();
  };

  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle>Upload Excel / CSV File</DialogTitle>
      </DialogHeader>
      <div className="space-y-4 py-4">
        <div className="border-2 border-dashed border-muted-foreground/30 p-8 text-center hover:border-blue-500/50 transition-colors cursor-pointer">
          <Upload className="h-10 w-10 mx-auto mb-3 text-muted-foreground" />
          <p className="text-sm font-medium mb-1">Drop files here or click to browse</p>
          <p className="text-xs text-muted-foreground">Supports .xlsx, .xls, .csv files</p>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Or enter file name for demo:</label>
          <input
            type="text"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            placeholder="e.g., financial_data.xlsx"
            className="w-full h-9 px-3 bg-background border border-input text-sm"
          />
        </div>

        <div className="flex gap-2 justify-end">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleUpload} disabled={!fileName}>
            Add File
          </Button>
        </div>
      </div>
    </DialogContent>
  );
}

// SQL Connection Dialog
function SQLConnectionDialog({
  onAdd,
  onClose,
}: {
  onAdd: (file: UploadedFile) => void;
  onClose: () => void;
}) {
  const demoConnections = [
    { name: "Production Database", host: "prod-db.company.com:5432", db: "sales_db" },
    { name: "Analytics Warehouse", host: "analytics.internal:3306", db: "dwh_main" },
    { name: "Customer Data Store", host: "customer-db.aws.rds:5432", db: "customer_360" },
    { name: "Financial Records DB", host: "finance-db.azure.com:1433", db: "finance_prod" },
  ];
  const randomDemo = demoConnections[Math.floor(Math.random() * demoConnections.length)];

  const [connectionName, setConnectionName] = useState(randomDemo.name);
  const [host, setHost] = useState(randomDemo.host);
  const [database, setDatabase] = useState(randomDemo.db);

  const handleConnect = () => {
    if (!connectionName) return;
    onAdd({
      name: connectionName,
      size: "Database",
      rows: Math.floor(Math.random() * 50000) + 20000,
      type: "sql",
    });
    setConnectionName("");
    setHost("");
    setDatabase("");
    onClose();
  };

  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle>Connect SQL Database</DialogTitle>
      </DialogHeader>
      <div className="space-y-4 py-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Connection Name</label>
          <input
            type="text"
            value={connectionName}
            onChange={(e) => setConnectionName(e.target.value)}
            placeholder="e.g., Production Database"
            className="w-full h-9 px-3 bg-background border border-input text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Host</label>
          <input
            type="text"
            value={host}
            onChange={(e) => setHost(e.target.value)}
            placeholder="localhost:5432"
            className="w-full h-9 px-3 bg-background border border-input text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Database</label>
          <input
            type="text"
            value={database}
            onChange={(e) => setDatabase(e.target.value)}
            placeholder="company_db"
            className="w-full h-9 px-3 bg-background border border-input text-sm"
          />
        </div>

        <div className="flex gap-2 justify-end pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleConnect} disabled={!connectionName}>
            <Database className="h-4 w-4 mr-2" />
            Connect
          </Button>
        </div>
      </div>
    </DialogContent>
  );
}

// API/ERP/CRM Connection Dialog
function APIConnectionDialog({
  onAdd,
  onClose,
}: {
  onAdd: (file: UploadedFile) => void;
  onClose: () => void;
}) {
  const demoConnections = [
    { name: "Salesforce CRM", type: "crm" as const, endpoint: "https://api.salesforce.com/v1/data" },
    { name: "SAP ERP System", type: "erp" as const, endpoint: "https://erp.company.com/api/v2" },
    { name: "HubSpot Marketing", type: "crm" as const, endpoint: "https://api.hubspot.com/marketing/v3" },
    { name: "Stripe Payments API", type: "api" as const, endpoint: "https://api.stripe.com/v1/analytics" },
    { name: "NetSuite ERP", type: "erp" as const, endpoint: "https://netsuite.company.com/api/v1" },
  ];
  const randomDemo = demoConnections[Math.floor(Math.random() * demoConnections.length)];

  const [connectionName, setConnectionName] = useState(randomDemo.name);
  const [connectionType, setConnectionType] = useState<"api" | "erp" | "crm">(randomDemo.type);
  const [endpoint, setEndpoint] = useState(randomDemo.endpoint);

  const handleConnect = () => {
    if (!connectionName) return;
    onAdd({
      name: connectionName,
      size: "API",
      rows: Math.floor(Math.random() * 30000) + 10000,
      type: connectionType,
    });
    setConnectionName("");
    setEndpoint("");
    onClose();
  };

  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle>Connect API / ERP / CRM</DialogTitle>
      </DialogHeader>
      <div className="space-y-4 py-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Connection Type</label>
          <div className="flex gap-2">
            <Button
              variant={connectionType === "api" ? "default" : "outline"}
              size="sm"
              onClick={() => setConnectionType("api")}
            >
              API
            </Button>
            <Button
              variant={connectionType === "erp" ? "default" : "outline"}
              size="sm"
              onClick={() => setConnectionType("erp")}
            >
              ERP
            </Button>
            <Button
              variant={connectionType === "crm" ? "default" : "outline"}
              size="sm"
              onClick={() => setConnectionType("crm")}
            >
              CRM
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Connection Name</label>
          <input
            type="text"
            value={connectionName}
            onChange={(e) => setConnectionName(e.target.value)}
            placeholder="e.g., Salesforce CRM"
            className="w-full h-9 px-3 bg-background border border-input text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">API Endpoint / URL</label>
          <input
            type="text"
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            placeholder="https://api.example.com/v1"
            className="w-full h-9 px-3 bg-background border border-input text-sm"
          />
        </div>

        <div className="flex gap-2 justify-end pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleConnect} disabled={!connectionName}>
            <Network className="h-4 w-4 mr-2" />
            Connect
          </Button>
        </div>
      </div>
    </DialogContent>
  );
}
