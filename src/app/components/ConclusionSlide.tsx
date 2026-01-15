import { Trophy, Heart, Lightbulb, TrendingUp, Award } from 'lucide-react';

export default function ConclusionSlide() {
  return (
    <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl shadow-2xl p-8 md:p-12 min-h-[600px] text-white flex flex-col justify-center">
      <div className="text-center mb-12">
        <Trophy className="w-20 h-20 mx-auto mb-6 opacity-90" />
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Conclusie</h2>
        <div className="w-24 h-1 bg-white/30 rounded-full mx-auto"></div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <Lightbulb className="w-8 h-8 mb-4 text-yellow-300" />
          <h3 className="text-xl font-semibold mb-3">Belangrijkste Lessen</h3>
          <ul className="space-y-2 text-sm text-white/90">
            <li>• Schaalbare architectuur zonder dure servers</li>
            <li>• Offloaden naar B2 en de browser werkt echt</li>
            <li>• UX-details maken het verschil</li>
            <li>• Klein team, grote impact</li>
          </ul>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <TrendingUp className="w-8 h-8 mb-4 text-green-300" />
          <h3 className="text-xl font-semibold mb-3">Technische Groei</h3>
          <ul className="space-y-2 text-sm text-white/90">
            <li>• Streaming APIs & chunked uploads onder de knie</li>
            <li>• Linux/servers en DevOps basis</li>
            <li>• Omarchy als dagelijkse omgeving</li>
            <li>• Productie-ready applicaties gebouwd</li>
          </ul>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <Heart className="w-8 h-8 mb-4 text-red-300" />
          <h3 className="text-xl font-semibold mb-3">Persoonlijke Ontwikkeling</h3>
          <ul className="space-y-2 text-sm text-white/90">
            <li>• Proactiever communiceren</li>
            <li>• Pair programming hielp kwaliteit en snelheid</li>
            <li>• Meer vertrouwen in complexe projecten</li>
            <li>• Sterker probleemoplossend vermogen</li>
          </ul>
        </div>
      </div>

      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 mb-8">
        <h3 className="text-xl font-semibold mb-3 flex items-center gap-3">
          <Lightbulb className="w-6 h-6 text-yellow-300" />
          Wat ik anders zou doen
        </h3>
        <ul className="space-y-2 text-sm text-white/90">
          <li>• Eerder feedbackmomenten plannen met stakeholders</li>
          <li>• Sneller UX-testen met echte gebruikers</li>
          <li>• Nog eerder performance-metingen vastleggen</li>
        </ul>
      </div>

      <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 border border-white/30">
        <div className="flex items-start gap-4">
          <Award className="w-10 h-10 text-yellow-300 flex-shrink-0" />
          <div>
            <h3 className="text-2xl font-semibold mb-3">Voornaamste Prestatie</h3>
            <p className="text-lg leading-relaxed text-white/95 mb-4">
              <strong>Metransfer</strong> draait nu in productie en wordt actief gebruikt door het hele Depositado-team. 
              Het lost een echt probleem op dat het hele bedrijf raakte, en het presteert beter dan WeTransfer — 
              allemaal gebouwd met Laravel, een kleine VPS en B2-opslag voor slechts een paar euro per maand.
            </p>
            <p className="text-white/80 italic">
              "Ik heb een echt bedrijfsprobleem opgelost met elegante architectuur en het productie-ready gemaakt."
            </p>
          </div>
        </div>
      </div>

      <div className="text-center mt-8 space-y-2">
        <p className="text-2xl font-semibold">Bedankt!</p>
        <p className="text-white/80">Willem van Ede • Stage Depositado • Januari 2026</p>
      </div>
    </div>
  );
}
