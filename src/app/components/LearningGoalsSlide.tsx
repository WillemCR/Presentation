import { Target, Figma, Server, Keyboard, Users } from 'lucide-react';
import { Card } from './ui/card';

export default function LearningGoalsSlide() {
  const goals = [
    {
      icon: Figma,
      title: 'Figma & Design Vaardigheden',
      description: 'Wireframes en professionele designs bouwen',
      result: 'Zelfstandig complete wireframe-sets maken',
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50',
      borderColor: 'border-pink-200',
    },
    {
      icon: Server,
      title: 'Linux & Server Kennis',
      description: 'Servers, Linux en DevOps basis opbouwen',
      result: 'Arch/Omarchy als daily driver + eenvoudige scripts',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
    },
    {
      icon: Keyboard,
      title: 'Vim Motions voor Productiviteit',
      description: 'Codeersnelheid verhogen met Neovim',
      result: 'Meetbaar sneller editen, dagelijks toegepast',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
    {
      icon: Users,
      title: 'Soft Skills & Communicatie',
      description: 'Betere sociale interacties met team & klanten',
      result: 'Comfortabeler in sociale situaties, verbeterde samenwerking',
      color: 'from-purple-500 to-violet-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 min-h-[600px]">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Target className="w-8 h-8 text-blue-600" />
          <h2 className="text-4xl font-bold text-slate-900">Leerdoelen</h2>
        </div>
          <p className="text-xl text-slate-600">
            Vier doelstellingen behaald tijdens mijn stage
          </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {goals.map((goal, index) => {
          const IconComponent = goal.icon;
          return (
            <Card
              key={index}
              className={`p-6 ${goal.bgColor} border-2 ${goal.borderColor} hover:shadow-lg transition-shadow`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`bg-gradient-to-br ${goal.color} p-3 rounded-lg`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-900 mb-1">
                    {goal.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3">{goal.description}</p>
                  <div className="bg-white/70 rounded-lg p-3 border border-slate-200">
                    <p className="text-sm text-slate-700">
                      <strong className="text-green-700">✓ Resultaat:</strong>{' '}
                      {goal.result}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h3 className="text-xl font-semibold mb-3">Leerdoel Kader</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <strong>Persoonlijke Interesse Doelen (2):</strong>
            <ul className="mt-2 space-y-1 text-blue-100">
              <li>• Figma design vaardigheden</li>
              <li>• Linux & server kennis</li>
            </ul>
          </div>
          <div>
            <strong>Productiviteit & Evaluatie (2):</strong>
            <ul className="mt-2 space-y-1 text-purple-100">
              <li>• Vim productiviteitsboost</li>
              <li>• Soft skills & communicatie</li>
              <li>• Gebaseerd op tussentijdse feedback</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
