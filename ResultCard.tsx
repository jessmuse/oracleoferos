import ResultCard from '../ResultCard';

export default function ResultCardExample() {
  const mockAudio = {
    title: "More Pleasure, Less Pressure",
    url: "https://www.patreon.com/posts/more-pleasure-137532540",
    description: "Release tension and embrace gentle, mindful pleasure"
  };

  return (
    <div className="p-8 bg-mystical-midnight min-h-screen flex items-center justify-center">
      <ResultCard 
        audio={mockAudio}
        onNewReading={() => console.log('New reading requested')}
      />
    </div>
  );
}