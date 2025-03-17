// components/TranscriptionDisplay.js
import { Label } from '@/components/ui/label';

export default function TranscriptionDisplay({ transcription, translation }) {
    return (
        <div className="grid grid-cols-2 gap-4">
            <div>
                <Label>Transcription</Label>
                <div className="p-2 border rounded-md h-64 overflow-auto">
                    {transcription}
                </div>
            </div>
            <div>
                <Label>Translation</Label>
                <div className="p-2 border rounded-md h-64 overflow-auto">
                    {translation}
                </div>
            </div>
        </div>
    );
}