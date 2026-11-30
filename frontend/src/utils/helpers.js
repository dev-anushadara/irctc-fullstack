// Utility helper functions

export const formatDate = (dateString) => {
  const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-IN', options);
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount);
};

export const getClassFullName = (code) => {
  const classNames = {
    '1A': 'First AC',
    '2A': 'Second AC',
    '3A': 'Third AC',
    'SL': 'Sleeper',
    'CC': 'AC Chair Car',
    'EC': 'Executive Chair Car',
    '2S': 'Second Sitting',
    'GN': 'General',
  };
  return classNames[code] || code;
};

export const getTrainTypeColor = (type) => {
  const colors = {
    'Rajdhani': '#08246c',
    'Shatabdi': '#2f54eb',
    'Duronto': '#8e44ad',
    'Superfast': '#27ae60',
    'Express': '#fb7e15',
    'Mail': '#e67e22',
  };
  return colors[type] || '#7f8c8d';
};

export const getStatusColor = (status) => {
  const colors = {
    'Confirmed': '#27ae60',
    'Waiting': '#fb7e15',
    'RAC': '#e67e22',
    'Cancelled': '#e74c3c',
  };
  return colors[status] || '#7f8c8d';
};

export const getTodayDate = () => {
  return new Date().toISOString().split('T')[0];
};

export const getMinDate = () => {
  return getTodayDate();
};

export const getMaxDate = () => {
  const date = new Date();
  date.setDate(date.getDate() + 120);
  return date.toISOString().split('T')[0];
};

export const getDayOfWeek = (dateString) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[new Date(dateString).getDay()];
};

export const calculateDuration = (departure, arrival) => {
  const [depH, depM] = departure.split(':').map(Number);
  const [arrH, arrM] = arrival.split(':').map(Number);
  let totalMinutes = (arrH * 60 + arrM) - (depH * 60 + depM);
  if (totalMinutes < 0) totalMinutes += 24 * 60;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes.toString().padStart(2, '0')}m`;
};
