import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, FileText, RefreshCcw, Languages } from "lucide-react";

export default function TranscriptionInputCard({
  transcriptionText,
  setTranscriptionText,
  translatedText,
  translationEnabled,
  setTranslationEnabled,
  targetLanguage,
  setTargetLanguage,
  displayMode,
  setDisplayMode,
  isTranslating,
  isProcessing,
  resetForm,
  handleProcessClick,
  languages,
}) {
  const handleTextChange = (e) => {
    // Only update transcriptionText if not in translated view or translation is off
    if (!translationEnabled || displayMode === "original") {
      setTranscriptionText(e.target.value);
    }
  };

  const currentTextValue =
    translationEnabled && displayMode === "translated"
      ? translatedText
      : transcriptionText;

  const isReadOnly = translationEnabled && displayMode === "translated";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <FileText className="text-primary h-5 w-5" />
            Source Transcription
          </span>
          <Badge variant="outline">Input</Badge>
        </CardTitle>
      </CardHeader>

      {/* Translation Controls */}
      <div className="px-6 pb-2">
        <div className="bg-muted/10 rounded-lg border p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2">
              <Switch
                id="translation-toggle"
                checked={translationEnabled}
                onCheckedChange={(checked) => {
                  setTranslationEnabled(checked);
                  if (!checked) setDisplayMode("original"); // Reset view if disabled
                }}
              />
              <Label
                htmlFor="translation-toggle"
                className="flex items-center text-xs"
              >
                <Languages className="size-4 text-cyan-700" />
                Translation
              </Label>
            </div>

            {translationEnabled && (
              <div className="flex items-center gap-2">
                <Select
                  value={targetLanguage}
                  onValueChange={setTargetLanguage}
                  disabled={!translationEnabled}
                >
                  <SelectTrigger className="h-8 w-[110px] text-xs">
                    <SelectValue placeholder="Language" />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="flex overflow-hidden rounded-md border">
                  <button
                    type="button"
                    onClick={() => setDisplayMode("original")}
                    disabled={!translationEnabled}
                    className={`px-2.5 py-1 text-xs ${
                      displayMode === "original"
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted/50"
                    } ${!translationEnabled ? "cursor-not-allowed opacity-50" : ""}`}
                  >
                    Original
                  </button>
                  <button
                    type="button"
                    onClick={() => setDisplayMode("translated")}
                    disabled={
                      !translationEnabled || isTranslating || !translatedText
                    }
                    className={`flex items-center px-2.5 py-1 text-xs ${
                      displayMode === "translated"
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted/50"
                    } ${!translationEnabled || isTranslating || !translatedText ? "cursor-not-allowed opacity-50" : ""}`}
                  >
                    {isTranslating && displayMode === "translated" && (
                      <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                    )}
                    Translated
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <CardContent>
        <Textarea
          className="min-h-[400px] font-mono text-xs"
          placeholder="Paste or type transcription here... The system will attempt to distinguish between doctor and patient dialogue."
          value={currentTextValue}
          onChange={handleTextChange}
          readOnly={isReadOnly}
        />
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button
          variant="outline"
          size="sm"
          onClick={resetForm}
          disabled={isProcessing}
        >
          <RefreshCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>
        <Button
          onClick={handleProcessClick}
          disabled={isProcessing || !transcriptionText.trim()}
        >
          {isProcessing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            "Structure as SOAP Note"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
