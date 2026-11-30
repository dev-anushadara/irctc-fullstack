import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import api from '../api/axios';
import fallbackTrains from '../data/trains';
import fallbackStations from '../data/stations';

const BookingContext = createContext(null);

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

const normalizeBooking = (b) => ({
  pnr: b.pnr_number,
  trainNumber: b.train?.train_number || b.train?.number || '',
  trainName: b.train?.train_name || b.train?.name || '',
  from: b.from_station?.code || '',
  fromName: b.from_station?.name || '',
  to: b.to_station?.code || '',
  toName: b.to_station?.name || '',
  date: b.journey_date,
  class: b.class_code || '',
  status: b.status_display || b.status || 'Confirmed',
  fare: Number(b.total_fare || 0),
  passengers: (b.passengers || []).map((p) => ({
    name: p.name,
    age: p.age,
    gender: p.gender,
    berth: p.berth_preference,
    status: p.passenger_status || 'CNF',
  })),
  bookedOn: b.booked_at ? b.booked_at.split('T')[0] : '',
});

export const BookingProvider = ({ children }) => {
  const [searchParams, setSearchParams] = useState({
    from: null,
    to: null,
    date: '',
    classType: 'ALL',
    quota: 'GENERAL',
  });
  const [stationsList, setStationsList] = useState(fallbackStations);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [selectedClass, setSelectedClass] = useState('');
  const [passengers, setPassengers] = useState([]);
  const [currentBooking, setCurrentBooking] = useState(null);

  useEffect(() => {
    api.get('/trains/stations/')
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setStationsList(res.data);
        }
      })
      .catch(() => {
        // Keep fallback stations if backend is offline
      });
  }, []);

  const searchTrains = useCallback(async (params) => {
    setSearchParams(params);
    try {
      const res = await api.get('/trains/search/', {
        params: {
          from: params.from?.code,
          to: params.to?.code,
          date: params.date,
          class: params.classType || 'ALL',
        },
      });
      const results = res.data?.trains || [];
      setSearchResults(results);
      return results;
    } catch {
      // Fallback to local data if API fails
      const results = fallbackTrains.filter((train) => {
        const fromMatch = train.from === params.from?.code;
        const toMatch = train.to === params.to?.code;
        const classMatch =
          params.classType === 'ALL' || Object.keys(train.classes).includes(params.classType);
        return fromMatch && toMatch && classMatch;
      });
      setSearchResults(results);
      return results;
    }
  }, []);

  const getStationName = useCallback(
    (code) => {
      const station = stationsList.find((s) => s.code === code);
      return station ? station.name : code;
    },
    [stationsList]
  );

  const createBooking = useCallback(async (bookingData) => {
    const res = await api.post('/bookings/create/', {
      train_number: bookingData.train.number || bookingData.train.train_number,
      from_station: bookingData.fromCode || bookingData.train.from,
      to_station: bookingData.toCode || bookingData.train.to,
      class_code: bookingData.classType,
      journey_date: bookingData.date,
      quota: bookingData.quota || 'GN',
      total_fare: bookingData.totalFare,
      passengers: bookingData.passengers.map((p) => ({
        name: p.name,
        age: parseInt(p.age, 10),
        gender: p.gender,
        berth_preference: p.berth || 'ANY',
      })),
    });
    const normalized = normalizeBooking(res.data);
    setCurrentBooking(normalized);
    return normalized;
  }, []);

  const getBookings = useCallback(async () => {
    const res = await api.get('/bookings/');
    return (res.data || []).map(normalizeBooking);
  }, []);

  const cancelBooking = useCallback(async (pnr) => {
    await api.post(`/bookings/${pnr}/cancel/`);
    const res = await api.get('/bookings/');
    return (res.data || []).map(normalizeBooking);
  }, []);

  const getPnrStatus = useCallback(async (pnr) => {
    try {
      const res = await api.get('/bookings/pnr-status/', { params: { pnr } });
      return normalizeBooking(res.data);
    } catch {
      return null;
    }
  }, []);

  return (
    <BookingContext.Provider
      value={{
        stationsList,
        searchParams,
        setSearchParams,
        searchResults,
        searchTrains,
        selectedTrain,
        setSelectedTrain,
        selectedClass,
        setSelectedClass,
        passengers,
        setPassengers,
        currentBooking,
        setCurrentBooking,
        createBooking,
        getBookings,
        cancelBooking,
        getPnrStatus,
        getStationName,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export default BookingContext;
