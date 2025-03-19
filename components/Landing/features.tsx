export default function Features() {
  return (
    <div>
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          Powerful Features for Healthcare Professionals
        </h2>
        <p className="text-muted-foreground mx-auto mt-4 max-w-[800px] text-xl">
          Designed to streamline your workflow and improve patient care
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Feature 1 */}
        <div className="bg-card flex flex-col items-center rounded-xl p-6 text-center shadow-sm">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-green-600"
            >
              <path d="M2 12h5"></path>
              <path d="M9 12h5"></path>
              <path d="M16 12h6"></path>
              <path d="M3 5h4"></path>
              <path d="M10 5h4"></path>
              <path d="M17 5h4"></path>
              <path d="M3 19h4"></path>
              <path d="M10 19h4"></path>
              <path d="M17 19h4"></path>
            </svg>
          </div>
          <h3 className="mb-2 text-xl font-bold">Real-time Transcription</h3>
          <p className="text-muted-foreground">
            Capture every detail of patient interactions as they happen
          </p>
        </div>

        {/* Feature 2 */}
        <div className="bg-card flex flex-col items-center rounded-xl p-6 text-center shadow-sm">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary"
            >
              <path d="M14 3v4a1 1 0 0 0 1 1h4"></path>
              <path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z"></path>
              <path d="M9 9h1"></path>
              <path d="M9 13h6"></path>
              <path d="M9 17h6"></path>
            </svg>
          </div>
          <h3 className="mb-2 text-xl font-bold">Intelligent Summarization</h3>
          <p className="text-muted-foreground">
            AI-powered summaries that highlight key medical information
          </p>
        </div>

        {/* Feature 3 */}
        <div className="bg-card flex flex-col items-center rounded-xl p-6 text-center shadow-sm">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-primary"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect>
              <path d="M7 12h10"></path>
              <path d="M12 7v10"></path>
            </svg>
          </div>
          <h3 className="mb-2 text-xl font-bold">Secure & Compliant</h3>
          <p className="text-muted-foreground">
            HIPAA-compliant platform designed for healthcare privacy
          </p>
        </div>
      </div>
    </div>
  );
}
