import MysticalBackground from '../MysticalBackground';

export default function MysticalBackgroundExample() {
  return (
    <MysticalBackground>
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="font-mystical text-4xl text-mystical-gold mb-4">
            Mystical Background
          </h1>
          <p className="text-mystical-moonlight">
            Atmospheric backdrop with floating particles
          </p>
        </div>
      </div>
    </MysticalBackground>
  );
}