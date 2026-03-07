import { useLanguage } from "@/hooks/use-language";

export default function Report() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Report</h1>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <p className="text-gray-300">Report page content coming soon...</p>
        </div>
      </div>
    </div>
  );
}
