import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TranscriptionDisplay({ transcription, translation }) {
  return (
    <div className="w-full space-y-4">
      {/* Desktop view: Side-by-side */}
      <div className="hidden md:grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              Original Speech
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-3 bg-muted/30 rounded-md h-64 overflow-auto border-l-4 border-primary/30">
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
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              Translation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-3 bg-muted/30 rounded-md h-64 overflow-auto border-l-4 border-primary/30">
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
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="original">Original Speech</TabsTrigger>
            <TabsTrigger value="translation">Translation</TabsTrigger>
          </TabsList>
          <TabsContent value="original" className="mt-2">
            <Card>
              <CardContent className="pt-4">
                <div className="p-3 bg-muted/30 rounded-md h-64 overflow-auto border-l-4 border-primary/30">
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
                <div className="p-3 bg-muted/30 rounded-md h-64 overflow-auto border-l-4 border-primary/30">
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
