import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Paper, TextField, Button, Autocomplete,
  Grid, Card, CardContent, IconButton, Chip, Fade, MenuItem, Select,
  FormControl, InputLabel, FormControlLabel, Checkbox, Tab, Tabs,
} from '@mui/material';
import {
  SwapHoriz, Search, Train, ConfirmationNumber, DirectionsRailway,
  Flight, Hotel, Restaurant, DirectionsBus, BeachAccess,
  Landscape, PhotoLibrary, LocationOn, MyLocation,
  CalendarMonth, EventSeat, TableChart, SupportAgent,
} from '@mui/icons-material';
import stations from '../data/stations';
import { useBooking } from '../context/BookingContext';
import { getTodayDate, getMaxDate } from '../utils/helpers';

const services = [
  { icon: <Flight sx={{ fontSize: 36 }} />, label: 'FLIGHTS' },
  { icon: <Hotel sx={{ fontSize: 36 }} />, label: 'HOTELS' },
  { icon: <TableChart sx={{ fontSize: 36 }} />, label: 'RAIL DRISHTI' },
  { icon: <Restaurant sx={{ fontSize: 36 }} />, label: 'E-CATERING' },
  { icon: <DirectionsBus sx={{ fontSize: 36 }} />, label: 'BUS' },
  { icon: <BeachAccess sx={{ fontSize: 36 }} />, label: 'HOLIDAY PACKAGES' },
  { icon: <Train sx={{ fontSize: 36 }} />, label: 'TOURIST TRAIN' },
  { icon: <Landscape sx={{ fontSize: 36 }} />, label: 'HILL RAILWAYS' },
  { icon: <DirectionsRailway sx={{ fontSize: 36 }} />, label: 'CHARTER TRAIN' },
  { icon: <PhotoLibrary sx={{ fontSize: 36 }} />, label: 'GALLERY' },
];

