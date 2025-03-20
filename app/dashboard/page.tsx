"use client";

import { useState, useEffect } from "react";
import { DashboardPage } from "@/components/dashboard/dashboard-page";
import Header from "@/components/header";
import Loading from "@/components/loading";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="flex min-h-screen flex-col items-center">
      <Header />
      <DashboardPage />
    </div>
  );
}
