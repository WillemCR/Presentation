import { Package, TrendingDown, Cpu, Activity, Rocket } from 'lucide-react';
import { Card } from './ui/card';

export default function MetransferZipSlide() {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 min-h-[600px]">
      <h2 className="text-4xl font-bold text-slate-900 mb-2">Uitdaging #1</h2>
      <p className="text-xl text-slate-600 mb-8">Client-Side ZIP Generatie met Streaming</p>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <Card className="p-6 bg-red-50 border-2 border-red-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-red-500 p-3 rounded-lg">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-red-900">Het Probleem</h3>
            </div>
          </div>
          <ul className="space-y-2 text-slate-700 text-sm">
            <li>• Bestanden eerst naar PHP-server gestuurd</li>
            <li>• Server maakt ZIP, stuurt dan naar gebruiker</li>
            <li>• Grote bestanden → PHP-FPM & Nginx op 100% CPU/RAM</li>
            <li>• Resultaat: <strong className="text-red-700">504 Gateway Timeout</strong></li>
            <li>• Hele droplet werd instabiel</li>
          </ul>
        </Card>

        <Card className="p-6 bg-green-50 border-2 border-green-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-green-500 p-3 rounded-lg">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-green-900">De Oplossing</h3>
            </div>
          </div>
          <ul className="space-y-2 text-slate-700 text-sm">
            <li>• ZIP-creatie verplaatst naar de <strong>browser</strong></li>
            <li>• Gebruik van <code className="bg-slate-200 px-2 py-0.5 rounded">client-zip@2.3.0</code></li>
            <li>• Bestanden streamen direct van Backblaze B2</li>
            <li>• Geen serverprocessing nodig</li>
            <li>• Oneindige schaalbaarheid</li>
          </ul>
        </Card>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white mb-6">
        <h3 className="text-2xl font-semibold mb-4 flex items-center gap-3">
          <Package className="w-6 h-6" />
          Hoe Het Nu Werkt
        </h3>
        <ol className="space-y-3 text-blue-100">
          <li className="flex gap-3">
            <span className="bg-blue-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">1</span>
            <span>Browser haalt JSON-lijst op met download-URLs van B2</span>
          </li>
          <li className="flex gap-3">
            <span className="bg-blue-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">2</span>
            <span>Elk bestand streamt direct van B2 (geen server tussenstap)</span>
          </li>
          <li className="flex gap-3">
            <span className="bg-blue-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">3</span>
            <span><code>client-zip</code> bouwt ZIP in-browser uit streams</span>
          </li>
          <li className="flex gap-3">
            <span className="bg-blue-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">4</span>
            <span>ZIP downloadt automatisch wanneer compleet</span>
          </li>
        </ol>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-green-100 rounded-lg p-4 border-l-4 border-green-500">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-5 h-5 text-green-700" />
            <h4 className="font-semibold text-green-900">Server Load</h4>
          </div>
          <p className="text-green-800 text-sm">2 vCPU / 2 GB droplet blijft onder <strong>50%</strong></p>
        </div>

        <div className="bg-blue-100 rounded-lg p-4 border-l-4 border-blue-500">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-5 h-5 text-blue-700" />
            <h4 className="font-semibold text-blue-900">Gebruikerservaring</h4>
          </div>
          <p className="text-blue-800 text-sm">Voortgang in % + huidige bestand</p>
        </div>

        <div className="bg-purple-100 rounded-lg p-4 border-l-4 border-purple-500">
          <div className="flex items-center gap-2 mb-2">
            <Rocket className="w-5 h-5 text-purple-700" />
            <h4 className="font-semibold text-purple-900">Schaalbaarheid</h4>
          </div>
          <p className="text-purple-800 text-sm">Oneindig - geen serverlimieten</p>
        </div>
      </div>
    </div>
  );
}
