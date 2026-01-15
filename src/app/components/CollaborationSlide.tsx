import { GitBranch, MessageSquare, ClipboardList, Eye, Users } from 'lucide-react';
import { Card } from './ui/card';

export default function CollaborationSlide() {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 min-h-[600px]">
      <h2 className="text-4xl font-bold text-slate-900 mb-8">Hoe Wij Samenwerken</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-blue-500 p-3 rounded-lg">
              <GitBranch className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900">Versiebeheer</h3>
              <p className="text-sm text-slate-600">Self-hosted bare Git repository</p>
            </div>
          </div>
          <ul className="space-y-2 text-slate-700 ml-2">
            <li>• Bare Git server op een DigitalOcean droplet</li>
            <li>• SSH-only toegang voor iedereen</li>
            <li>• Branches: master, develop, feature/xxx, bugfix/xxx</li>
          </ul>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-purple-50 to-white border-2 border-purple-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-purple-500 p-3 rounded-lg">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900">Code Reviews</h3>
              <p className="text-sm text-slate-600">Feedback op aanvraag</p>
            </div>
          </div>
          <ul className="space-y-2 text-slate-700 ml-2">
            <li>• Geen vast review-proces</li>
            <li>• Kwaliteit is eigen verantwoordelijkheid</li>
            <li>• Regelmatig pair programming met co-stagiair</li>
          </ul>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-green-50 to-white border-2 border-green-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-green-500 p-3 rounded-lg">
              <ClipboardList className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900">Projectmanagement</h3>
              <p className="text-sm text-slate-600">Asana bord workflow</p>
            </div>
          </div>
          <ul className="space-y-2 text-slate-700 ml-2">
            <li>• Backlog → Inplannen → Activiteiten per dag</li>
            <li>• Waiting for approval → Done</li>
            <li>• Dagelijkse stand-ups (09:15, 10 min)</li>
            <li>• Taken flexibel opgepakt in klein team</li>
          </ul>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-orange-50 to-white border-2 border-orange-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-orange-500 p-3 rounded-lg">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900">Communicatie</h3>
              <p className="text-sm text-slate-600">Slack + 1Password</p>
            </div>
          </div>
          <ul className="space-y-2 text-slate-700 ml-2">
            <li>• Klant-specifieke kanalen</li>
            <li>• Gecentraliseerde credential vault</li>
            <li>• Snelle asynchrone communicatie</li>
          </ul>
        </Card>
      </div>

      <div className="mt-6 bg-slate-100 rounded-lg p-4 border-l-4 border-blue-500">
        <p className="text-slate-700 flex items-start gap-3">
          <Users className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <span>
            <strong>Belangrijkste inzicht:</strong> Klein team, korte communicatielijnen, pragmatische keuzes en dagelijks afstemmen houden de kwaliteit hoog.
          </span>
        </p>
      </div>
    </div>
  );
}
