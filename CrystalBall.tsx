import CrystalBall from '../CrystalBall';

export default function CrystalBallExample() {
  return (
    <div className="p-8 bg-mystical-midnight min-h-screen flex items-center justify-center">
      <CrystalBall 
        onRevealAudio={(audio) => console.log('Audio revealed:', audio)}
        isSpinning={false}
      />
    </div>
  );
}