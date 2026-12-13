import { useState } from 'react';
import { IntroPostcardData } from './types/postcard';
import { decodeIntroCardFromUrl } from './utils/share';
import { IntroPostcardStudio } from './components/IntroPostcardStudio';
import { EnvelopeViewer } from './components/EnvelopeViewer';

export function App() {
  const [sharedCard, setSharedCard] = useState<IntroPostcardData | null>(() =>
    decodeIntroCardFromUrl()
  );

  const handleCreateOwn = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('intro');
    window.history.replaceState({}, '', url.toString());
    setSharedCard(null);
  };

  if (sharedCard) {
    return <EnvelopeViewer data={sharedCard} onCreateOwn={handleCreateOwn} />;
  }

  return <IntroPostcardStudio />;
}

export default App;
