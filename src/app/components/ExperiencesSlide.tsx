import { Clock, Wrench, Users, Rocket } from 'lucide-react';
import { Card } from './ui/card';

export default function ExperiencesSlide() {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 min-h-[600px]">
      <h2 className="text-4xl font-bold text-slate-900 mb-8">Ervaringen</h2>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-blue-500 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900">Startfase</h3>
              <p className="text-sm text-slate-600">Eerste weken op gang komen</p>
            </div>
          </div>
          <ul className="space-y-2 text-slate-700 text-sm">
            <li>• Onboarding, tooling en workflow leren</li>
            <li>• Werken met bare Git + Asana</li>
            <li>• Overstap naar Arch Linux als dev-OS</li>
          </ul>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-50 to-white border-2 border-purple-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-purple-500 p-3 rounded-lg">
              <Wrench className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900">Meewerken in het team</h3>
              <p className="text-sm text-slate-600">Leren door echte taken</p>
            </div>
          </div>
          <ul className="space-y-2 text-slate-700 text-sm">
            <li>• Bugfixes en features voor klantwebsites</li>
            <li>• Interne scripts en tools bouwen</li>
            <li>• Pair programming met co-stagiair</li>
          </ul>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 bg-gradient-to-br from-green-50 to-white border-2 border-green-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-green-500 p-3 rounded-lg">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900">Samenwerking</h3>
              <p className="text-sm text-slate-600">Korte lijnen, pragmatisch</p>
            </div>
          </div>
          <ul className="space-y-2 text-slate-700 text-sm">
            <li>• Dagelijkse stand-up en snelle feedback</li>
            <li>• Zelf verantwoordelijkheid nemen voor kwaliteit</li>
            <li>• Veel leren van senior developers</li>
          </ul>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-orange-50 to-white border-2 border-orange-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-orange-500 p-3 rounded-lg">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900">Hoogtepunt</h3>
              <p className="text-sm text-slate-600">Metransfer in productie</p>
            </div>
          </div>
          <p className="text-slate-700 text-sm">
            Van idee tot productie: een intern platform gebouwd dat regelmatig wordt gebruikt
            voor veilige bestandsoverdracht.
          </p>
        </Card>
      </div>
    </div>
  );
}
