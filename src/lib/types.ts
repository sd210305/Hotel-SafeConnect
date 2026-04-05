export type HotelStatus = 'operational' | 'warning' | 'emergency';

export interface Hotel {
  id: string;
  name: string;
  status: HotelStatus;
  availableRooms: number;
  totalRooms: number;
  staffOnDuty: number;
  resources: {
    medicalKits: number;
    fireExtinguishers: number;
    emergencyBlankets: number;
    waterSupply: number; // liters
  };
  distance: string; // from current hotel
  lastPing: string;
  capacity: number;
  lat: number;
  lng: number;
}

export interface EmergencyAlert {
  id: string;
  hotelId: string;
  hotelName: string;
  type: 'fire' | 'earthquake' | 'flood' | 'security' | 'medical' | 'evacuation';
  severity: 'low' | 'medium' | 'high' | 'critical';
  peopleAffected: number;
  message: string;
  timestamp: string;
  acknowledged: boolean;
}

export interface ResponseAction {
  id: string;
  alertId: string;
  respondingHotel: string;
  action: 'accept_evacuees' | 'send_staff' | 'provide_shelter' | 'send_supplies';
  details: string;
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed';
}
