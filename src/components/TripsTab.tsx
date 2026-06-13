import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  Plane, 
  Hotel, 
  Train, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  Plus, 
  X,
  PlusCircle,
  Briefcase
} from 'lucide-react';
import { Trip, FlightInfo, HotelInfo, TrainInfo } from '../types';

interface TripsTabProps {
  trips: Trip[];
  onAddTrip: (trip: Trip) => void;
  onDeleteTrip: (id: string) => void;
  onSelectTrip?: (trip: Trip) => void;
  onUpdateTripStatus: (id: string, newStatus: 'active' | 'upcoming' | 'past') => void;
  onPlayReplay: (trip: Trip) => void;
}

export default function TripsTab({ 
  trips, 
  onAddTrip, 
  onDeleteTrip,
  onUpdateTripStatus,
  onPlayReplay
}: TripsTabProps) {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDestination, setNewDestination] = useState('');
  const [newStartDate, setNewStartDate] = useState('');
  const [newEndDate, setNewEndDate] = useState('');
  const [newChaosFactor, setNewChaosFactor] = useState<'Low' | 'Moderate' | 'High'>('Moderate');
  const [newStatus, setNewStatus] = useState<'active' | 'upcoming' | 'past'>('upcoming');

  // Flight Fields
  const [flightNo, setFlightNo] = useState('');
  const [airline, setAirline] = useState('');
  const [departure, setDeparture] = useState('');
  const [arrival, setArrival] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [flightStatus, setFlightStatus] = useState<'On Time' | 'Delayed' | 'Cancelled' | 'Boarding'>('On Time');

  // Hotel Fields
  const [hotelName, setHotelName] = useState('');
  const [hotelAddress, setHotelAddress] = useState('');
  const [reservationNo, setReservationNo] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');

  const [activeTab, setActiveFilter] = useState<'all' | 'active' | 'upcoming' | 'past'>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDestination || !newStartDate || !newEndDate) {
      alert("Please fill in all core fields (Title, Destination, Dates)");
      return;
    }

    const flights: FlightInfo[] = [];
    if (flightNo && airline) {
      flights.push({
        flightNo,
        airline,
        departure: departure || 'Depart Airport',
        arrival: arrival || 'Arrive Airport',
        dateTime: dateTime || newStartDate + ' 12:00 PM',
        status: flightStatus
      });
    }

    const hotels: HotelInfo[] = [];
    if (hotelName) {
      hotels.push({
        name: hotelName,
        address: hotelAddress || 'Address details',
        reservationNo: reservationNo || 'WW-RSV-MOCK',
        checkIn: checkIn || newStartDate,
        checkOut: checkOut || newEndDate
      });
    }

    const newTrip: Trip = {
      id: 'trip-' + Date.now(),
      title: newTitle,
      destination: newDestination,
      startDate: newStartDate,
      endDate: newEndDate,
      status: newStatus,
      chaosFactor: newChaosFactor,
      flights,
      hotels,
      trains: []
    };

    onAddTrip(newTrip);
    resetForm();
    setIsAddOpen(false);
  };

  const resetForm = () => {
    setNewTitle('');
    setNewDestination('');
    setNewStartDate('');
    setNewEndDate('');
    setNewChaosFactor('Moderate');
    setNewStatus('upcoming');
    setFlightNo('');
    setAirline('');
    setDeparture('');
    setArrival('');
    setDateTime('');
    setFlightStatus('On Time');
    setHotelName('');
    setHotelAddress('');
    setReservationNo('');
    setCheckIn('');
    setCheckOut('');
  };

  const filteredTrips = trips.filter(trip => {
    if (activeTab === 'all') return true;
    return trip.status === activeTab;
  });

  return (
    <div className="space-y-8 text-left" id="trips_panel">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Your Strategic Itineraries</h1>
          <p className="text-gray-400 text-sm mt-1">
            Store and manage active tracking targets. WanderWise monitors each parameter.
          </p>
        </div>

        <button 
          onClick={() => setIsAddOpen(true)}
          className="px-5 py-3 rounded-xl bg-[#14B8A6] text-[#1A1A2E] font-bold text-sm tracking-wide hover:bg-[#14B8A6]/90 hover:scale-[1.02] active:scale-[0.98] transition shadow-lg shadow-[#14B8A6]/20 flex items-center space-x-2"
          id="btn_add_trip_portal"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
          <span>Plan Tactical Route</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 bg-[#1A1A2E]/80 border border-white/5 p-1 rounded-xl w-fit">
        {(['all', 'active', 'upcoming', 'past'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
              activeTab === tab 
                ? 'bg-[#14B8A6] text-[#1A1A2E]' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Trips Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTrips.map((trip) => (
          <motion.div
            key={trip.id}
            layout
            className="bg-[#1A1A2E]/60 border border-white/10 rounded-3xl p-6 relative overflow-hidden backdrop-blur-md hover:border-slate-500/30 transition-all flex flex-col justify-between"
          >
            {/* Design accents */}
            <div className={`absolute top-0 left-0 w-2 h-full ${
              trip.status === 'active' ? 'bg-[#14B8A6]' : trip.status === 'upcoming' ? 'bg-amber-500' : 'bg-gray-600'
            }`}></div>

            <div className="space-y-5">
              <div className="flex items-start justify-between">
                <div className="space-y-1 pl-2">
                  <span className={`inline-block text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 rounded ${
                    trip.status === 'active' 
                      ? 'bg-[#14B8A6]/10 text-[#14B8A6] border border-[#14B8A6]/20' 
                      : trip.status === 'upcoming' 
                        ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' 
                        : 'bg-gray-600/10 text-gray-400 border border-gray-600/20'
                  }`}>
                    {trip.status}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-1.5">{trip.title}</h3>
                  <div className="flex items-center space-x-1.5 text-xs text-gray-400">
                    <MapPin className="w-3.5 h-3.5 text-[#14B8A6]" />
                    <span>{trip.destination}</span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest">Chaos risk</div>
                  <span className={`inline-flex items-center space-x-1 text-xs font-bold mt-1 ${
                    trip.chaosFactor === 'High' ? 'text-[#FF8E72]' : trip.chaosFactor === 'Moderate' ? 'text-amber-500' : 'text-[#14B8A6]'
                  }`}>
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>{trip.chaosFactor}</span>
                  </span>
                </div>
              </div>

              {/* Inclusions overview */}
              <div className="space-y-3 pt-3 border-t border-white/5 pl-2">
                <div className="flex items-center space-x-2 text-xs text-gray-400">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span>{trip.startDate} to {trip.endDate}</span>
                </div>

                {trip.flights.length > 0 && (
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-1.5 rounded-lg bg-[#14B8A6]/10 text-[#14B8A6]">
                        <Plane className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-200">
                          {trip.flights[0].airline} • {trip.flights[0].flightNo}
                        </div>
                        <div className="text-[10px] text-gray-400 truncate max-w-[200px]">
                          {trip.flights[0].departure}
                        </div>
                      </div>
                    </div>
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                      trip.flights[0].status === 'Delayed' ? 'text-[#FF8E72] bg-[#FF8E72]/10' : 'text-green-400 bg-green-500/10'
                    }`}>
                      {trip.flights[0].status}
                    </span>
                  </div>
                )}

                {trip.hotels.length > 0 && (
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center space-x-3">
                    <div className="p-1.5 rounded-lg bg-sky-500/10 text-sky-400">
                      <Hotel className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <div className="text-xs font-bold text-gray-200 truncate">{trip.hotels[0].name}</div>
                      <div className="text-[10px] text-gray-400 truncate">{trip.hotels[0].address}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-6">
              <div className="flex flex-wrap gap-2">
                {trip.status === 'past' && (
                  <button
                    onClick={() => onPlayReplay(trip)}
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-rose-400 text-white font-bold text-xs tracking-wide hover:brightness-110 active:scale-[0.98] transition shadow-md shadow-pink-500/10 flex items-center space-x-1.5"
                    title="Play Spotify-style Replay"
                  >
                    <span>✨ Play Trip Wrapped</span>
                  </button>
                )}

                {trip.status === 'active' && (
                  <button
                    onClick={() => {
                      onUpdateTripStatus(trip.id, 'past');
                      setTimeout(() => {
                        onPlayReplay(trip);
                      }, 120);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#14B8A6] text-[#1A1A2E] font-extrabold text-xs tracking-wide hover:brightness-110 active:scale-[0.98] transition flex items-center space-x-1.5"
                    title="Finish trip and review story wrapped!"
                  >
                    <span>🏁 Complete Trip & Wrapped</span>
                  </button>
                )}

                {trip.status === 'upcoming' && (
                  <button
                    onClick={() => onUpdateTripStatus(trip.id, 'active')}
                    className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white font-bold text-xs hover:bg-white/10 transition"
                    title="Start active tracking"
                  >
                    <span>🚀 Launch Expedition</span>
                  </button>
                )}
              </div>

              <button
                onClick={() => onDeleteTrip(trip.id)}
                className="p-1 px-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-white/5 transition"
                title="Delete Trip from records"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}

        {filteredTrips.length === 0 && (
          <div className="col-span-full py-16 text-center bg-[#1A1A2E]/30 rounded-3xl border border-dashed border-white/10 text-gray-500">
            <Briefcase className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="font-semibold text-gray-400">No matching itineraries found.</p>
            <p className="text-xs text-gray-500 mt-1">Launch 'Plan Tactical Route' to deploy a new monitoring target.</p>
          </div>
        )}
      </div>

      {/* Slide Out Add Modal / Form Dialog */}
      <AnimatePresence>
        {isAddOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            ></motion.div>

            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-[#131326] border border-white/10 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 text-left z-10 max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setIsAddOpen(false)}
                className="absolute top-5 right-5 p-1 px-2 hover:bg-white/5 text-gray-400 hover:text-white rounded-lg transition"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-[#14B8A6] bg-clip-text text-transparent mb-1">
                Configure New Tactical Itinerary
              </h2>
              <p className="text-xs text-gray-400 mb-6">Create real parameters for WanderWise to monitor during travel.</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Core Trip Details */}
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-4">
                  <h3 className="text-xs font-bold text-[#14B8A6] uppercase tracking-wider">1. Master Itinerary</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-400 mb-1 font-semibold">Itinerary Title *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Kyoto Autumn Gathering"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        className="w-full bg-[#1A1A2E] text-sm text-white rounded-xl border border-white/10 px-3.5 py-2.5 focus:outline-none focus:border-[#14B8A6] transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-400 mb-1 font-semibold">Destination City & Country *</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Kyoto, Japan"
                        value={newDestination}
                        onChange={(e) => setNewDestination(e.target.value)}
                        className="w-full bg-[#1A1A2E] text-sm text-white rounded-xl border border-white/10 px-3.5 py-2.5 focus:outline-none focus:border-[#14B8A6] transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="col-span-1">
                      <label className="block text-xs text-gray-400 mb-1 font-semibold">Start Date *</label>
                      <input 
                        type="date" 
                        required
                        value={newStartDate}
                        onChange={(e) => setNewStartDate(e.target.value)}
                        className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3 py-2.5 focus:outline-none focus:border-[#14B8A6] transition"
                      />
                    </div>
                    <div className="col-span-1">
                      <label className="block text-xs text-gray-400 mb-1 font-semibold">End Date *</label>
                      <input 
                        type="date" 
                        required
                        value={newEndDate}
                        onChange={(e) => setNewEndDate(e.target.value)}
                        className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3 py-2.5 focus:outline-none focus:border-[#14B8A6] transition"
                      />
                    </div>
                    <div className="col-span-1">
                      <label className="block text-xs text-gray-400 mb-1 font-semibold">Track Phase</label>
                      <select 
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value as any)}
                        className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3 py-2.5 focus:outline-none focus:border-[#14B8A6] transition"
                      >
                        <option value="upcoming">Upcoming</option>
                        <option value="active">Active Now</option>
                        <option value="past">Past / History</option>
                      </select>
                    </div>
                    <div className="col-span-1">
                      <label className="block text-xs text-gray-400 mb-1 font-semibold">Chaos Factor</label>
                      <select 
                        value={newChaosFactor}
                        onChange={(e) => setNewChaosFactor(e.target.value as any)}
                        className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3 py-2.5 focus:outline-none focus:border-[#14B8A6] transition"
                      >
                        <option value="Low">Low</option>
                        <option value="Moderate">Moderate</option>
                        <option value="High">High</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Optional Flight Segment */}
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider">2. Primary Flight (Optional)</h3>
                    <span className="text-[10px] text-gray-500">Enable delay auto-detector</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] text-gray-400 mb-1">Airline Carrier</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Japan Airlines"
                        value={airline}
                        onChange={(e) => setAirline(e.target.value)}
                        className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3 py-2 focus:outline-none focus:border-[#14B8A6]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-400 mb-1">Flight Number</label>
                      <input 
                        type="text" 
                        placeholder="e.g. JL-001"
                        value={flightNo}
                        onChange={(e) => setFlightNo(e.target.value)}
                        className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3 py-2 focus:outline-none focus:border-[#14B8A6]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-400 mb-1">Trigger Status</label>
                      <select 
                        value={flightStatus}
                        onChange={(e) => setFlightStatus(e.target.value as any)}
                        className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3 py-2 focus:outline-none focus:border-[#14B8A6]"
                      >
                        <option value="On Time">On Time</option>
                        <option value="Delayed">Delayed (Simulate crisis)</option>
                        <option value="Cancelled">Cancelled (Simulate disaster)</option>
                        <option value="Boarding">Boarding</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="col-span-1">
                      <label className="block text-[11px] text-gray-400 mb-1">Departure Station</label>
                      <input 
                        type="text" 
                        placeholder="e.g. SFO (San Francisco)"
                        value={departure}
                        onChange={(e) => setDeparture(e.target.value)}
                        className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3 py-2 focus:outline-none focus:border-[#14B8A6]"
                      />
                    </div>
                    <div className="col-span-1">
                      <label className="block text-[11px] text-gray-400 mb-1">Arrival Station</label>
                      <input 
                        type="text" 
                        placeholder="e.g. HND (Haneda Tokyo)"
                        value={arrival}
                        onChange={(e) => setArrival(e.target.value)}
                        className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3 py-2 focus:outline-none focus:border-[#14B8A6]"
                      />
                    </div>
                    <div className="col-span-1">
                      <label className="block text-[11px] text-gray-400 mb-1">Date & Time</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 2026-07-15 12:45 PM"
                        value={dateTime}
                        onChange={(e) => setDateTime(e.target.value)}
                        className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3 py-2 focus:outline-none focus:border-[#14B8A6]"
                      />
                    </div>
                  </div>
                </div>

                {/* Optional Lodging Segment */}
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-4">
                  <h3 className="text-xs font-bold text-sky-400 uppercase tracking-wider">3. Primary Lodging Reservation (Optional)</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] text-gray-400 mb-1">Hotel or Villa Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Shibuya Tokyu Hotel"
                        value={hotelName}
                        onChange={(e) => setHotelName(e.target.value)}
                        className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3 py-2 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-gray-400 mb-1">Reservation Code / Booking Reference</label>
                      <input 
                        type="text" 
                        placeholder="e.g. JAL-RSV-490"
                        value={reservationNo}
                        onChange={(e) => setReservationNo(e.target.value)}
                        className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3 py-2 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">Street Address</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 26-1 Sakuragaokacho, Shibuya, Tokyo"
                      value={hotelAddress}
                      onChange={(e) => setHotelAddress(e.target.value)}
                      className="w-full bg-[#1A1A2E] text-xs text-white rounded-xl border border-white/10 px-3 py-2 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Form Buttons */}
                <div className="flex items-center justify-end space-x-3 pt-4 border-t border-white/5">
                  <button 
                    type="button" 
                    onClick={() => setIsAddOpen(false)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase text-gray-400 hover:text-white"
                  >
                    Discard Changes
                  </button>
                  <button 
                    type="submit" 
                    className="px-6 py-2.5 rounded-xl bg-[#14B8A6] text-[#1A1A2E] text-xs font-bold uppercase tracking-wider hover:bg-[#14B8A6]/90 shadow-lg shadow-[#14B8A6]/20"
                  >
                    Deploy WatchItinerary
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
