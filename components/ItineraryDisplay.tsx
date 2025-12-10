import React, { useState, useEffect } from 'react';
import { TravelItinerary, DayPlan, Activity } from '../types';
import { Clock, DollarSign, ExternalLink, MapPin, RefreshCw, Calculator, Wallet, TrendingUp, Globe } from 'lucide-react';

interface ItineraryDisplayProps {
  data: TravelItinerary;
  onReset: () => void;
}

interface ActivityItemProps {
  activity: Activity;
  currency: string;
  onCostChange: (val: number) => void;
}

const ActivityItem: React.FC<ActivityItemProps> = ({ activity, currency, onCostChange }) => {
  const handleCheckPrice = () => {
    const query = encodeURIComponent(`${activity.placeName} ticket price entry fee`);
    window.open(`https://www.google.com/search?q=${query}`, '_blank');
  };

  return (
    <div className="relative pl-8 sm:pl-32 py-6 group">
      {/* Timeline Line */}
      <div className="flex flex-col sm:flex-row items-start mb-1 group-last:mb-0">
        
        {/* Time Slot */}
        <div className="text-xs sm:text-sm font-mono font-semibold text-indigo-600 mb-1 sm:mb-0 sm:absolute sm:left-0 sm:w-24 sm:text-right">
          {activity.timeSlot}
        </div>

        {/* Timeline Dot & Line */}
        <div className="absolute left-2 sm:left-24 top-7 w-4 h-4 rounded-full bg-indigo-500 border-2 border-white shadow z-10"></div>
        <div className="absolute left-4 sm:left-26 top-11 h-full w-0.5 bg-indigo-100 group-last:hidden"></div>

        {/* Content Card */}
        <div className="flex-1 bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow w-full">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-lg font-bold text-gray-900">{activity.placeName}</h4>
                <a 
                  href={`https://www.google.com/search?q=${encodeURIComponent(activity.placeName + ' location reviews')}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-indigo-400 hover:text-indigo-600 transition-colors"
                  title="Verifikasi Informasi Real-time"
                >
                  <Globe className="w-4 h-4" />
                </a>
              </div>
              <p className="text-gray-600 text-sm mt-1">{activity.description}</p>
            </div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 self-start shrink-0">
               Est: {activity.estimatedCost}
            </span>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mt-3 mb-4">
            <div className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              <span>{activity.openingHours}</span>
            </div>
            <button
                onClick={handleCheckPrice}
                className="inline-flex items-center text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
            >
                <ExternalLink className="w-3 h-3 mr-1" />
                Cek Harga
            </button>
          </div>

          {/* User Cost Input Section */}
          <div className="mt-3 pt-3 border-t border-gray-100 bg-gray-50 -mx-4 -mb-4 px-4 py-3 rounded-b-xl flex items-center justify-between">
            <label className="text-xs font-medium text-gray-600 flex items-center">
              <Wallet className="w-3 h-3 mr-1.5" />
              Biaya Aktual/Rencana:
            </label>
            <div className="flex items-center">
              <span className="text-gray-500 text-sm mr-2 font-medium">{currency}</span>
              <input 
                type="number" 
                min="0"
                placeholder="0"
                value={activity.userCost || ''}
                onChange={(e) => onCostChange(parseFloat(e.target.value))}
                className="w-24 text-right px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DayCard: React.FC<{ day: DayPlan; currency: string; onUpdateActivityCost: (actIdx: number, val: number) => void }> = ({ day, currency, onUpdateActivityCost }) => {
  return (
    <div className="mb-10 last:mb-0">
      <div className="flex items-center mb-6">
        <div className="bg-indigo-600 text-white font-bold rounded-lg px-4 py-2 text-sm shadow-lg z-10">
          HARI {day.dayNumber}
        </div>
        <div className="h-px bg-gray-300 flex-grow ml-4"></div>
        <div className="ml-4 text-gray-500 font-medium text-sm uppercase tracking-wide">
          {day.theme}
        </div>
      </div>
      
      <div className="space-y-0">
        {day.activities.map((activity, index) => (
          <ActivityItem 
            key={index} 
            activity={activity} 
            currency={currency}
            onCostChange={(val) => onUpdateActivityCost(index, val)}
          />
        ))}
      </div>
    </div>
  );
};

const ItineraryDisplay: React.FC<ItineraryDisplayProps> = ({ data, onReset }) => {
  // Local state to handle user inputs for costs
  const [itinerary, setItinerary] = useState<TravelItinerary>(data);
  const [targetBudget, setTargetBudget] = useState<number | ''>('');

  // Reset local state if data prop changes (new generation)
  useEffect(() => {
    setItinerary(data);
    setTargetBudget('');
  }, [data]);

  const handleCostUpdate = (dayIndex: number, activityIndex: number, newCost: number) => {
    const newItinerary = { ...itinerary };
    const newDays = [...newItinerary.dailyItineraries];
    const newDay = { ...newDays[dayIndex] };
    const newActivities = [...newDay.activities];
    const newActivity = { ...newActivities[activityIndex], userCost: isNaN(newCost) ? 0 : newCost };
    
    newActivities[activityIndex] = newActivity;
    newDay.activities = newActivities;
    newDays[dayIndex] = newDay;
    newItinerary.dailyItineraries = newDays;
    
    setItinerary(newItinerary);
  };

  // Calculations
  const totalUserCost = itinerary.dailyItineraries.reduce((total, day) => {
    return total + day.activities.reduce((dayTotal, act) => dayTotal + (act.userCost || 0), 0);
  }, 0);

  const dailyAverage = totalUserCost / itinerary.totalDays;
  const remainingBudget = (typeof targetBudget === 'number') ? targetBudget - totalUserCost : 0;
  
  // Suggested daily remaining (if target is set)
  // Interpretation: "Rekomendasi sisa Budget Harian Rata-rata" -> Average Daily Budget based on Remaining funds.
  // Formula: Remaining / Total Days
  const recommendedDailyRemaining = (typeof targetBudget === 'number' && targetBudget > 0) 
    ? (targetBudget - totalUserCost) / itinerary.totalDays 
    : 0;

  return (
    <div className="w-full max-w-4xl mx-auto animate-fadeIn pb-20">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-indigo-700 to-purple-800 rounded-3xl p-8 mb-10 text-white overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-32 h-32 bg-yellow-400 opacity-10 rounded-full blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{itinerary.tripTitle}</h1>
              <div className="flex items-center text-indigo-100 space-x-4">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {itinerary.destination}
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {itinerary.totalDays} Hari
                </div>
              </div>
            </div>
            <button 
              onClick={onReset}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Buat Baru
            </button>
          </div>
        </div>
      </div>

      {/* Days List */}
      <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 mb-8">
        {itinerary.dailyItineraries.map((day, dayIndex) => (
          <DayCard 
            key={day.dayNumber} 
            day={day} 
            currency={itinerary.currency}
            onUpdateActivityCost={(actIdx, val) => handleCostUpdate(dayIndex, actIdx, val)}
          />
        ))}
      </div>
      
      {/* Budget Summary Section */}
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl shadow-lg border border-emerald-100 p-6 md:p-8">
        <div className="flex items-center mb-6">
            <div className="p-3 bg-emerald-100 rounded-full mr-4">
                <Calculator className="w-6 h-6 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Budget Summary</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Total Planned */}
            <div className="bg-white p-5 rounded-xl border border-emerald-100 shadow-sm">
                <p className="text-sm text-gray-500 font-medium mb-1">Total Estimasi Pengeluaran</p>
                <div className="text-2xl font-bold text-emerald-700">
                    {itinerary.currency} {totalUserCost.toLocaleString()}
                </div>
                <p className="text-xs text-gray-400 mt-1">Berdasarkan input Anda</p>
            </div>

            {/* Target Budget Input */}
            <div className="bg-white p-5 rounded-xl border border-emerald-100 shadow-sm relative">
                 <p className="text-sm text-gray-500 font-medium mb-1">Target Budget Total</p>
                 <div className="flex items-center mt-1">
                    <span className="text-gray-400 font-medium mr-2">{itinerary.currency}</span>
                    <input 
                        type="number" 
                        placeholder="0"
                        className="w-full text-xl font-bold text-gray-800 border-b-2 border-emerald-100 focus:border-emerald-500 outline-none transition-colors"
                        value={targetBudget}
                        onChange={(e) => setTargetBudget(parseFloat(e.target.value))}
                    />
                 </div>
                 <p className="text-xs text-gray-400 mt-1">Masukkan limit budget</p>
            </div>

            {/* Recommendations / Stats */}
            <div className="bg-emerald-600 p-5 rounded-xl text-white shadow-md">
                {targetBudget ? (
                     <>
                        <p className="text-emerald-100 text-sm font-medium mb-1">Sisa Budget (Rekomendasi)</p>
                        <div className="text-2xl font-bold mb-2">
                             {itinerary.currency} {remainingBudget.toLocaleString()}
                        </div>
                        <div className="flex items-center text-xs text-emerald-100 bg-emerald-700/50 rounded-lg p-2">
                            <TrendingUp className="w-3 h-3 mr-2" />
                            <span>~ {itinerary.currency} {recommendedDailyRemaining.toFixed(0)} / hari (avg)</span>
                        </div>
                     </>
                ) : (
                    <>
                         <p className="text-emerald-100 text-sm font-medium mb-1">Rata-rata Biaya / Hari</p>
                         <div className="text-2xl font-bold">
                             {itinerary.currency} {dailyAverage.toFixed(0)}
                        </div>
                         <p className="text-xs text-emerald-200 mt-2">
                            Isi Target Budget untuk melihat sisa.
                         </p>
                    </>
                )}
            </div>
        </div>
      </div>

      <div className="text-center mt-8 text-gray-500 text-sm">
        <p>Aplikasi ini menggunakan AI. Pastikan untuk memverifikasi jam buka dan harga sebelum berangkat.</p>
      </div>
    </div>
  );
};

export default ItineraryDisplay;