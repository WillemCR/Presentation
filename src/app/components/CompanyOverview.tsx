import { Building2, Users, Calendar, Code, Server, Wrench } from 'lucide-react';
import { Card } from './ui/card';

export default function CompanyOverview() {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 min-h-[600px]">
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-slate-900 mb-2">Depositado</h2>
        <p className="text-xl text-slate-600">Digitaal Bureau - Ede, Nederland</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 border-2 border-slate-200 hover:border-blue-400 transition-colors">
          <div className="flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Opgericht</h3>
              <p className="text-slate-600">Sinds 1999 - 27 jaar ervaring</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 border-2 border-slate-200 hover:border-blue-400 transition-colors">
          <div className="flex items-start gap-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Teamgrootte</h3>
              <p className="text-slate-600">6-9 medewerkers + 3 stagiaires</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 border-2 border-slate-200 hover:border-blue-400 transition-colors">
          <div className="flex items-start gap-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Code className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Focusgebieden</h3>
              <p className="text-slate-600">Maatwerk webontwikkeling (MODX CMF, soms Laravel)</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 border-2 border-slate-200 hover:border-blue-400 transition-colors">
          <div className="flex items-start gap-4">
            <div className="bg-orange-100 p-3 rounded-lg">
              <Server className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Diensten</h3>
              <p className="text-slate-600">Hosting, beheer, support & custom plugins</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="bg-slate-50 rounded-xl p-6 border-2 border-slate-200">
        <div className="flex items-start gap-4">
          <Wrench className="w-6 h-6 text-slate-600 mt-1" />
          <div>
            <h3 className="font-semibold text-slate-900 mb-2">Mijn Werkzaamheden</h3>
            <ul className="space-y-2 text-slate-700">
              <li>• Interne Metransfer-tool (veilige bestandsoverdracht)</li>
              <li>• OneTimeSecret alternatief ontwikkeling</li>
              <li>• Bugfixes en features voor MODX & WordPress sites</li>
              <li>• Interne scripts en automatiseringstools</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
