import { DashboardPage } from "@/components/dashboard/dashboard-page";
import Header from "@/components/header";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center">
      <Header />
      <DashboardPage />
    </div>
  );
}
