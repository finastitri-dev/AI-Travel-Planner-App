export interface Activity {
  placeName: string;
  description: string;
  timeSlot: string; // e.g., "09:00 - 11:00"
  openingHours: string; // e.g., "08:00 AM - 05:00 PM"
  estimatedCost: string; // e.g., "¥500" or "Free"
  userCost?: number; // User entered cost
}

export interface DayPlan {
  dayNumber: number;
  theme: string; // e.g., "Historical Temples"
  activities: Activity[];
}

export interface TravelItinerary {
  tripTitle: string;
  destination: string;
  totalDays: number;
  currency: string;
  dailyItineraries: DayPlan[];
}

export interface UserInput {
  destination: string;
  days: number;
  interests: string;
}