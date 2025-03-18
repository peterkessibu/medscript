import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

type ActivityItem = {
  id: string;
  patientName: string;
  patientAvatar?: string;
  patientInitials: string;
  activityType: "recording" | "summary" | "edit";
  description: string;
  time: string;
  status?: "completed" | "in-progress" | "pending";
};

const activityData: ActivityItem[] = [
  {
    id: "1",
    patientName: "Michael Johnson",
    patientInitials: "MJ",
    activityType: "recording",
    description: "Annual physical examination",
    time: "Today, 10:30 AM",
    status: "completed",
  },
  {
    id: "2",
    patientName: "Sarah Williams",
    patientInitials: "SW",
    activityType: "summary",
    description: "Follow-up consultation for hypertension",
    time: "Today, 9:15 AM",
    status: "completed",
  },
  {
    id: "3",
    patientName: "Robert Davis",
    patientInitials: "RD",
    activityType: "recording",
    description: "Initial consultation for lower back pain",
    time: "Yesterday, 3:45 PM",
    status: "in-progress",
  },
  {
    id: "4",
    patientName: "Emily Thompson",
    patientInitials: "ET",
    activityType: "edit",
    description: "Updated medication list for allergies",
    time: "Yesterday, 1:20 PM",
    status: "completed",
  },
  {
    id: "5",
    patientName: "David Wilson",
    patientInitials: "DW",
    activityType: "summary",
    description: "Post-surgery follow-up",
    time: "Mar 15, 2:30 PM",
    status: "pending",
  },
];

export function ActivityFeed() {
  return (
    <div className="space-y-4">
      {activityData.map((item) => (
        <div
          key={item.id}
          className="flex items-start gap-4 rounded-lg border p-3"
        >
          <Avatar>
            <AvatarImage
              src={item.patientAvatar || `/placeholder.svg?height=40&width=40`}
              alt={item.patientName}
            />
            <AvatarFallback>{item.patientInitials}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <p className="font-medium">{item.patientName}</p>
              <Badge
                variant={
                  item.status === "completed"
                    ? "default"
                    : item.status === "in-progress"
                      ? "secondary"
                      : "outline"
                }
                className="ml-auto"
              >
                {item.status === "completed"
                  ? "Completed"
                  : item.status === "in-progress"
                    ? "In Progress"
                    : "Pending"}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{item.description}</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>
                {item.activityType === "recording"
                  ? "Recording"
                  : item.activityType === "summary"
                    ? "Summary"
                    : "Edit"}
              </span>
              <span>•</span>
              <span>{item.time}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
