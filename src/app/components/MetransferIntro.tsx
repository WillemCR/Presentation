import { Upload, Shield, Zap, Users, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import SlideWrapper from './SlideWrapper';

export default function MetransferIntro() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <SlideWrapper
      title="Metransfer"
      subtitle="Intern WeTransfer alternatief - veilige bestandsoverdracht"
    >
      <div className="absolute top-8 right-8 hidden md:block">
        <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
          BPV-opdracht 3 • Hoofdproject
        </div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid md:grid-cols-2 gap-6 mb-8"
      >
        <motion.div variants={item}>
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 h-full">
            <div className="flex items-start gap-4">
              <div className="bg-blue-500 p-3 rounded-lg">
                <Upload className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-slate-900">Doel</h3>
                <p className="text-slate-600 text-sm">
                  Medewerkers en klanten in staat stellen om veilig grote bestanden (tot 5×1GB)
                  te delen zonder e-mail of onveilige externe diensten.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="p-6 bg-gradient-to-br from-green-50 to-white border-2 border-green-200 h-full">
            <div className="flex items-start gap-4">
              <div className="bg-green-500 p-3 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-slate-900">Beveiliging</h3>
                <p className="text-slate-600 text-sm">
                  Wachtwoordbeveiliging, vervaldatums, automatische opruiming,
                  en directe uploads naar Backblaze B2 storage.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-100"
      >
        <h3 className="text-2xl font-semibold mb-4 flex items-center gap-3 text-slate-900">
          <Zap className="w-6 h-6 text-yellow-500" />
          Belangrijkste Features
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            'Client-side ZIP generatie met streaming',
            'Chunked uploads direct naar B2',
            'Wachtwoordbeveiliging op transfers',
            'Automatische vervaldatum & verwijdering',
            'Responsive UI (Tailwind + Alpine.js)',
            'Meerdere bestanden drag-and-drop',
            'Deelbare links met één klik',
            'Real-time voortgang tracking',
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + (index * 0.05) }}
              className="flex items-start gap-2"
            >
              <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span className="text-slate-700 text-sm">{feature}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="bg-blue-50 border border-blue-200 rounded-lg p-4"
      >
        <div className="flex items-start gap-3">
          <Users className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
          <p className="text-slate-700 text-sm">
            <strong>Ontwikkeling:</strong> Bedacht door Andre, ontwikkeld door Luka en mijzelf.
            Draait nu in productie op een eigen DigitalOcean droplet en wordt actief gebruikt door het team.
          </p>
        </div>
      </motion.div>
    </SlideWrapper>
  );
}
