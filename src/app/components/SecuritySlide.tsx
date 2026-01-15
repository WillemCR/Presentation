import { Shield, Database, Server, HardDrive, Cloud, Lock } from 'lucide-react';
import { Card } from './ui/card';

export default function SecuritySlide() {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-2xl p-8 md:p-12 min-h-[600px] text-white relative">
      <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">
        <Shield className="w-10 h-10 text-blue-400" />
        Beveiliging & Dataprotectie
      </h2>
      <div className="absolute top-8 right-8 hidden md:block">
        <span className="bg-blue-500/20 text-blue-100 text-xs px-3 py-1 rounded-full border border-blue-400/30">
          BPV-opdracht 1
        </span>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 bg-slate-800/50 border-2 border-slate-700 text-white">
          <div className="bg-blue-500/20 p-3 rounded-lg w-fit mb-4">
            <Lock className="w-6 h-6 text-blue-400" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Broncode</h3>
          <ul className="space-y-2 text-slate-300 text-sm">
            <li>• Bare Git repository op DigitalOcean</li>
            <li>• SSH-key only toegang</li>
            <li>• Backups elke 2-24 uur per site</li>
            <li>• Continue on-site + off-site cloning</li>
          </ul>
        </Card>

        <Card className="p-6 bg-slate-800/50 border-2 border-slate-700 text-white">
          <div className="bg-green-500/20 p-3 rounded-lg w-fit mb-4">
            <Server className="w-6 h-6 text-green-400" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Hosting</h3>
          <ul className="space-y-2 text-slate-300 text-sm">
            <li>• Gedeelde high-perf server voor klanten</li>
            <li>• Nginx reverse proxy + virtuele hosts</li>
            <li>• DigitalOcean droplets voor cron/heavy taken</li>
            <li>• Korte lijnen, pragmatische keuzes</li>
          </ul>
        </Card>

        <Card className="p-6 bg-slate-800/50 border-2 border-slate-700 text-white">
          <div className="bg-purple-500/20 p-3 rounded-lg w-fit mb-4">
            <Database className="w-6 h-6 text-purple-400" />
          </div>
          <h3 className="text-xl font-semibold mb-3">Databases</h3>
          <ul className="space-y-2 text-slate-300 text-sm">
            <li>• Managed MySQL/MariaDB bij Combell</li>
            <li>• Dagelijkse automatische backups</li>
            <li>• 14-30 dagen retentie</li>
            <li>• Credentials in 1Password + .env</li>
          </ul>
        </Card>
      </div>

      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="bg-blue-900/30 rounded-lg p-6 border border-blue-500/30">
          <div className="flex items-start gap-4">
            <Cloud className="w-8 h-8 text-blue-400 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-lg mb-2">Extra Bescherming</h4>
              <ul className="space-y-1 text-slate-300 text-sm">
                <li>• Cloudflare DDoS & WAF op de meeste sites</li>
                <li>• Let's Encrypt SSL (automatische vernieuwing)</li>
                <li>• Maandelijkse updates & security scans</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-green-900/30 rounded-lg p-6 border border-green-500/30">
          <div className="flex items-start gap-4">
            <HardDrive className="w-8 h-8 text-green-400 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-lg mb-2">Backup Strategie</h4>
              <ul className="space-y-1 text-slate-300 text-sm">
                <li>• Per-site backuprange: 2-24 uur</li>
                <li>• On-site backups + off-site cloning</li>
                <li>• Database retentie 14-30 dagen</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
        <p className="text-yellow-200 text-sm">
          <strong>Reflectie:</strong> Werken met een kale bare Git-server in plaats van GitHub/GitLab was in het begin wennen, maar het geeft volledige controle en is ontzettend snel. Na 27 jaar weet Depositado precies welke tools werken zonder onnodige poespas.
        </p>
      </div>
    </div>
  );
}
