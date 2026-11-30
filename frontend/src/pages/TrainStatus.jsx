import { useState } from 'react';
import {
  Box, Container, Typography, Paper, TextField, Button, Chip, Divider,
  Stepper, Step, StepLabel, StepContent, Fade, LinearProgress,
} from '@mui/material';
import { DirectionsRailway, Search, Circle, FiberManualRecord } from '@mui/icons-material';
import trains from '../data/trains';

const TrainStatus = () => {
  const [trainNumber, setTrainNumber] = useState('');
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = () => {
    if (!trainNumber) return;
    setLoading(true);
    setTimeout(() => {
      const train = trains.find(t => t.number === trainNumber);
      setResult(train || null);
      setSearched(true);
      setLoading(false);
    }, 1000);
  };

  const getRandomDelay = () => {
    const delays = ['On Time', 'Late by 5 min', 'Late by 15 min', 'Late by 30 min', 'On Time', 'On Time'];
    return delays[Math.floor(Math.random() * delays.length)];
  };

  const getSimulatedStatus = () => {
    if (!result?.route?.length) return 2;
    return Math.floor(Math.random() * (result.route.length - 1)) + 1;
  };

  return (
    <Box sx={{ background: '#f5f6fa', minHeight: 'calc(100vh - 70px)', py: 4 }}>
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <DirectionsRailway sx={{ fontSize: 48, color: '#27ae60', mb: 1 }} />
          <Typography variant="h4" fontWeight={800} gutterBottom>Live Train Status</Typography>
          <Typography variant="body1" color="text.secondary">
            Enter train number to check live running status
          </Typography>
        </Box>

        <Paper sx={{ p: 4, maxWidth: 500, mx: 'auto', mb: 4 }}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              label="Train Number"
              placeholder="e.g., 12301"
              fullWidth
              value={trainNumber}
              onChange={(e) => setTrainNumber(e.target.value)}
            />
            <Button variant="contained" onClick={handleSearch} disabled={!trainNumber || loading}
              sx={{ minWidth: 120, background: 'linear-gradient(135deg, #27ae60, #2ecc71)', '&:hover': { background: 'linear-gradient(135deg, #2ecc71, #27ae60)' } }}
              startIcon={<Search />}>
              {loading ? 'Checking...' : 'Check'}
            </Button>
          </Box>
          <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <Typography variant="caption" color="text.secondary">Try: </Typography>
            {['12301', '12951', '12002'].map(num => (
              <Chip key={num} label={num} size="small" variant="outlined" sx={{ cursor: 'pointer' }}
                onClick={() => setTrainNumber(num)} />
            ))}
          </Box>
        </Paper>

        {searched && (
          <Fade in timeout={600}>
            <Box>
              {result ? (
                <Paper sx={{ overflow: 'hidden' }}>
                  <Box sx={{ background: 'linear-gradient(135deg, #27ae60, #2ecc71)', p: 3, color: 'white' }}>
                    <Typography variant="h6" fontWeight={700}>{result.name}</Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      #{result.number} | {result.type}
                    </Typography>
                    <Chip label={getRandomDelay()} sx={{ mt: 1, backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 600 }} />
                  </Box>

                  <Box sx={{ p: 3 }}>
                    {result.route?.length > 0 ? (
                      <>
                        <Typography variant="subtitle2" fontWeight={700} gutterBottom>Route & Stations</Typography>
                        {(() => {
                          const currentStation = getSimulatedStatus();
                          return result.route.map((stop, idx) => (
                            <Box
                              key={idx}
                              sx={{
                                display: 'flex', gap: 2, py: 1.5,
                                borderBottom: idx < result.route.length - 1 ? '1px solid #f0f0f0' : 'none',
                                opacity: idx < currentStation ? 0.5 : 1,
                              }}
                            >
                              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 24 }}>
                                <FiberManualRecord
                                  sx={{
                                    fontSize: 14,
                                    color: idx < currentStation ? '#27ae60' : idx === currentStation ? '#f39c12' : '#ddd',
                                  }}
                                />
                                {idx < result.route.length - 1 && (
                                  <Box sx={{ width: 2, flex: 1, backgroundColor: idx < currentStation ? '#27ae60' : '#ddd' }} />
                                )}
                              </Box>
                              <Box sx={{ flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <Box>
                                  <Typography variant="body2" fontWeight={idx === currentStation ? 700 : 500}>
                                    {stop.name} ({stop.station})
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    Day {stop.day} • {stop.distance} km
                                  </Typography>
                                </Box>
                                <Box sx={{ textAlign: 'right' }}>
                                  <Typography variant="body2">{stop.arrival !== '--' ? stop.arrival : ''}</Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    {stop.departure !== '--' ? `Dep: ${stop.departure}` : 'Terminus'}
                                  </Typography>
                                </Box>
                              </Box>
                            </Box>
                          ));
                        })()}
                      </>
                    ) : (
                      <Box sx={{ textAlign: 'center', py: 3 }}>
                        <Typography variant="body1" color="text.secondary">
                          Detailed route information is available for select trains.
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          Try train numbers: 12301, 12951, or 12002 for full route details.
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </Paper>
              ) : (
                <Paper sx={{ p: 4, textAlign: 'center' }}>
                  <Typography variant="h6" color="text.secondary" gutterBottom>Train Not Found</Typography>
                  <Typography variant="body2" color="text.secondary">
                    No train found with number: {trainNumber}
                  </Typography>
                </Paper>
              )}
            </Box>
          </Fade>
        )}
      </Container>
    </Box>
  );
};

export default TrainStatus;
