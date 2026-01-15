import { useState } from 'react';
import { ChevronLeft, ChevronRight, Presentation } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Button } from './components/ui/button';
import { Progress } from './components/ui/progress';
import TitleSlide from './components/TitleSlide';
import CompanyOverview from './components/CompanyOverview';
import ExperiencesSlide from './components/ExperiencesSlide';
import CollaborationSlide from './components/CollaborationSlide';
import SecuritySlide from './components/SecuritySlide';
import ArchLinuxSlide from './components/ArchLinuxSlide';
import ArchComparisonSlide from './components/ArchComparisonSlide';
import MetransferIntro from './components/MetransferIntro';
import MetransferZipSlide from './components/MetransferZipSlide';
import MetransferUploadSlide from './components/MetransferUploadSlide';
import LearningGoalsSlide from './components/LearningGoalsSlide';
import BpvOverviewSlide from './components/BpvOverviewSlide';
import ConclusionSlide from './components/ConclusionSlide';
import FutureSlide from './components/FutureSlide';

const slides = [
  { id: 0, component: TitleSlide, title: 'Titel' },
  { id: 1, component: CompanyOverview, title: 'Bedrijf' },
  { id: 2, component: ExperiencesSlide, title: 'Ervaringen' },
  { id: 3, component: CollaborationSlide, title: 'Samenwerking' },
  { id: 4, component: SecuritySlide, title: 'Beveiliging' },
  { id: 5, component: ArchLinuxSlide, title: 'Arch Linux' },
  { id: 6, component: ArchComparisonSlide, title: 'Vergelijking' },
  { id: 7, component: MetransferIntro, title: 'Metransfer' },
  { id: 8, component: MetransferZipSlide, title: 'ZIP Streaming' },
  { id: 9, component: MetransferUploadSlide, title: 'Chunked Upload' },
  { id: 10, component: LearningGoalsSlide, title: 'Leerdoelen' },
  { id: 11, component: BpvOverviewSlide, title: 'BPV-opdrachten' },
  { id: 12, component: ConclusionSlide, title: 'Conclusie' },
  { id: 13, component: FutureSlide, title: 'Vooruitblik' },
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      prevSlide();
    }
  };

  const CurrentSlideComponent = slides[currentSlide].component;
  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex flex-col"
      onKeyDown={handleKeyPress}
      tabIndex={0}
    >
      {/* Progress bar */}
      <Progress value={progress} className="h-1 rounded-none" />

      {/* Main slide area */}
      <div className="flex-1 flex items-center justify-center p-4 md:p-8 overflow-hidden">
        <div className="w-full max-w-6xl h-[600px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={`bg-${currentSlide}`}
              className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/10 via-blue-500/10 to-indigo-500/10 blur-2xl"
              initial={{ opacity: 0, x: -40 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 * direction }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
            <motion.div
              key={`slide-${currentSlide}`}
              className="w-full h-full absolute top-0 left-0"
              initial={{ opacity: 0, x: 80 * direction, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -80 * direction, scale: 0.98 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <CurrentSlideComponent />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation controls */}
      <div className="bg-slate-900/50 backdrop-blur-sm border-t border-slate-700 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          {/* Previous button */}
          <Button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Vorige</span>
          </Button>

          {/* Slide indicator dots */}
          <div className="flex items-center gap-2 overflow-x-auto max-w-md">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => goToSlide(index)}
                className={`flex-shrink-0 transition-all ${index === currentSlide
                    ? 'w-8 h-2 bg-blue-500'
                    : 'w-2 h-2 bg-slate-600 hover:bg-slate-500'
                  } rounded-full`}
                title={slide.title}
              />
            ))}
          </div>

          {/* Next button */}
          <Button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <span className="hidden sm:inline">Volgende</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Slide counter */}
        <div className="text-center mt-2 text-slate-400 text-sm flex items-center justify-center gap-2">
          <Presentation className="w-4 h-4" />
          <span>
            Slide {currentSlide + 1} van {slides.length}
          </span>
        </div>
      </div>
    </div>
  );
}