import { CheckCircle2, XCircle, Trophy } from 'lucide-react';

export default function ArchComparisonSlide() {
  const comparisons = [
    {
      aspect: 'Snelheid & Responsiviteit',
      arch: 'Extreem snel, geen bloat',
      archGood: true,
      windows: 'Voelt traag na verloop van tijd',
      windowsGood: false,
    },
    {
      aspect: 'Aanpassingsvermogen',
      arch: '100% op maat voor jou',
      archGood: true,
      windows: 'Beperkt door Microsoft',
      windowsGood: false,
    },
    {
      aspect: 'Up-to-date Software',
      arch: 'Altijd nieuwste versies',
      archGood: true,
      windows: 'Vaak verouderde pakketten (vooral PHP)',
      windowsGood: false,
    },
    {
      aspect: 'Leercurve',
      arch: 'Steil in het begin',
      archGood: false,
      windows: 'Makkelijk beginnen',
      windowsGood: true,
    },
    {
      aspect: 'Standaard Tools',
      arch: 'Terminal-first, krachtig',
      archGood: true,
      windows: 'GUI tools (Laragon, Herd, WSL)',
      windowsGood: true,
    },
    {
      aspect: 'Bloatware',
      arch: 'Geen bloat',
      archGood: true,
      windows: 'Telemetrie, voorgeinstalleerde apps',
      windowsGood: false,
    },
    {
      aspect: 'Gaming & Adobe',
      arch: 'Verbetert, maar beperkt',
      archGood: false,
      windows: 'Beste ondersteuning (voor nu)',
      windowsGood: true,
    },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-2xl shadow-2xl p-8 md:p-12 min-h-[600px]">
      <h2 className="text-4xl font-bold text-white mb-8 text-center">
        Arch Linux vs Windows
      </h2>

      <div className="bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden">
        <div className="grid grid-cols-3 bg-slate-800 text-white font-semibold text-sm md:text-base">
          <div className="p-4 border-r border-slate-700">Aspect</div>
          <div className="p-4 border-r border-slate-700 bg-blue-600/30">Arch Linux</div>
          <div className="p-4">Windows</div>
        </div>

        {comparisons.map((item, index) => (
          <div
            key={index}
            className={`grid grid-cols-3 text-white text-sm ${
              index % 2 === 0 ? 'bg-white/5' : 'bg-white/10'
            }`}
          >
            <div className="p-4 border-r border-slate-700/50 font-medium">
              {item.aspect}
            </div>
            <div className="p-4 border-r border-slate-700/50 flex items-center gap-2">
              {item.archGood ? (
                <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
              )}
              <span>{item.arch}</span>
            </div>
            <div className="p-4 flex items-center gap-2">
              {item.windowsGood ? (
                <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
              )}
              <span>{item.windows}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-yellow-500/20 border border-yellow-500/40 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <Trophy className="w-8 h-8 text-yellow-400 flex-shrink-0" />
          <div>
            <h3 className="text-xl font-semibold text-yellow-300 mb-2">Conclusie</h3>
            <p className="text-white text-sm leading-relaxed">
              Arch Linux is <strong>niet voor iedereen</strong>. Als je snel iets werkend wilt zonder in config-bestanden te duiken, 
              gebruik dan Windows met Herd/Laragon of Ubuntu. Maar als je <strong>volledige controle</strong> wilt, cutting-edge software, 
              een bliksemsnel systeem en écht wilt begrijpen hoe dingen onder de motorkap werken — dan is Arch ongeëvenaard.
            </p>
            <p className="text-yellow-200 text-sm mt-3 italic">
              Het enige halve punt aftrek is voor af en toe wat setup-tijd (Nvidia-drivers, Wayland-quirks), 
              maar zelfs dat hoort erbij en maakt de overwinning des te zoeter.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
