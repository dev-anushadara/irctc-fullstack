import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Paper, Grid, Button, TextField,
  Stepper, Step, StepLabel, MenuItem, Select, FormControl, InputLabel,
  IconButton, Divider, Card, CardContent, Chip, Alert,
} from '@mui/material';
import { Add, Remove, Person, Train, Payment, CheckCircle } from '@mui/icons-material';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, getClassFullName } from '../utils/helpers';

const steps = ['Passenger Details', 'Review Booking', 'Payment'];

const Booking = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { selectedTrain, selectedClass, searchParams, createBooking } = useBooking();
  const [activeStep, setActiveStep] = useState(0);
  const [passengers, setPassengers] = useState([
    { name: user?.name || '', age: '', gender: 'Male', berth: 'No Preference' },
  ]);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [loading, setLoading] = useState(false);

  if (!selectedTrain) {
    navigate('/');
    return null;
  }

  const farePerPerson = selectedTrain.classes[selectedClass]?.fare || 0;
  const totalFare = farePerPerson * passengers.length;

  const addPassenger = () => {
    if (passengers.length < 6) {
      setPassengers([...passengers, { name: '', age: '', gender: 'Male', berth: 'No Preference' }]);
    }
  };

  const removePassenger = (index) => {
    if (passengers.length > 1) {
      setPassengers(passengers.filter((_, i) => i !== index));
    }
  };

  const updatePassenger = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const validatePassengers = () => {
    return passengers.every(p => p.name && p.age && parseInt(p.age) > 0 && parseInt(p.age) < 130);
  };

  const handleNext = () => {
    if (activeStep === 0 && !validatePassengers()) return;
    if (activeStep === steps.length - 1) {
      handleBooking();
    } else {
      setActiveStep(prev => prev + 1);
    }
  };

  const handleBooking = async () => {
    setLoading(true);
    try {
      await createBooking({
        train: selectedTrain,
        fromCode: searchParams.from?.code || selectedTrain.from,
        toCode: searchParams.to?.code || selectedTrain.to,
        classType: selectedClass,
        date: searchParams.date,
        passengers,
        totalFare,
      });
      navigate('/booking-confirmation');
    } catch (err) {
      alert(err.response?.data?.error || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ background: '#f5f6fa', minHeight: 'calc(100vh - 70px)', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Paper sx={{ p: 2.5, mb: 3, display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Train sx={{ color: '#08246c' }} />
          <Box>
            <Typography variant="h6" fontWeight={700}>{selectedTrain.name} ({selectedTrain.number})</Typography>
            <Typography variant="body2" color="text.secondary">
              {searchParams.from?.name} → {searchParams.to?.name} | {searchParams.date} | {getClassFullName(selectedClass)}
            </Typography>
          </Box>
        </Paper>

        {/* Stepper */}
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map(label => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 8 }}>
            {/* Step 1: Passenger Details */}
            {activeStep === 0 && (
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={700} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Person color="primary" /> Passenger Details
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Add up to 6 passengers. All fields are mandatory.
                </Typography>

                {passengers.map((passenger, idx) => (
                  <Card key={idx} variant="outlined" sx={{ mb: 2, p: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="subtitle2" fontWeight={700}>Passenger {idx + 1}</Typography>
                      {passengers.length > 1 && (
                        <IconButton size="small" onClick={() => removePassenger(idx)} color="error">
                          <Remove />
                        </IconButton>
                      )}
                    </Box>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField label="Full Name" fullWidth value={passenger.name} size="small"
                          onChange={(e) => updatePassenger(idx, 'name', e.target.value)} />
                      </Grid>
                      <Grid size={{ xs: 6, sm: 2 }}>
                        <TextField label="Age" type="number" fullWidth value={passenger.age} size="small"
                          onChange={(e) => updatePassenger(idx, 'age', e.target.value)} />
                      </Grid>
                      <Grid size={{ xs: 6, sm: 3 }}>
                        <FormControl fullWidth size="small">
                          <InputLabel>Gender</InputLabel>
                          <Select value={passenger.gender} label="Gender"
                            onChange={(e) => updatePassenger(idx, 'gender', e.target.value)}>
                            <MenuItem value="Male">Male</MenuItem>
                            <MenuItem value="Female">Female</MenuItem>
                            <MenuItem value="Other">Other</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 3 }}>
                        <FormControl fullWidth size="small">
                          <InputLabel>Berth</InputLabel>
                          <Select value={passenger.berth} label="Berth"
                            onChange={(e) => updatePassenger(idx, 'berth', e.target.value)}>
                            <MenuItem value="No Preference">No Preference</MenuItem>
                            <MenuItem value="Lower">Lower</MenuItem>
                            <MenuItem value="Middle">Middle</MenuItem>
                            <MenuItem value="Upper">Upper</MenuItem>
                            <MenuItem value="Side Lower">Side Lower</MenuItem>
                            <MenuItem value="Side Upper">Side Upper</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                    </Grid>
                  </Card>
                ))}

                {passengers.length < 6 && (
                  <Button startIcon={<Add />} onClick={addPassenger} variant="outlined" sx={{ mt: 1 }}>
                    Add Passenger
                  </Button>
                )}
              </Paper>
            )}

            {/* Step 2: Review */}
            {activeStep === 1 && (
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={700} gutterBottom>Review Your Booking</Typography>
                <Card variant="outlined" sx={{ mb: 2, p: 2 }}>
                  <Typography variant="subtitle2" fontWeight={700} color="primary" gutterBottom>Train Details</Typography>
                  <Typography variant="body2">{selectedTrain.name} ({selectedTrain.number})</Typography>
                  <Typography variant="body2">
                    {searchParams.from?.name} → {searchParams.to?.name}
                  </Typography>
                  <Typography variant="body2">
                    Departure: {selectedTrain.departure} | Arrival: {selectedTrain.arrival}
                  </Typography>
                  <Typography variant="body2">Date: {searchParams.date} | Class: {getClassFullName(selectedClass)}</Typography>
                </Card>
                <Card variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="subtitle2" fontWeight={700} color="primary" gutterBottom>Passengers</Typography>
                  {passengers.map((p, idx) => (
                    <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: idx < passengers.length - 1 ? '1px solid #eee' : 'none' }}>
                      <Typography variant="body2">
                        {idx + 1}. {p.name} ({p.gender}, {p.age} yrs)
                      </Typography>
                      <Typography variant="body2" color="text.secondary">Berth: {p.berth}</Typography>
                    </Box>
                  ))}
                </Card>
              </Paper>
            )}

            {/* Step 3: Payment */}
            {activeStep === 2 && (
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={700} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Payment color="primary" /> Payment
                </Typography>
                <Alert severity="info" sx={{ mb: 3, borderRadius: 2 }}>
                  This is a demo project. No real payment will be processed.
                </Alert>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Payment Method</InputLabel>
                  <Select value={paymentMethod} label="Payment Method" onChange={(e) => setPaymentMethod(e.target.value)}>
                    <MenuItem value="upi">UPI (Google Pay, PhonePe, Paytm)</MenuItem>
                    <MenuItem value="card">Debit / Credit Card</MenuItem>
                    <MenuItem value="netbanking">Net Banking</MenuItem>
                    <MenuItem value="wallet">Wallet</MenuItem>
                  </Select>
                </FormControl>
                {paymentMethod === 'upi' && (
                  <TextField label="UPI ID" placeholder="yourname@upi" fullWidth sx={{ mb: 2 }} />
                )}
                {paymentMethod === 'card' && (
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12 }}>
                      <TextField label="Card Number" placeholder="XXXX XXXX XXXX XXXX" fullWidth />
                    </Grid>
                    <Grid size={{ xs: 6 }}>
                      <TextField label="Expiry" placeholder="MM/YY" fullWidth />
                    </Grid>
                    <Grid size={{ xs: 6 }}>
                      <TextField label="CVV" placeholder="XXX" fullWidth />
                    </Grid>
                  </Grid>
                )}
                {paymentMethod === 'netbanking' && (
                  <FormControl fullWidth>
                    <InputLabel>Select Bank</InputLabel>
                    <Select label="Select Bank" defaultValue="">
                      <MenuItem value="sbi">State Bank of India</MenuItem>
                      <MenuItem value="hdfc">HDFC Bank</MenuItem>
                      <MenuItem value="icici">ICICI Bank</MenuItem>
                      <MenuItem value="axis">Axis Bank</MenuItem>
                      <MenuItem value="pnb">Punjab National Bank</MenuItem>
                    </Select>
                  </FormControl>
                )}
              </Paper>
            )}
          </Grid>

          {/* Fare Summary Sidebar */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper sx={{ p: 3, position: { md: 'sticky' }, top: 80 }}>
              <Typography variant="h6" fontWeight={700} gutterBottom>Fare Summary</Typography>
              <Divider sx={{ mb: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Base Fare ({passengers.length} × {formatCurrency(farePerPerson)})
                </Typography>
                <Typography variant="body2" fontWeight={600}>{formatCurrency(totalFare)}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">Reservation Charge</Typography>
                <Typography variant="body2" fontWeight={600}>{formatCurrency(passengers.length * 40)}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">GST</Typography>
                <Typography variant="body2" fontWeight={600}>{formatCurrency(Math.round(totalFare * 0.05))}</Typography>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6" fontWeight={800}>Total</Typography>
                <Typography variant="h6" fontWeight={800} color="primary">
                  {formatCurrency(totalFare + passengers.length * 40 + Math.round(totalFare * 0.05))}
                </Typography>
              </Box>
              <Box sx={{ mt: 3, display: 'flex', gap: 1 }}>
                {activeStep > 0 && (
                  <Button variant="outlined" onClick={() => setActiveStep(prev => prev - 1)} fullWidth>
                    Back
                  </Button>
                )}
                <Button
                  variant="contained" fullWidth onClick={handleNext}
                  disabled={loading || (activeStep === 0 && !validatePassengers())}
                >
                  {loading ? 'Processing...' : activeStep === steps.length - 1 ? 'Pay & Book' : 'Continue'}
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Booking;
