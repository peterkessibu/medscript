import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Calendar, FileText, Settings, Users } from "lucide-react";

export function DashboardSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-3 px-4 py-2">
          <Avatar className="h-10 w-10">
            <AvatarImage
              src="/placeholder.svg?height=40&width=40"
              alt="Dr. Jane Smith"
            />
            <AvatarFallback>JS</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-medium">Dr. Jane Smith</span>
            <span className="text-muted-foreground text-xs">
              Family Medicine
            </span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="py-2">
        <div className="mb-4 px-4">
          <div className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
            Main Navigation
          </div>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/dashboard" className="w-full">
              <SidebarMenuButton>
                <Users className="mr-2 h-4 w-4" />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/notes" className="w-full">
              <SidebarMenuButton>
                <FileText className="mr-2 h-4 w-4" />
                <span>Notes</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/text-to-speech" className="w-full">
              <SidebarMenuButton>
                <Calendar className="mr-2 h-4 w-4" />
                <span>Text to Speech</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>

          <div className="mt-6 mb-2 px-4">
            <div className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              Recent Activity
            </div>
          </div>
          <SidebarMenuItem>
            <SidebarMenuButton className="bg-muted/50 hover:bg-muted">
              <FileText className="mr-2 h-4 w-4" />
              <span>Recent Recordings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <div className="mt-auto pt-4">
            <SidebarMenuItem>
              <Link href="/settings" className="w-full">
                <SidebarMenuButton>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </div>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="text-muted-foreground p-4 text-xs">
          <p>© 2025 MedRecord Pro</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
