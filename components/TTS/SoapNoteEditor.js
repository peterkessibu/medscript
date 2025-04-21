import { Textarea } from "@/components/ui/textarea";

export default function SoapNoteEditor({
  processedNote,
  setProcessedNote,
  translatedSoap,
  soapTranslationEnabled,
  soapDisplayMode,
}) {
  const isTranslatedView =
    soapTranslationEnabled && soapDisplayMode === "translated";

  const handleChange = (section, value) => {
    if (!isTranslatedView) {
      setProcessedNote((prev) => ({ ...prev, [section]: value }));
    }
  };

  return (
    <div className="mt-4 space-y-4">
      <div>
        <h3 className="mb-1 text-xs font-semibold">Subjective</h3>
        <Textarea
          className="min-h-[80px] text-xs"
          placeholder="Patient's history, complaints, and symptoms"
          value={
            isTranslatedView
              ? translatedSoap.subjective
              : processedNote.subjective
          }
          onChange={(e) => handleChange("subjective", e.target.value)}
          readOnly={isTranslatedView}
        />
      </div>

      <div>
        <h3 className="mb-1 text-xs font-semibold">Objective</h3>
        <Textarea
          className="min-h-[80px] text-xs"
          placeholder="Physical examination findings and measurements"
          value={
            isTranslatedView
              ? translatedSoap.objective
              : processedNote.objective
          }
          onChange={(e) => handleChange("objective", e.target.value)}
          readOnly={isTranslatedView}
        />
      </div>

      <div>
        <h3 className="mb-1 text-xs font-semibold">Assessment</h3>
        <Textarea
          className="min-h-[80px] text-xs"
          placeholder="Clinical assessment and diagnosis"
          value={
            isTranslatedView
              ? translatedSoap.assessment
              : processedNote.assessment
          }
          onChange={(e) => handleChange("assessment", e.target.value)}
          readOnly={isTranslatedView}
        />
      </div>

      <div>
        <h3 className="mb-1 text-xs font-semibold">Plan</h3>
        <Textarea
          className="min-h-[80px] text-xs"
          placeholder="Treatment plan and next steps"
          value={isTranslatedView ? translatedSoap.plan : processedNote.plan}
          onChange={(e) => handleChange("plan", e.target.value)}
          readOnly={isTranslatedView}
        />
      </div>
    </div>
  );
}
