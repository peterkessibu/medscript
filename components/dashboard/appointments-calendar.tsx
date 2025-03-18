import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock } from "lucide-react";

type Appointment = {
  id: string;
  patientName: string;
  patientInitials: string;
  time: string;
  duration: string;
  type: string;
};

const todayAppointments: Appointment[] = [
  {
    id: "1",
    patientName: "Jennifer Adams",
    patientInitials: "JA",
    time: "11:30 AM",
    duration: "30 min",
    type: "Follow-up",
  },
  {
    id: "2",
    patientName: "Thomas Brown",
    patientInitials: "TB",
    time: "1:00 PM",
    duration: "45 min",
    type: "Initial Consultation",
  },
  {
    id: "3",
    patientName: "Lisa Martinez",
    patientInitials: "LM",
    time: "2:15 PM",
    duration: "30 min",
    type: "Medication Review",
  },
  {
    id: "4",
    patientName: "Kevin Taylor",
    patientInitials: "KT",
    time: "3:30 PM",
    duration: "45 min",
    type: "Annual Physical",
  },
];

export function AppointmentsCalendar() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          <span className="text-sm font-medium">Today, March 17</span>
        </div>
        <Button variant="ghost" size="sm">
          View All
        </Button>
      </div>

      <div className="space-y-3">
        {todayAppointments.map((appointment) => (
          <div
            key={appointment.id}
            className="flex items-center gap-3 rounded-lg border p-3"
          >
            <Avatar className="h-8 w-8">
              <AvatarImage
                src={`/placeholder.svg?height=32&width=32`}
                alt={appointment.patientName}
              />
              <AvatarFallback>{appointment.patientInitials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">
                {appointment.patientName}
              </p>
              <div className="text-muted-foreground flex items-center gap-1 text-xs">
                <Clock className="h-3 w-3" />
                <span>{appointment.time}</span>
                <span>•</span>
                <span>{appointment.duration}</span>
              </div>
            </div>
            <Badge variant="outline" className="whitespace-nowrap">
              {appointment.type}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
