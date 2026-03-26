import { VisualLayer } from './components/VisualLayer';
import { AudioLayer } from './components/AudioLayer';
import { useStreamEngine } from './hooks/useStreamEngine';

function App() {
  const { currentMoment, isPaused, togglePause } = useStreamEngine();

  return (
    <main 
      className="relative h-full w-full bg-black overflow-hidden cursor-none"
      onClick={togglePause}
    >
      <VisualLayer moment={currentMoment} />
      <AudioLayer moment={currentMoment} isPaused={isPaused} />
      
      {/* UI will be added in the next task */}
    </main>
  );
}

export default App;
