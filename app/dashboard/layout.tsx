import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { ModernHeader } from "@/components/dashboard/modern-header";
import { WorkflowProvider } from "@/lib/workflow-context";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <WorkflowProvider>
      <SidebarProvider>
        <AppSidebar />
        <main className="flex-1 flex flex-col w-full">
          <ModernHeader />
          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </main>
      </SidebarProvider>
    </WorkflowProvider>
  );
}
