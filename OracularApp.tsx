import { useState } from 'react';
import MysticalBackground from './MysticalBackground';
import CrystalBall from './CrystalBall';
import ResultCard from './ResultCard';

interface Audio {
  title: string;
  url: string;
  description: string;
}

export default function OracularApp() {
  const [revealedAudio, setRevealedAudio] = useState<Audio | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const handleRevealAudio = (audio: Audio) => {
    setRevealedAudio(audio);
    setIsSpinning(false);
  };

  const handleCrystalClick = () => {
    setIsSpinning(true);
    setRevealedAudio(null);
  };

  const handleNewReading = () => {
    setRevealedAudio(null);
    setIsSpinning(false);
  };

  return (
    <MysticalBackground>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12 animate-fade-in">
          <h1 
            className="font-romantic text-4xl md:text-6xl text-passion-rosegold mb-4"
            data-testid="text-main-title"
          >
            Oracular Crystal Ball
          </h1>
          <h2 
            className="font-romantic text-2xl md:text-3xl text-passion-crimson mb-6"
            data-testid="text-subtitle"
          >
            of Pleasure
          </h2>
          <p className="text-passion-cream text-lg max-w-2xl mx-auto leading-relaxed">
            Let the passionate flames within the crystal ignite your next sensual journey. 
            Each reading unveils an intimate audio experience designed to awaken your deepest desires.
          </p>
        </header>

        {/* Main Content */}
        <main className="flex flex-col items-center justify-center min-h-[60vh]">
          {!revealedAudio ? (
            <div onClick={handleCrystalClick}>
              <CrystalBall 
                onRevealAudio={handleRevealAudio}
                isSpinning={isSpinning}
              />
            </div>
          ) : (
            <ResultCard 
              audio={revealedAudio}
              onNewReading={handleNewReading}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="text-center mt-16 animate-fade-in">
          <div className="border-t border-passion-burgundy/20 pt-8">
            <p className="text-passion-cream text-sm mb-2">
              Crafted with passionate fire and sensual wisdom
            </p>
            <p className="font-script text-passion-burgundy">
              "Trust in passion's flame, for it illuminates the path to pleasure"
            </p>
          </div>
        </footer>
      </div>
    </MysticalBackground>
  );
}