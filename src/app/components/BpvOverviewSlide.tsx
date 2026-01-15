import { ClipboardCheck, Shield, Terminal, Upload } from 'lucide-react';
import { Card } from './ui/card';

export default function BpvOverviewSlide() {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-2xl shadow-2xl p-8 md:p-12 min-h-[600px] text-white">
      <div className="flex items-center gap-3 mb-8">
        <ClipboardCheck className="w-8 h-8 text-blue-300" />
        <h2 className="text-4xl font-bold">BPV-opdrachten</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 bg-white/10 border border-white/20 text-white">
          <div className="flex items-start gap-3 mb-3">
            <Shield className="w-6 h-6 text-blue-300" />
            <h3 className="text-xl font-semibold">Opdracht 1</h3>
          </div>
          <p className="text-sm text-white/80 mb-3">Onderzoekend</p>
          <ul className="space-y-2 text-sm text-white/90">
            <li>• Samenwerking & workflow</li>
            <li>• Versiebeheer en security</li>
            <li>• Backups en hostingpraktijk</li>
          </ul>
        </Card>

        <Card className="p-6 bg-white/10 border border-white/20 text-white">
          <div className="flex items-start gap-3 mb-3">
            <Terminal className="w-6 h-6 text-green-300" />
            <h3 className="text-xl font-semibold">Opdracht 2</h3>
          </div>
          <p className="text-sm text-white/80 mb-3">Toegepast</p>
          <ul className="space-y-2 text-sm text-white/90">
            <li>• Arch Linux review</li>
            <li>• Dev stack + tooling</li>
            <li>• Update: Omarchy als daily driver</li>
          </ul>
        </Card>

        <Card className="p-6 bg-white/10 border border-white/20 text-white">
          <div className="flex items-start gap-3 mb-3">
            <Upload className="w-6 h-6 text-purple-300" />
            <h3 className="text-xl font-semibold">Opdracht 3</h3>
          </div>
          <p className="text-sm text-white/80 mb-3">Archiverend</p>
          <ul className="space-y-2 text-sm text-white/90">
            <li>• Metransfer in productie</li>
            <li>• Client-side ZIP streaming</li>
            <li>• Chunked uploads naar B2</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
