import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const Hero = () => {
  return (
    <div className="min-h-[100dvh] bg-gradient-to-b from-[#a5bcc4] to-white py-16 md:py-24">
      <div className="px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-6">
          <div className="space-y-4">
            <h1 className="text-primary text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
              Transform Your Patient Interactions with MediScript
            </h1>
            <p className="text-muted-foreground max-w-[600px] md:text-xl">
              Real-time medical transcription and intelligent note-taking for
              healthcare professionals
            </p>
            <div className="flex flex-col gap-3 pt-4 sm:flex-row">
              <Link href={"/dashboard"} passHref>
                <Button size="lg" className="font-medium">
                  Start Free Trial
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative h-full w-full overflow-hidden rounded-xl shadow-xl">
            <Image
              src="/image_fx_.jpg"
              alt="Healthcare professional using MediScript"
              width={1200}
              height={800}
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
