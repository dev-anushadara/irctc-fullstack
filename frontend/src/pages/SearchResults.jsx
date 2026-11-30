import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Paper, Grid, Card, CardContent, Button,
  Chip, Divider, FormControl, InputLabel, Select, MenuItem, Collapse,
  IconButton, Fade, TextField, Accordion, AccordionSummary, AccordionDetails,
} from '@mui/material';
import {
  Train, AccessTime, ArrowRightAlt, ExpandMore, FilterList,
  Sort as SortIcon, EventSeat, CurrencyRupee,
} from '@mui/icons-material';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, getClassFullName, getTrainTypeColor, getDayOfWeek } from '../utils/helpers';

const SearchResults = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { searchResults, searchParams, setSelectedTrain, setSelectedClass, getStationName } = useBooking();
  const [sortBy, setSortBy] = useState('departure');
  const [filterType, setFilterType] = useState('ALL');
  const [expandedTrain, setExpandedTrain] = useState(null);

  const trainTypes = ['ALL', ...new Set(searchResults.map(t => t.type))];

  const filteredResults = searchResults
    .filter(train => filterType === 'ALL' || train.type === filterType)
    .filter(train => {
      if (!searchParams.date) return true;
      const dayOfWeek = getDayOfWeek(searchParams.date);
      return train.daysOfWeek.includes(dayOfWeek);
    })
    .sort((a, b) => {
      if (sortBy === 'departure') return a.departure.localeCompare(b.departure);
      if (sortBy === 'duration') return a.duration.localeCompare(b.duration);
      if (sortBy === 'fare') {
        const aMin = Math.min(...Object.values(a.classes).map(c => c.fare));
        const bMin = Math.min(...Object.values(b.classes).map(c => c.fare));
        return aMin - bMin;
      }
      return 0;
    });

  const handleBook = (train, classType) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setSelectedTrain(train);
    setSelectedClass(classType);
    navigate('/booking');
  };

  if (searchResults.length === 0) {
    return (
      <Box sx={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Paper sx={{ p: 6, textAlign: 'center', maxWidth: 500 }}>
          <Train sx={{ fontSize: 80, color: '#ccc', mb: 2 }} />
          <Typography variant="h5" fontWeight={700} gutterBottom>No Trains Found</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            No trains found for this route. Try searching with different stations or dates.
          </Typography>
          <Button variant="contained" onClick={() => navigate('/')}>Search Again</Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ background: '#f5f6fa', minHeight: 'calc(100vh - 70px)', py: 3 }}>
      <Container maxWidth="lg">
        {/* Search Summary */}
        <Paper sx={{ p: 2.5, mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" fontWeight={700}>{searchParams.from?.code}</Typography>
              <Typography variant="caption" color="text.secondary">{searchParams.from?.name}</Typography>
            </Box>
            <ArrowRightAlt sx={{ fontSize: 32, color: '#08246c' }} />
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" fontWeight={700}>{searchParams.to?.code}</Typography>
              <Typography variant="caption" color="text.secondary">{searchParams.to?.name}</Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <Chip label={searchParams.date} variant="outlined" size="small" />
            <Chip label={`${filteredResults.length} trains`} color="primary" size="small" />
            <Button variant="outlined" size="small" onClick={() => navigate('/')}>Modify</Button>
          </Box>
        </Paper>

        <Grid container spacing={3}>
          {/* Filters Sidebar */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Paper sx={{ p: 2.5, position: { md: 'sticky' }, top: 80 }}>
              <Typography variant="subtitle1" fontWeight={700} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <FilterList fontSize="small" /> Filters
              </Typography>

              <Accordion defaultExpanded disableGutters elevation={0}>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="body2" fontWeight={600}>Train Type</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {trainTypes.map(type => (
                      <Chip
                        key={type}
                        label={type}
                        size="small"
                        onClick={() => setFilterType(type)}
                        color={filterType === type ? 'primary' : 'default'}
                        variant={filterType === type ? 'filled' : 'outlined'}
                      />
                    ))}
                  </Box>
                </AccordionDetails>
              </Accordion>

              <Accordion defaultExpanded disableGutters elevation={0}>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography variant="body2" fontWeight={600}>Sort By</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <FormControl fullWidth size="small">
                    <Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                      <MenuItem value="departure">Departure Time</MenuItem>
                      <MenuItem value="duration">Duration</MenuItem>
                      <MenuItem value="fare">Price (Low to High)</MenuItem>
                    </Select>
                  </FormControl>
                </AccordionDetails>
              </Accordion>
            </Paper>
          </Grid>

          {/* Results */}
          <Grid size={{ xs: 12, md: 9 }}>
            {filteredResults.map((train) => (
              <Fade in key={train.id} timeout={500}>
                <Card sx={{ mb: 2, overflow: 'visible' }}>
                  <CardContent sx={{ p: 3 }}>
                    {/* Train Header */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2, flexWrap: 'wrap', gap: 1 }}>
                      <Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                          <Typography variant="subtitle1" fontWeight={700}>{train.name}</Typography>
                          <Chip
                            label={train.type}
                            size="small"
                            sx={{
                              backgroundColor: `${getTrainTypeColor(train.type)}15`,
                              color: getTrainTypeColor(train.type),
                              fontWeight: 600, fontSize: '0.7rem',
                            }}
                          />
                        </Box>
                        <Typography variant="caption" color="text.secondary">#{train.number}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                        {train.daysOfWeek.map(day => (
                          <Chip key={day} label={day} size="small" variant="outlined"
                            sx={{ fontSize: '0.65rem', height: 22 }} />
                        ))}
                      </Box>
                    </Box>

                    {/* Journey Details */}
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h5" fontWeight={800}>{train.departure}</Typography>
                        <Typography variant="body2" color="text.secondary">{getStationName(train.from)}</Typography>
                      </Box>
                      <Box sx={{ flex: 1, mx: 3, textAlign: 'center' }}>
                        <Typography variant="caption" color="text.secondary">{train.duration}</Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', mx: 2 }}>
                          <Box sx={{ flex: 1, height: 2, background: 'linear-gradient(90deg, #08246c, #fb7e15)' }} />
                          <Train sx={{ mx: 1, fontSize: 20, color: '#08246c' }} />
                          <Box sx={{ flex: 1, height: 2, background: 'linear-gradient(90deg, #fb7e15, #27ae60)' }} />
                        </Box>
                      </Box>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h5" fontWeight={800}>{train.arrival}</Typography>
                        <Typography variant="body2" color="text.secondary">{getStationName(train.to)}</Typography>
                      </Box>
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    {/* Class-wise Availability */}
                    <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                      {Object.entries(train.classes).map(([cls, info]) => (
                        <Paper
                          key={cls}
                          variant="outlined"
                          sx={{
                            p: 1.5, flex: '1 1 120px', textAlign: 'center', cursor: 'pointer',
                            transition: 'all 0.2s', borderRadius: 2,
                            '&:hover': {
                              borderColor: '#08246c',
                              backgroundColor: 'rgba(8,36,108,0.04)',
                              transform: 'translateY(-2px)',
                            },
                          }}
                          onClick={() => handleBook(train, cls)}
                        >
                          <Typography variant="body2" fontWeight={700} color="primary">{getClassFullName(cls)}</Typography>
                          <Typography variant="caption" display="block" color="text.secondary">{cls}</Typography>
                          <Typography variant="h6" fontWeight={800} sx={{ my: 0.5 }}>{formatCurrency(info.fare)}</Typography>
                          <Chip
                            label={info.available > 0 ? `${info.available} Available` : 'WL'}
                            size="small"
                            color={info.available > 20 ? 'success' : info.available > 0 ? 'warning' : 'error'}
                            sx={{ fontSize: '0.7rem' }}
                          />
                        </Paper>
                      ))}
                    </Box>
                  </CardContent>
                </Card>
              </Fade>
            ))}

            {filteredResults.length === 0 && (
              <Paper sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h6" color="text.secondary">
                  No trains match your filters. Try adjusting the filters.
                </Typography>
              </Paper>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default SearchResults;
