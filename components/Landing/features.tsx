import { Languages, BrainCog, Shield } from "lucide-react";
import Image from "next/image";

export default function Features() {
  return (
    <div
      id="features"
      className="mb-12 bg-gradient-to-t from-[#c7e2eb] to-white bg-cover bg-no-repeat py-16 md:py-24"
    >
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          Powerful Features for Healthcare Professionals
        </h2>
        <p className="text-muted-foreground mx-auto mt-4 max-w-[800px] text-xl">
          Designed to streamline your workflow and improve patient care with
          MediScript
        </p>
      </div>

      <div className="mx-4 mt-12 flex flex-col items-center justify-center lg:flex-row lg:gap-8">
        {/* Features on the left */}
        <div className="w-full lg:w-1/3">
          <div className="space-y-6">
            {/* Feature 0 */}
            <div className="bg-card flex items-start rounded-xl border p-6 shadow-lg">
              <div className="mr-4 flex flex-col text-lg font-[900] text-amber-800">
                <span>S</span>
                <span>O</span>
                <span>A</span>
                <span>P</span>
              </div>
              <div className="text-left">
                <h3 className="mb-2 text-lg font-bold">SOAP Transcription</h3>
                <p className="text-muted-foreground text-xs md:text-sm">
                  Streamline your documentation with our S-O-A-P format that
                  automatically organizes patient notes into Subjective
                  observations, Objective findings, Assessment details, and
                  treatment Plans.
                </p>
              </div>
            </div>
            {/* Feature 1 */}
            <div className="bg-card flex items-start rounded-xl border p-6 shadow-lg">
              <div className="mr-4">
                <Languages className="size-8 text-cyan-700" />
              </div>
              <div className="text-left">
                <h3 className="mb-2 text-lg font-bold">
                  Real-time Transcription and Translation
                </h3>
                <p className="text-muted-foreground text-xs md:text-sm">
                  Capture every detail of patient interactions as they happen.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-card flex items-start rounded-xl border p-6 shadow-lg">
              <div className="mr-4">
                <BrainCog className="size-8 text-green-700" />
              </div>
              <div className="text-left">
                <h3 className="mb-2 text-lg font-bold">
                  Intelligent Summarization
                </h3>
                <p className="text-muted-foreground text-xs md:text-sm">
                  AI-powered summaries that highlight key medical information.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-card flex items-start rounded-xl border p-6 shadow-lg">
              <div className="mr-4">
                <Shield className="size-8 text-fuchsia-700" />
              </div>
              <div className="text-left">
                <h3 className="mb-2 text-lg font-bold">Secure & Compliant</h3>
                <p className="text-muted-foreground text-xs md:text-sm">
                  HIPAA-compliant platform designed for healthcare privacy
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Image on the right */}
        <div className="my-6 w-full md:w-2/3">
          <div className="rounded-xl shadow-xl">
            <Image
              src="/image_fx_3.jpg"
              alt="Medical dashboard interface"
              width={1200}
              height={800}
              className="h-auto w-full rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
