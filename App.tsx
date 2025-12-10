import React, { useState } from 'react';
import InputForm from './components/InputForm';
import ItineraryDisplay from './components/ItineraryDisplay';
import { generateItinerary } from './services/geminiService';
import { TravelItinerary, UserInput } from './types';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [itinerary, setItinerary] = useState<TravelItinerary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (data: UserInput) => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateItinerary(data.destination, data.days, data.interests);
      setItinerary(result);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setItinerary(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Header handled inside components usually, but simple title here if needed */}
      {!itinerary && (
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl mb-2">
            Rencanakan Liburanmu
          </h1>
          <p className="text-lg text-gray-600">
            Dapatkan itinerary lengkap yang disesuaikan dengan minatmu dalam hitungan detik.
          </p>
        </div>
      )}

      <div className="w-full max-w-5xl">
        {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-md shadow-sm">
              <div className="flex">
                <div className="flex-shrink-0">
                  <AlertCircle className="h-5 w-5 text-red-400" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
        )}

        {!itinerary ? (
          <InputForm onSubmit={handleFormSubmit} isLoading={loading} />
        ) : (
          <ItineraryDisplay data={itinerary} onReset={handleReset} />
        )}
      </div>
    </div>
  );
};

export default App;
