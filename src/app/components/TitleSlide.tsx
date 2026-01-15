import { Presentation, User, Calendar } from 'lucide-react';

export default function TitleSlide() {
  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-2xl p-12 md:p-16 text-white min-h-[600px] flex flex-col justify-center items-center text-center">
      <div className="mb-8">
        <Presentation className="w-20 h-20 mx-auto mb-4 opacity-90" />
      </div>
      
      <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
        Stageverslag
      </h1>
      
      <div className="w-24 h-1 bg-white/30 rounded-full mb-8"></div>
      
      <h2 className="text-2xl md:text-3xl mb-12 font-light opacity-90">
        Depositado, Ede
      </h2>
      
      <div className="space-y-4 text-lg opacity-80">
        <div className="flex items-center justify-center gap-3">
          <User className="w-5 h-5" />
          <span>Willem van Ede</span>
        </div>
        <div className="flex items-center justify-center gap-3">
          <Calendar className="w-5 h-5" />
          <span>1 sep 2025 – 23 jan 2026</span>
        </div>
      </div>
    </div>
  );
}
