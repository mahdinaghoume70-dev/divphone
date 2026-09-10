import { Suspense } from 'react';
import RechercheContent from './RechercheContent';

export default function RecherchePage() {
  return (
    <Suspense fallback={
      <div className="py-12 px-4 max-w-6xl mx-auto min-h-screen text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-900 mx-auto"></div>
        <p className="mt-4 text-gray-600">Chargement...</p>
      </div>
    }>
      <RechercheContent />
    </Suspense>
  );
}