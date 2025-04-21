// components/TTS/SoapNoteOutputCard.js
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { Loader2, Save, ClipboardCopy, Languages } from "lucide-react";
import SoapNoteEditor from "./SoapNoteEditor";
import SoapNotePreview from "./SoapNotePreview";
import SoapNoteSummary from "./SoapNoteSummary";

export default function SoapNoteOutputCard({
  processedNote,
  setProcessedNote,
  processingError,
  noteSummary,
  isLoadingSummary,
  fetchSummary,
  soapTranslationEnabled,
  setSoapTranslationEnabled,
  soapTargetLanguage,
  setSoapTargetLanguage,
  translatedSoap,
  isSoapTranslating,
  soapDisplayMode,
  setSoapDisplayMode,
  handleCopyToClipboard,
  exportToPdf,
  languages,
}) {
  const hasContent =
    processedNote.subjective ||
    processedNote.objective ||
    processedNote.assessment ||
    processedNote.plan;

  const hasTranslatedContent =
    translatedSoap.subjective ||
    translatedSoap.objective ||
    translatedSoap.assessment ||
    translatedSoap.plan;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>SOAP Note</span>
          <Badge variant="outline">Output</Badge>
        </CardTitle>
        {/* SOAP Translation Controls */}
        <div className="bg-muted/10 mt-2 rounded-lg border p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2">
              <Switch
                id="soap-translation-toggle"
                checked={soapTranslationEnabled}
                onCheckedChange={(checked) => {
                  setSoapTranslationEnabled(checked);
                  if (!checked) setSoapDisplayMode("original");
                }}
                disabled={!hasContent} // Disable if no note content
              />
              <Label
                htmlFor="soap-translation-toggle"
                className={`flex items-center text-xs ${!hasContent ? "cursor-not-allowed opacity-50" : ""}`}
              >
                <Languages className="size-4 text-cyan-700" />
                Translate SOAP Note
              </Label>
            </div>

            {soapTranslationEnabled && hasContent && (
              <div className="flex items-center gap-2">
                <Select
                  value={soapTargetLanguage}
                  onValueChange={setSoapTargetLanguage}
                  disabled={!soapTranslationEnabled}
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
                    onClick={() => setSoapDisplayMode("original")}
                    disabled={!soapTranslationEnabled}
                    className={`px-2.5 py-1 text-xs ${
                      soapDisplayMode === "original"
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted/50"
                    } ${!soapTranslationEnabled ? "cursor-not-allowed opacity-50" : ""}`}
                  >
                    Original
                  </button>
                  <button
                    type="button"
                    onClick={() => setSoapDisplayMode("translated")}
                    disabled={
                      !soapTranslationEnabled ||
                      isSoapTranslating ||
                      !hasTranslatedContent
                    }
                    className={`flex items-center px-2.5 py-1 text-xs ${
                      soapDisplayMode === "translated"
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted/50"
                    } ${!soapTranslationEnabled || isSoapTranslating || !hasTranslatedContent ? "cursor-not-allowed opacity-50" : ""}`}
                  >
                    {isSoapTranslating && soapDisplayMode === "translated" && (
                      <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                    )}
                    Translated
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {processingError && (
          <div className="mb-4 rounded border border-red-200 bg-red-50 p-4 text-red-600">
            {processingError}
          </div>
        )}

        <Tabs defaultValue="edit" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="preview" disabled={!hasContent}>
              Preview
            </TabsTrigger>
            <TabsTrigger value="edit">Edit Sections</TabsTrigger>
            <TabsTrigger value="summary" disabled={!hasContent}>
              Summary
            </TabsTrigger>
          </TabsList>

          <TabsContent value="edit">
            <SoapNoteEditor
              processedNote={processedNote}
              setProcessedNote={setProcessedNote}
              translatedSoap={translatedSoap}
              soapTranslationEnabled={soapTranslationEnabled}
              soapDisplayMode={soapDisplayMode}
            />
          </TabsContent>

          <TabsContent value="preview">
            {hasContent ? (
              <SoapNotePreview
                processedNote={processedNote}
                translatedSoap={translatedSoap}
                soapTranslationEnabled={soapTranslationEnabled}
                soapDisplayMode={soapDisplayMode}
              />
            ) : (
              <p className="text-muted-foreground mt-4 text-center italic">
                Process transcription to preview SOAP note.
              </p>
            )}
          </TabsContent>

          <TabsContent value="summary">
            <SoapNoteSummary
              processedNote={processedNote}
              noteSummary={noteSummary}
              isLoadingSummary={isLoadingSummary}
              fetchSummary={fetchSummary}
            />
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-end space-x-2">
        <Button
          variant="outline"
          onClick={handleCopyToClipboard}
          disabled={!hasContent}
        >
          <ClipboardCopy className="mr-2 h-4 w-4" />
          Copy to Clipboard
        </Button>
        <Button disabled={!hasContent} onClick={exportToPdf}>
          <Save className="mr-2 h-4 w-4" />
          Save Note as PDF
        </Button>
      </CardFooter>
    </Card>
  );
}
