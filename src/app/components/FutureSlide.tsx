import { Compass, GraduationCap, Briefcase, Sparkles } from 'lucide-react';
import { Card } from './ui/card';

export default function FutureSlide() {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 min-h-[600px]">
      <div className="flex items-center gap-3 mb-8">
        <Compass className="w-8 h-8 text-blue-600" />
        <h2 className="text-4xl font-bold text-slate-900">Vooruitblik</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-blue-500 p-3 rounded-lg">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900">Richting na stage</h3>
              <p className="text-sm text-slate-600">Waar ik naartoe wil</p>
            </div>
          </div>
          <ul className="space-y-2 text-slate-700 text-sm">
            <li>• Full-stack developer met focus op performance</li>
            <li>• Security en developer experience prioriteit</li>
            <li>• Kleine autonome teams met impact</li>
          </ul>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-50 to-white border-2 border-green-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-green-500 p-3 rounded-lg">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900">Volgende stappen</h3>
              <p className="text-sm text-slate-600">Korte termijn</p>
            </div>
          </div>
          <ul className="space-y-2 text-slate-700 text-sm">
            <li>• Portfolio en stageprojecten verder uitbouwen</li>
            <li>• 0-uren contract: meer praktijkervaring opdoen bij Depositado</li>
            <li>• Verder verdiepen in Linux en cloud-native tooling</li>
            <li>• Blijven oefenen met UX en productiviteit</li>
          </ul>
        </Card>
      </div>

      <div className="bg-gradient-to-r from-slate-900 to-blue-900 rounded-xl p-6 text-white">
        <div className="flex items-start gap-4">
          <Sparkles className="w-6 h-6 text-yellow-300 mt-1" />
          <p className="text-sm text-white/90">
            Ik wil blijven bouwen aan tools die echte problemen oplossen, met moderne webtechnieken,
            slimme architectuur en een sterke focus op kwaliteit.
          </p>
        </div>
      </div>
    </div>
  );
}
