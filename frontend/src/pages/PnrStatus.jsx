import { useState } from 'react';
import {
  Box, Container, Typography, Paper, TextField, Button, Grid, Chip, Divider, Fade, Card,
} from '@mui/material';
import { Search, ConfirmationNumber, Train } from '@mui/icons-material';
import { useBooking } from '../context/BookingContext';
import { formatCurrency, formatDate, getClassFullName, getStatusColor } from '../utils/helpers';

const PnrStatus = () => {
  const { getPnrStatus } = useBooking();
  const [pnr, setPnr] = useState('');
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!pnr || pnr.length < 10) return;
    setLoading(true);
    try {
      const booking = await getPnrStatus(pnr);
      setResult(booking);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ background: '#f5f6fa', minHeight: 'calc(100vh - 70px)', py: 4 }}>
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <ConfirmationNumber sx={{ fontSize: 48, color: '#08246c', mb: 1 }} />
          <Typography variant="h4" fontWeight={800} gutterBottom>PNR Status</Typography>
          <Typography variant="body1" color="text.secondary">
            Enter your 10-digit PNR number to check booking status
          </Typography>
        </Box>

        <Paper sx={{ p: 4, maxWidth: 500, mx: 'auto', mb: 4 }}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              label="PNR Number"
              placeholder="Enter 10-digit PNR"
              fullWidth
              value={pnr}
              onChange={(e) => setPnr(e.target.value.replace(/\D/g, '').slice(0, 10))}
              inputProps={{ maxLength: 10 }}
            />
            <Button
              variant="contained"
              onClick={handleSearch}
              disabled={pnr.length < 10 || loading}
              sx={{ minWidth: 120 }}
              startIcon={<Search />}
            >
              {loading ? 'Checking...' : 'Check'}
            </Button>
          </Box>
        </Paper>

        {searched && (
          <Fade in timeout={600}>
            <Box>
              {result ? (
                <Paper sx={{ overflow: 'hidden' }}>
                  <Box sx={{ background: 'linear-gradient(135deg, #08246c, #1a3a7a)', p: 3, color: 'white' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                      <Box>
                        <Typography variant="caption" sx={{ opacity: 0.7 }}>PNR Number</Typography>
                        <Typography variant="h5" fontWeight={800}>{result.pnr}</Typography>
                      </Box>
                      <Chip
                        label={result.status}
                        sx={{
                          backgroundColor: `${getStatusColor(result.status)}30`,
                          color: 'white',
                          fontWeight: 700, fontSize: '0.85rem',
                        }}
                      />
                    </Box>
                  </Box>

                  <Box sx={{ p: 3 }}>
                    <Grid container spacing={2} sx={{ mb: 3 }}>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="caption" color="text.secondary">Train</Typography>
                        <Typography variant="body1" fontWeight={700}>
                          {result.trainName} ({result.trainNumber})
                        </Typography>
                      </Grid>
                      <Grid size={{ xs: 6, sm: 3 }}>
                        <Typography variant="caption" color="text.secondary">Date</Typography>
                        <Typography variant="body1" fontWeight={600}>{formatDate(result.date)}</Typography>
                      </Grid>
                      <Grid size={{ xs: 6, sm: 3 }}>
                        <Typography variant="caption" color="text.secondary">Class</Typography>
                        <Typography variant="body1" fontWeight={600}>{getClassFullName(result.class)}</Typography>
                      </Grid>
                    </Grid>

                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', mb: 3, py: 2, background: '#f8f9fa', borderRadius: 2 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="caption" color="text.secondary">From</Typography>
                        <Typography variant="h6" fontWeight={700}>{result.from}</Typography>
                        <Typography variant="body2">{result.fromName}</Typography>
                      </Box>
                      <Train sx={{ color: '#08246c' }} />
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="caption" color="text.secondary">To</Typography>
                        <Typography variant="h6" fontWeight={700}>{result.to}</Typography>
                        <Typography variant="body2">{result.toName}</Typography>
                      </Box>
                    </Box>

                    <Divider sx={{ mb: 2 }} />
                    <Typography variant="subtitle2" fontWeight={700} gutterBottom>Passengers</Typography>
                    {result.passengers.map((p, idx) => (
                      <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', py: 1.5, borderBottom: idx < result.passengers.length - 1 ? '1px solid #eee' : 'none' }}>
                        <Box>
                          <Typography variant="body2" fontWeight={600}>{idx + 1}. {p.name}</Typography>
                          <Typography variant="caption" color="text.secondary">{p.gender}, {p.age} yrs</Typography>
                        </Box>
                        <Chip label={p.status} size="small" sx={{ backgroundColor: `${getStatusColor(result.status)}15`, color: getStatusColor(result.status), fontWeight: 600 }} />
                      </Box>
                    ))}

                    <Divider sx={{ my: 2 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2" color="text.secondary">Total Fare</Typography>
                      <Typography variant="h6" fontWeight={800} color="primary">{formatCurrency(result.fare)}</Typography>
                    </Box>
                  </Box>
                </Paper>
              ) : (
                <Paper sx={{ p: 4, textAlign: 'center' }}>
                  <Typography variant="h6" color="text.secondary" gutterBottom>No Record Found</Typography>
                  <Typography variant="body2" color="text.secondary">
                    No booking found with PNR: {pnr}. Please check and try again.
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

export default PnrStatus;
