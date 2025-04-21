import { Button } from "@/components/ui/button";
import { Loader2, RefreshCcw } from "lucide-react";

export default function SoapNoteSummary({
  processedNote,
  noteSummary,
  isLoadingSummary,
  fetchSummary,
}) {
  const hasNoteContent =
    processedNote.subjective ||
    processedNote.objective ||
    processedNote.assessment ||
    processedNote.plan;

  return (
    <div className="mt-4">
      <div className="bg-muted/30 rounded-lg border p-4">
        <h3 className="mb-4 text-lg font-bold">Clinical Summary</h3>
        {!hasNoteContent ? (
          <p className="text-muted-foreground italic">
            Generate a note first to see a summary.
          </p>
        ) : (
          <>
            <div className="mb-2 flex justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={fetchSummary}
                disabled={isLoadingSummary}
              >
                {isLoadingSummary ? (
                  <>
                    <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <RefreshCcw className="mr-2 h-3 w-3" />
                    Generate Summary
                  </>
                )}
              </Button>
            </div>

            <div className="space-y-3">
              <div>
                <h4 className="font-medium">Key Findings:</h4>
                <p className="text-xs">
                  {isLoadingSummary ? (
                    <span className="flex items-center">
                      <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                      Generating summary...
                    </span>
                  ) : noteSummary.keyFindings ? (
                    noteSummary.keyFindings
                  ) : (
                    <span className="text-muted-foreground italic">
                      Click Generate Summary to analyze key findings.
                    </span>
                  )}
                </p>
              </div>
              <div className="mt-2">
                <h4 className="font-medium">Main Assessment:</h4>
                <p className="text-xs">
                  {isLoadingSummary ? (
                    <span className="flex items-center">
                      <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                      Generating summary...
                    </span>
                  ) : noteSummary.mainAssessment ? (
                    noteSummary.mainAssessment
                  ) : (
                    <span className="text-muted-foreground italic">
                      Click Generate Summary to analyze assessment.
                    </span>
                  )}
                </p>
              </div>
              <div className="mt-2">
                <h4 className="font-medium">Primary Plan:</h4>
                <p className="text-xs">
                  {isLoadingSummary ? (
                    <span className="flex items-center">
                      <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                      Generating summary...
                    </span>
                  ) : noteSummary.primaryPlan ? (
                    noteSummary.primaryPlan
                  ) : (
                    <span className="text-muted-foreground italic">
                      Click Generate Summary to analyze treatment plan.
                    </span>
                  )}
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
