export default function SoapNotePreview({
  processedNote,
  translatedSoap,
  soapTranslationEnabled,
  soapDisplayMode,
}) {
  const isTranslatedView =
    soapTranslationEnabled && soapDisplayMode === "translated";

  const getDisplayValue = (section) => {
    const value = isTranslatedView
      ? translatedSoap[section]
      : processedNote[section];
    return value || `No ${section} information recorded.`;
  };

  return (
    <div className="mt-4 space-y-4 rounded-lg border p-4">
      <div>
        <h3 className="text-md font-bold">Subjective</h3>
        <p className="text-sm whitespace-pre-line">
          {getDisplayValue("subjective")}
        </p>
      </div>

      <div>
        <h3 className="text-md font-bold">Objective</h3>
        <p className="text-sm whitespace-pre-line">
          {getDisplayValue("objective")}
        </p>
      </div>

      <div>
        <h3 className="text-md font-bold">Assessment</h3>
        <p className="text-sm whitespace-pre-line">
          {getDisplayValue("assessment")}
        </p>
      </div>

      <div>
        <h3 className="text-md font-bold">Plan</h3>
        <p className="text-sm whitespace-pre-line">{getDisplayValue("plan")}</p>
      </div>
    </div>
  );
}
