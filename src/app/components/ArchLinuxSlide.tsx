import { Terminal, Zap, BookOpen, Code } from 'lucide-react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import SlideWrapper from './SlideWrapper';

export default function ArchLinuxSlide() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <SlideWrapper
      title="Arch Linux Review"
      subtitle="Ontwikkelomgeving Setup"
    >
      <div className="absolute top-8 left-8 hidden md:block">
        <span className="bg-green-500/20 text-green-700 text-xs px-3 py-1 rounded-full border border-green-500/30">
          BPV-opdracht 2
        </span>
      </div>
      <div className="absolute top-8 right-8 text-right hidden md:block">
        <div className="text-5xl font-bold text-blue-600">9,5</div>
        <div className="text-sm text-slate-600">/ 10</div>
        <div className="text-yellow-400 text-2xl">★★★★★★★★★☆</div>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid md:grid-cols-2 gap-6 mb-6"
      >
        <motion.div variants={item}>
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 h-full">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-blue-500 p-3 rounded-lg">
                <Code className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900">Development Stack</h3>
              </div>
            </div>
            <ul className="space-y-2 text-slate-700 text-sm">
              <li>• <strong>Nginx</strong> - Webserver / reverse proxy</li>
              <li>• <strong>PHP-FPM</strong> (8.4.15)</li>
              <li>• <strong>MariaDB</strong> lokaal / PostgreSQL via Docker</li>
              <li>• <strong>Docker + Compose</strong> voor containers</li>
              <li>• <strong>Node.js & npm</strong> voor frontend</li>
            </ul>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="p-6 bg-gradient-to-br from-green-50 to-white border-2 border-green-200 h-full">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-green-500 p-3 rounded-lg">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900">Belangrijkste Voordelen</h3>
              </div>
            </div>
            <ul className="space-y-2 text-slate-700 text-sm">
              <li>• <strong>Rolling release</strong> - altijd nieuwste software</li>
              <li>• <strong>Extreem snel</strong> - geen bloatware</li>
              <li>• <strong>Volledige controle</strong> - jij bouwt wat je nodig hebt</li>
              <li>• <strong>Legendarische Wiki</strong> - beste documentatie</li>
              <li>• <strong>AUR packages</strong> - enorme softwarebibliotheek</li>
            </ul>
          </Card>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-6 text-white mb-6"
      >
        <div className="flex items-start gap-4">
          <Terminal className="w-8 h-8 text-blue-400 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="text-xl font-semibold mb-3">Custom Tools Gebouwd</h3>
            <p className="text-slate-300 mb-3 text-sm">
              Toen ik de juiste tools niet kon vinden, heb ik ze zelf gebouwd in Python:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-slate-700/50 rounded-lg p-4">
                <h4 className="font-semibold text-blue-300 mb-2">Color Picker</h4>
                <p className="text-slate-300 text-sm">
                  GTK4 + Pillow + NumPy. Hotkey: Super+Shift+C. Klik pixel → kopieert hex naar clipboard.
                </p>
              </div>
              <div className="bg-slate-700/50 rounded-lg p-4">
                <h4 className="font-semibold text-green-300 mb-2">Snipping Tool</h4>
                <p className="text-slate-300 text-sm">
                  GTK4 + Cairo. Hotkey: Super+PrintScreen. Annoteer met pijlen, blur, tekst → opslaan of kopiëren.
                </p>
              </div>
            </div>
            <p className="text-slate-300 text-xs mt-3">
              Update: mijn Arch-installatie is gesneuveld, nu op Omarchy (Arch distro van DHH). Tools kwijt, maar Omarchy heeft een goede ingebouwde snipper/color picker.
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="flex items-start gap-4 bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500"
      >
        <BookOpen className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-slate-700 text-sm">
            <strong>Filosofie:</strong> Arch volgt het KISS-principe (Keep It Simple, Stupid). Je installeert een minimale basis en voegt alleen toe wat je nodig hebt via <code className="bg-slate-200 px-2 py-0.5 rounded text-xs">pacman</code> en de AUR.
          </p>
          <p className="text-slate-600 text-xs mt-2 italic">
            "BTW, I use Arch" 😏
          </p>
        </div>
      </motion.div>
    </SlideWrapper>
  );
}
