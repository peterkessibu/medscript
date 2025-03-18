import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TranscriptionDisplay({ transcription, translation }) {
  return (
    <div className="w-full space-y-4">
      {/* Desktop view: Side-by-side */}
      <div className="hidden gap-4 md:grid md:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg font-medium">
              Original Speech
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/30 border-primary/30 h-64 overflow-auto rounded-md border-l-4 p-3">
              {transcription || (
                <span className="text-muted-foreground italic">
                  Speech will appear here...
                </span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg font-medium">
              Translation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/30 border-primary/30 h-64 overflow-auto rounded-md border-l-4 p-3">
              {translation || (
                <span className="text-muted-foreground italic">
                  Translation will appear here...
                </span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mobile view: Tabs */}
      <div className="md:hidden">
        <Tabs defaultValue="original" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="original">Original Speech</TabsTrigger>
            <TabsTrigger value="translation">Translation</TabsTrigger>
          </TabsList>
          <TabsContent value="original" className="mt-2">
            <Card>
              <CardContent className="pt-4">
                <div className="bg-muted/30 border-primary/30 h-64 overflow-auto rounded-md border-l-4 p-3">
                  {transcription || (
                    <span className="text-muted-foreground italic">
                      Speech will appear here...
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="translation" className="mt-2">
            <Card>
              <CardContent className="pt-4">
                <div className="bg-muted/30 border-primary/30 h-64 overflow-auto rounded-md border-l-4 p-3">
                  {translation || (
                    <span className="text-muted-foreground italic">
                      Translation will appear here...
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
