// components/LanguageSelector.js
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export default function LanguageSelector({
  sourceLanguage,
  setSourceLanguage,
  targetLanguage,
  setTargetLanguage,
  languages,
}) {
  return (
    <div className="space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-4 shadow-sm">
      <div className="flex items-center justify-between border-b pb-2">
        <Label className="text-lg font-medium text-slate-800">
          Language Settings
        </Label>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label
            htmlFor="source-language"
            className="text-sm font-medium text-slate-600"
          >
            Source Language
          </Label>
          <Select value={sourceLanguage} onValueChange={setSourceLanguage}>
            <SelectTrigger
              id="source-language"
              className="w-full bg-white transition-all focus:ring-2 focus:ring-blue-500"
            >
              <SelectValue placeholder="Select source language" />
            </SelectTrigger>
            <SelectContent className="max-h-[300px] overflow-y-auto">
              {languages.map((lang) => (
                <SelectItem
                  key={lang.code}
                  value={lang.code}
                  className="cursor-pointer hover:bg-slate-100"
                >
                  {lang.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label
            htmlFor="target-language"
            className="text-sm font-medium text-slate-600"
          >
            Target Language
          </Label>
          <Select value={targetLanguage} onValueChange={setTargetLanguage}>
            <SelectTrigger
              id="target-language"
              className="w-full bg-white transition-all focus:ring-2 focus:ring-blue-500"
            >
              <SelectValue placeholder="Select target language" />
            </SelectTrigger>
            <SelectContent className="max-h-[300px] overflow-y-auto">
              {languages.map((lang) => (
                <SelectItem
                  key={lang.code}
                  value={lang.code}
                  className="cursor-pointer hover:bg-slate-100"
                >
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
