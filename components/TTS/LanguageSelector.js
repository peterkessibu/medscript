// components/LanguageSelector.js
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

export default function LanguageSelector({
    sourceLanguage,
    setSourceLanguage,
    targetLanguage,
    setTargetLanguage,
    languages,
}) {
    return (
        <div className="space-y-2">
            <Label>Language Settings</Label>
            <div className="flex space-x-4">
                <div>
                    <Label htmlFor="source-language">Source Language</Label>
                    <Select value={sourceLanguage} onValueChange={setSourceLanguage}>
                        <SelectTrigger id="source-language" className="w-[180px]">
                            <SelectValue placeholder="Select source" />
                        </SelectTrigger>
                        <SelectContent>
                            {languages.map((lang) => (
                                <SelectItem key={lang.code} value={lang.code}>
                                    {lang.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <Label htmlFor="target-language">Target Language</Label>
                    <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                        <SelectTrigger id="target-language" className="w-[180px]">
                            <SelectValue placeholder="Select target" />
                        </SelectTrigger>
                        <SelectContent>
                            {languages.map((lang) => (
                                <SelectItem key={lang.name} value={lang.name}>
                                    {lang.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </div>
    );
}