import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";

export function TTSSidebar() {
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
      <SidebarContent>
        <div className="space-y-4 px-4 py-2">
          <div className="space-y-2">
            <Label className="text-xs font-medium">Patient Name</Label>
            <Input
              type="text"
              placeholder="Enter patient name"
              className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-medium">Patient ID</Label>
            <Input
              type="text"
              placeholder="Enter patient ID"
              className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-medium">Chief Complaint</Label>
            <textarea
              placeholder="Enter chief complaint"
              className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-medium">Date of Visit</Label>
            <Input
              type="date"
              className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-medium">Notes</Label>
            <textarea
              placeholder="Enter additional notes"
              className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
              rows={3}
            />
          </div>
        </div>
      </SidebarContent>
      <SidebarFooter>
        <div className="text-muted-foreground p-4 text-xs">
          <p>© 2025 MedRecord Pro</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
