import { VisualLayer } from './components/VisualLayer';
import { useStreamEngine } from './hooks/useStreamEngine';

function App() {
  const { currentMoment, togglePause } = useStreamEngine();

  return (
    <main 
      className="relative h-full w-full bg-black cursor-none"
      onClick={togglePause}
    >
      <VisualLayer moment={currentMoment} />
      
      {/* 
         Temporarily keeping cursor hidden as per "Invisibility Logic", 
         but will refine in Task 6 
      */}
    </main>
  );
}

export default App;