const Home = () => {
  const navigate = useNavigate();
  const { searchTrains, setSearchParams } = useBooking();
  const [fromStation, setFromStation] = useState(null);
  const [toStation, setToStation] = useState(null);
  const [date, setDate] = useState(getTodayDate());
  const [classType, setClassType] = useState('ALL');
  const [quota, setQuota] = useState('GENERAL');
  const [activeTab, setActiveTab] = useState(0);
  const [flexibleDate, setFlexibleDate] = useState(false);
  const [disabilityConcession, setDisabilityConcession] = useState(false);
  const [availableBerth, setAvailableBerth] = useState(false);
  const [railwayPass, setRailwayPass] = useState(false);

  const handleSwap = () => {
    const temp = fromStation;
    setFromStation(toStation);
    setToStation(temp);
  };

  const handleSearch = async () => {
    if (!fromStation || !toStation || !date) return;
    const params = { from: fromStation, to: toStation, date, classType, quota };
    await searchTrains(params);
    setSearchParams(params);
    navigate('/search-results');
  };

  return (
    <Box>
      {/* Hero Section - Train Background with Search Form */}
      <Box
        sx={{
          background: '#08246c',
          position: 'relative',
          minHeight: { xs: 'auto', md: 540 },
          display: 'flex',
          overflow: 'hidden',
        }}
      >
        {/* Background train image area */}
        <Box sx={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: '100%',
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,0.92) 35%, rgba(8,36,108,0.5) 65%, rgba(8,36,108,0.85) 100%), url("https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1600&auto=format&fit=crop")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}>
          <Box sx={{
            position: 'absolute', right: { xs: '5%', md: '8%' }, top: '48%', transform: 'translateY(-50%)',
            textAlign: 'right', color: '#ffffff', display: { xs: 'none', md: 'block' },
            textShadow: '0 2px 10px rgba(0,0,0,0.5)',
          }}>
            <Typography variant="h2" sx={{ fontWeight: 900, fontSize: { md: '3.2rem', lg: '4.2rem' }, letterSpacing: '1px', lineHeight: 1.0, color: '#ffffff' }}>
              INDIAN
            </Typography>
            <Typography variant="h2" sx={{ fontWeight: 900, fontSize: { md: '3.2rem', lg: '4.2rem' }, letterSpacing: '1px', lineHeight: 1.0, color: '#ffffff' }}>
              RAILWAYS
            </Typography>
            <Box sx={{ mt: 2.5, display: 'flex', gap: 2.5, justifyContent: 'flex-end', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#ffffff', letterSpacing: '0.5px' }}>Safety</Typography>
              <Typography variant="h6" sx={{ color: '#fb7e15', fontWeight: 800 }}>•</Typography>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#ffffff', letterSpacing: '0.5px' }}>Security</Typography>
              <Typography variant="h6" sx={{ color: '#fb7e15', fontWeight: 800 }}>•</Typography>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#ffffff', letterSpacing: '0.5px' }}>Punctuality</Typography>
            </Box>
          </Box>
        </Box>

        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, py: { xs: 3, md: 4.5 } }}>
          {/* Tabs: PNR STATUS | CHARTS / VACANCY */}
          <Box sx={{ display: 'flex', maxWidth: 520, mb: 0 }}>
            <Box
              onClick={() => setActiveTab(0)}
              sx={{
                flex: 1, py: 1.6, px: 3, display: 'flex', alignItems: 'center', gap: 1.2,
                justifyContent: 'center', cursor: 'pointer',
                backgroundColor: activeTab === 0 ? '#213d77' : '#1b2b52',
                color: '#fff', fontWeight: 800, fontSize: '0.88rem',
                borderTopLeftRadius: 4,
                borderBottom: activeTab === 0 ? '3px solid #fb7e15' : 'none',
                transition: 'all 0.2s',
              }}
            >
              <ConfirmationNumber fontSize="small" sx={{ color: activeTab === 0 ? '#fb7e15' : '#fff' }} />
              PNR STATUS
            </Box>
            <Box
              onClick={() => setActiveTab(1)}
              sx={{
                flex: 1, py: 1.6, px: 3, display: 'flex', alignItems: 'center', gap: 1.2,
                justifyContent: 'center', cursor: 'pointer',
                backgroundColor: activeTab === 1 ? '#213d77' : '#1b2b52',
                color: '#fff', fontWeight: 800, fontSize: '0.88rem',
                borderTopRightRadius: 4,
                borderBottom: activeTab === 1 ? '3px solid #fb7e15' : 'none',
                transition: 'all 0.2s',
              }}
            >
              <TableChart fontSize="small" sx={{ color: activeTab === 1 ? '#fb7e15' : '#fff' }} />
              CHARTS / VACANCY
            </Box>
          </Box>

          {/* Search Form Card */}
          <Paper
            elevation={2}
            sx={{
              p: { xs: 2.5, md: 3.5 },
              maxWidth: 520,
              borderRadius: '0 0 4px 4px',
              background: 'rgba(255,255,255,0.96)',
              borderTop: '3px solid #08246c',
            }}
          >
            {activeTab === 0 && (
              <>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#1a1a2e', mb: 3, letterSpacing: '-0.5px' }}>
                  BOOK TICKET
                </Typography>

                {/* From / To */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Autocomplete
                    value={fromStation}
                    onChange={(_, val) => setFromStation(val)}
                    options={stations}
                    getOptionLabel={(option) => `${option.name} - ${option.code}`}
                    renderOption={(props, option) => (
                      <Box component="li" {...props} key={option.code}>
                        <Box>
                          <Typography variant="body2" fontWeight={600}>{option.name}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {option.code} - {option.city}
                          </Typography>
                        </Box>
                      </Box>
                    )}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="From"
                        size="small"
                        fullWidth
                        slotProps={{
                          ...params.slotProps,
                          input: {
                            ...(params.InputProps || params.slotProps?.input || {}),
                            startAdornment: (
                              <>
                                <MyLocation sx={{ color: '#08246c', fontSize: 18, mr: 0.5 }} />
                                {params.InputProps?.startAdornment || params.slotProps?.input?.startAdornment}
                              </>
                            ),
                          },
                        }}
                      />
                    )}
                    sx={{ flex: 1 }}
                  />

                  <IconButton
                    onClick={handleSwap}
                    size="small"
                    sx={{
                      border: '1px solid #ccc', color: '#08246c',
                      '&:hover': { backgroundColor: '#e8eaf6' },
                    }}
                  >
                    <SwapHoriz fontSize="small" />
                  </IconButton>

                  <Autocomplete
                    value={toStation}
                    onChange={(_, val) => setToStation(val)}
                    options={stations}
                    getOptionLabel={(option) => `${option.name} - ${option.code}`}
                    renderOption={(props, option) => (
                      <Box component="li" {...props} key={option.code}>
                        <Box>
                          <Typography variant="body2" fontWeight={600}>{option.name}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {option.code} - {option.city}
                          </Typography>
                        </Box>
                      </Box>
                    )}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="To"
                        size="small"
                        fullWidth
                        slotProps={{
                          ...params.slotProps,
                          input: {
                            ...(params.InputProps || params.slotProps?.input || {}),
                            startAdornment: (
                              <>
                                <LocationOn sx={{ color: '#08246c', fontSize: 18, mr: 0.5 }} />
                                {params.InputProps?.startAdornment || params.slotProps?.input?.startAdornment}
                              </>
                            ),
                          },
                        }}
                      />
                    )}
                    sx={{ flex: 1 }}
                  />
                </Box>

                {/* Date & Class */}
                <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                  <TextField
                    label="DD/MM/YYYY"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    size="small"
                    fullWidth
                    slotProps={{
                      inputLabel: { shrink: true },
                      htmlInput: { min: getTodayDate(), max: getMaxDate() },
                    }}
                    sx={{ flex: 1 }}
                  />
                  <FormControl fullWidth size="small" sx={{ flex: 1 }}>
                    <InputLabel>All Classes</InputLabel>
                    <Select value={classType} onChange={(e) => setClassType(e.target.value)} label="All Classes">
                      <MenuItem value="ALL">All Classes</MenuItem>
                      <MenuItem value="1A">First AC (1A)</MenuItem>
                      <MenuItem value="2A">Second AC (2A)</MenuItem>
                      <MenuItem value="3A">Third AC (3A)</MenuItem>
                      <MenuItem value="SL">Sleeper (SL)</MenuItem>
                      <MenuItem value="CC">AC Chair Car (CC)</MenuItem>
                      <MenuItem value="EC">Exec. Chair Car (EC)</MenuItem>
                      <MenuItem value="2S">Second Sitting (2S)</MenuItem>
                    </Select>
                  </FormControl>
                </Box>

                {/* Quota */}
                <FormControl size="small" sx={{ mb: 2, minWidth: 200 }}>
                  <InputLabel>GENERAL</InputLabel>
                  <Select value={quota} onChange={(e) => setQuota(e.target.value)} label="GENERAL">
                    <MenuItem value="GENERAL">GENERAL</MenuItem>
                    <MenuItem value="TATKAL">TATKAL</MenuItem>
                    <MenuItem value="PREMIUM_TATKAL">PREMIUM TATKAL</MenuItem>
                    <MenuItem value="LADIES">LADIES</MenuItem>
                    <MenuItem value="LOWER_BERTH">LOWER BERTH/SR. CITIZEN</MenuItem>
                    <MenuItem value="DIVYAANG">PERSON WITH DISABILITY</MenuItem>
                    <MenuItem value="DUTY_PASS">DUTY PASS</MenuItem>
                  </Select>
                </FormControl>

                {/* Checkboxes 2x2 Grid exact to official IRCTC */}
                <Grid container spacing={1} sx={{ mb: 3 }}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControlLabel
                      control={<Checkbox size="small" checked={disabilityConcession} onChange={(e) => setDisabilityConcession(e.target.checked)} sx={{ color: '#08246c', '&.Mui-checked': { color: '#08246c' } }} />}
                      label={<Typography variant="caption" sx={{ color: '#08246c', fontWeight: 700, fontSize: '0.75rem' }}>Person With Disability Concession</Typography>}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControlLabel
                      control={<Checkbox size="small" checked={flexibleDate} onChange={(e) => setFlexibleDate(e.target.checked)} sx={{ color: '#08246c', '&.Mui-checked': { color: '#08246c' } }} />}
                      label={<Typography variant="caption" sx={{ color: '#08246c', fontWeight: 700, fontSize: '0.75rem' }}>Flexible With Date</Typography>}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControlLabel
                      control={<Checkbox size="small" checked={availableBerth} onChange={(e) => setAvailableBerth(e.target.checked)} sx={{ color: '#08246c', '&.Mui-checked': { color: '#08246c' } }} />}
                      label={<Typography variant="caption" sx={{ color: '#08246c', fontWeight: 700, fontSize: '0.75rem' }}>Train with Available Berth</Typography>}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControlLabel
                      control={<Checkbox size="small" checked={railwayPass} onChange={(e) => setRailwayPass(e.target.checked)} sx={{ color: '#08246c', '&.Mui-checked': { color: '#08246c' } }} />}
                      label={<Typography variant="caption" sx={{ color: '#08246c', fontWeight: 700, fontSize: '0.75rem' }}>Railway Pass Concession</Typography>}
                    />
                  </Grid>
                </Grid>

                {/* Search Button */}
                <Box sx={{ textAlign: 'center' }}>
                  <Button
                    variant="contained"
                    onClick={handleSearch}
                    disabled={!fromStation || !toStation || !date}
                    sx={{
                      px: 6, py: 1.2,
                      backgroundColor: '#fb7e15',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: '1rem',
                      borderRadius: 6,
                      '&:hover': { backgroundColor: '#e06d05' },
                      '&:disabled': { backgroundColor: '#ccc' },
                    }}
                  >
                    Search Trains
                  </Button>
                </Box>
              </>
            )}

            {activeTab === 1 && (
              <Box sx={{ py: 3, textAlign: 'center' }}>
                <TableChart sx={{ fontSize: 48, color: '#08246c', mb: 2 }} />
                <Typography variant="h6" fontWeight={600} gutterBottom>Charts / Vacancy</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Enter your PNR number to check charts and vacancy status
                </Typography>
                <TextField
                  label="PNR Number"
                  placeholder="Enter 10-digit PNR"
                  size="small"
                  fullWidth
                  sx={{ mb: 2 }}
                />
                <Button
                  variant="contained"
                  onClick={() => navigate('/pnr-status')}
                  sx={{
                    backgroundColor: '#fb7e15',
                    '&:hover': { backgroundColor: '#e06d05' },
                    px: 4,
                  }}
                >
                  Get Status
                </Button>
              </Box>
            )}
          </Paper>
        </Container>
      </Box>

      {/* Services Section */}
      <Box sx={{ py: 6, background: '#f5f7fb' }}>
        <Container maxWidth="lg">
          <Typography variant="h5" sx={{ fontWeight: 700, textAlign: 'center', mb: 1, color: '#1a1a2e' }}>
            Have you not found the right one?
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, textAlign: 'center', mb: 5, color: '#1a1a2e' }}>
            Find a service suitable for you here.
          </Typography>

          <Grid container spacing={3} sx={{ justifyContent: 'center' }}>
            {services.map((service, idx) => (
              <Grid size={{ xs: 4, sm: 2.4 }} key={idx}>
                <Box
                  sx={{
                    textAlign: 'center', cursor: 'pointer',
                    '&:hover .service-icon': {
                      borderColor: '#08246c',
                      backgroundColor: '#e8eaf6',
                      transform: 'scale(1.1)',
                    },
                  }}
                >
                  <Box
                    className="service-icon"
                    sx={{
                      width: 80, height: 80, borderRadius: '50%', mx: 'auto', mb: 1.5,
                      border: '2px solid #ccc', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#555', transition: 'all 0.3s',
                      backgroundColor: '#fff',
                    }}
                  >
                    {service.icon}
                  </Box>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#333', fontSize: '0.7rem', letterSpacing: '0.5px' }}>
                    {service.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Promotional Cards */}
      <Box sx={{ py: 5, background: '#fff' }}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            {[
              { title: "Maharajas' Express", desc: "Redefining Royalty, Luxury and Comfort. Experience the grandeur of Indian royalty aboard the Maharajas' Express.", color: '#08246c' },
              { title: 'International Packages', desc: 'Explore international destinations with curated travel packages at best prices.', color: '#1a3a7a' },
              { title: 'Domestic Air Packages', desc: 'Discover amazing domestic holiday packages with flights, hotels, and sightseeing.', color: '#2f54eb' },
              { title: 'Bharat Gaurav Tourist Train', desc: 'Special tourist trains showcasing rich cultural heritage of India across multiple destinations.', color: '#08246c' },
            ].map((card, idx) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={idx}>
                <Card
                  sx={{
                    height: '100%',
                    transition: 'all 0.3s',
                    border: '1px solid #e0e0e0',
                    '&:hover': {
                      boxShadow: '0 4px 20px rgba(8,36,108,0.15)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  <Box sx={{ height: 8, background: card.color }} />
                  <CardContent sx={{ p: 2.5 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: card.color, mb: 1 }}>
                      {card.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6 }}>
                      {card.desc}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: '#fb7e15', fontWeight: 600, cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
                    >
                      Read More →
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Social Connect */}
      <Box sx={{
        background: 'linear-gradient(135deg, #8e44ad, #2980b9)',
        py: 3, textAlign: 'center',
      }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3, flexWrap: 'wrap' }}>
            <Typography variant="body1" sx={{ color: '#fff', fontWeight: 500 }}>
              Get Connected with us on social networks
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              {['f', 'in', 'YT', 'IG', 'TW', 'TG'].map((icon, idx) => {
                const colors = ['#3b5998', '#0077b5', '#FF0000', '#E1306C', '#1DA1F2', '#0088cc'];
                return (
                  <Box
                    key={idx}
                    sx={{
                      width: 36, height: 36, borderRadius: '50%', backgroundColor: colors[idx],
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#fff', fontWeight: 700, fontSize: '0.7rem', cursor: 'pointer',
                      transition: 'transform 0.2s',
                      '&:hover': { transform: 'scale(1.15)' },
                    }}
                  >
                    {icon}
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Floating AskDISHA 2.0 AI Assistant Widget exact to official website */}
      <Box
        sx={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 1200,
          display: 'flex', alignItems: 'center', gap: 1.5,
          background: 'linear-gradient(135deg, #08246c 0%, #1a3a7a 100%)',
          color: '#fff', px: 2.5, py: 1.2, borderRadius: 8,
          boxShadow: '0 6px 25px rgba(8,36,108,0.4)',
          cursor: 'pointer', border: '2px solid #fb7e15',
          transition: 'all 0.3s',
          '&:hover': { transform: 'scale(1.06)', boxShadow: '0 8px 30px rgba(251,126,21,0.5)' }
        }}
        onClick={() => alert('Welcome to AskDISHA 2.0 - IRCTC Virtual Assistant! How can I help with your train search today?')}
      >
        <Box sx={{
          width: 36, height: 36, borderRadius: '50%', background: '#fb7e15',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
        }}>
          <SupportAgent sx={{ fontSize: 24, color: '#fff' }} />
        </Box>
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 800, lineHeight: 1.1, fontSize: '0.85rem' }}>AskDISHA 2.0</Typography>
          <Typography variant="caption" sx={{ opacity: 0.85, fontSize: '0.68rem', display: 'block' }}>IRCTC AI Assistant</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Home;
