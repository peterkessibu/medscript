import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SoapNoteDisplay({ soapNote }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-medium">SOAP Note</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold">Subjective</h3>
            <p>{soapNote.subjective || "No subjective data available."}</p>
          </div>
          <div>
            <h3 className="font-semibold">Objective</h3>
            <p>{soapNote.objective || "No objective data available."}</p>
          </div>
          <div>
            <h3 className="font-semibold">Assessment</h3>
            <p>{soapNote.assessment || "No assessment data available."}</p>
          </div>
          <div>
            <h3 className="font-semibold">Plan</h3>
            <p>{soapNote.plan || "No plan data available."}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}