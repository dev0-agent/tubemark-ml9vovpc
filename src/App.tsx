import { useEffect } from 'react';
import { useTubeStore } from './lib/storage';

export function App() {
  const hydrate = useTubeStore((state) => state.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <h1 className="text-4xl font-bold">TubeMark</h1>
    </div>
  );
}

export default App;
