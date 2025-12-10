import React, { useState } from 'react';
import { UserInput } from '../types';
import { MapPin, Calendar, Heart, Plane } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: UserInput) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState<number | ''>(3);
  const [interests, setInterests] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (destination && days && interests) {
      onSubmit({ destination, days: Number(days), interests });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      <div className="bg-indigo-600 p-6 text-center">
        <div className="mx-auto bg-indigo-500 w-12 h-12 rounded-full flex items-center justify-center mb-4">
            <Plane className="text-white w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-1">AI Travel Planner</h2>
        <p className="text-indigo-100 text-sm">Design your perfect trip in seconds</p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-6">
        {/* Destination Input */}
        <div className="space-y-2">
          <label htmlFor="destination" className="block text-sm font-medium text-gray-700">
            Tujuan Wisata
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MapPin className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              id="destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g., Kyoto, Japan"
              required
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 hover:bg-white focus:bg-white"
            />
          </div>
        </div>

        {/* Days Input */}
        <div className="space-y-2">
          <label htmlFor="days" className="block text-sm font-medium text-gray-700">
            Durasi (Hari)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Calendar className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="number"
              id="days"
              min="1"
              max="14"
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              placeholder="e.g., 5"
              required
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 hover:bg-white focus:bg-white"
            />
          </div>
        </div>

        {/* Interests Input */}
        <div className="space-y-2">
          <label htmlFor="interests" className="block text-sm font-medium text-gray-700">
            Minat Khusus
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 pt-3 pointer-events-none">
              <Heart className="h-5 w-5 text-gray-400" />
            </div>
            <textarea
              id="interests"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              placeholder="e.g., Kuliner, Sejarah, Alam, Anime"
              required
              rows={3}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition-colors bg-gray-50 hover:bg-white focus:bg-white resize-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full flex justify-center py-4 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform hover:scale-[1.02] ${
            isLoading ? 'opacity-70 cursor-not-allowed' : ''
          }`}
        >
          {isLoading ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sedang Membuat Rencana...
            </span>
          ) : (
            'Buat Itinerary Sekarang'
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;