// Mock Bookings Data
const mockBookings = [
  {
    pnr: '8451627390',
    trainNumber: '12301',
    trainName: 'Rajdhani Express',
    from: 'NDLS',
    fromName: 'New Delhi',
    to: 'HWH',
    toName: 'Howrah Junction',
    date: '2026-07-25',
    class: '3A',
    status: 'Confirmed',
    fare: 5250,
    passengers: [
      { name: 'Rahul Sharma', age: 28, gender: 'Male', berth: 'Lower', status: 'CNF/B1/22' },
      { name: 'Priya Sharma', age: 26, gender: 'Female', berth: 'Lower', status: 'CNF/B1/23' },
      { name: 'Arjun Sharma', age: 5, gender: 'Male', berth: '--', status: 'CNF/B1/22' },
    ],
    bookedOn: '2026-07-15',
  },
  {
    pnr: '2736481950',
    trainNumber: '12951',
    trainName: 'Mumbai Rajdhani',
    from: 'BCT',
    fromName: 'Mumbai Central',
    to: 'NDLS',
    toName: 'New Delhi',
    date: '2026-08-02',
    class: '2A',
    status: 'Waiting',
    fare: 2780,
    passengers: [
      { name: 'Amit Kumar', age: 35, gender: 'Male', berth: 'Side Upper', status: 'WL/12' },
    ],
    bookedOn: '2026-07-10',
  },
  {
    pnr: '6194825370',
    trainNumber: '12002',
    trainName: 'Bhopal Shatabdi',
    from: 'NDLS',
    fromName: 'New Delhi',
    to: 'BPL',
    toName: 'Bhopal Junction',
    date: '2026-07-20',
    class: 'CC',
    status: 'Confirmed',
    fare: 1180,
    passengers: [
      { name: 'Neha Gupta', age: 30, gender: 'Female', berth: 'Window', status: 'CNF/C2/45' },
    ],
    bookedOn: '2026-07-12',
  },
];

export default mockBookings;
