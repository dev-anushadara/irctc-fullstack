import { useState } from 'react';
import { Box, Container, Grid, Typography, Link as MuiLink, Collapse, IconButton } from '@mui/material';
import { ExpandMore, ExpandLess } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const footerLinks = [
  { title: 'IRCTC Trains', items: ['Rajdhani Express', 'Shatabdi Express', 'Duronto Express', 'Garib Rath', 'Vande Bharat Express'] },
  { title: 'General Information', items: ['Train Timetable', 'Route & Fare Enquiry', 'Trains Between Stations', 'Seat Availability'] },
  { title: 'Important Information', items: ['Tatkal Ticket Booking', 'Senior Citizen Concession', 'Railway Pass', 'E-Ticket Rules'] },
  { title: 'Agents', items: ['Agent Registration', 'Agent Login', 'Service Charges'] },
  { title: 'Enquiries', items: ['PNR Enquiry', 'Fare Enquiry', 'Seat Availability', 'Train Schedule'] },
  { title: 'How To', items: ['Book E-Ticket', 'Cancel Ticket', 'File TDR', 'Link Aadhaar'] },
  { title: 'Refund Rules', items: ['AC Classes', 'Sleeper Class', 'Tatkal Tickets', 'Premium Tatkal'] },
  { title: 'Policies', items: ['Privacy Policy', 'Terms of Use', 'Refund Policy', 'Cancellation Policy'] },
  { title: 'Help & Support', items: ['Customer Care', 'FAQ', 'Grievance', 'Feedback'] },
  { title: 'About us', items: ['About IRCTC', 'Board of Directors', 'Vigilance', 'RTI'] },
];

const Footer = () => {
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (title) => {
    setExpanded(prev => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <Box component="footer" sx={{ mt: 'auto' }}>
      {/* Footer Links Section */}
      <Box sx={{ background: '#08246c', py: 4, color: '#fff' }}>
        <Container maxWidth="lg">
          <Grid container spacing={2}>
            {footerLinks.map((section) => (
              <Grid size={{ xs: 6, sm: 4, md: 2.4 }} key={section.title}>
                <Box
                  onClick={() => toggleExpand(section.title)}
                  sx={{
                    cursor: 'pointer', py: 1, display: 'flex', alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid rgba(255,255,255,0.1)', mb: 1,
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.75rem' }}>
                    {section.title}
                  </Typography>
                  {expanded[section.title] ? (
                    <ExpandLess sx={{ fontSize: 16, opacity: 0.7 }} />
                  ) : (
                    <ExpandMore sx={{ fontSize: 16, opacity: 0.7 }} />
                  )}
                </Box>
                <Collapse in={expanded[section.title]}>
                  {section.items.map((item) => (
                    <Typography
                      key={item}
                      variant="caption"
                      sx={{
                        display: 'block', py: 0.3,
                        color: 'rgba(255,255,255,0.6)',
                        cursor: 'pointer', fontSize: '0.68rem',
                        '&:hover': { color: '#fb7e15' },
                      }}
                    >
                      {item}
                    </Typography>
                  ))}
                </Collapse>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Bottom Bar */}
      <Box sx={{ background: '#051b4f', py: 2 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
            <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap' }}>
              {['VeriSign', 'MasterCard', 'AMEX', 'VISA', 'RuPay'].map(badge => (
                <Typography key={badge} variant="caption" sx={{
                  color: 'rgba(255,255,255,0.5)', fontWeight: 600, fontSize: '0.65rem',
                  border: '1px solid rgba(255,255,255,0.2)', px: 1.5, py: 0.5, borderRadius: 1,
                }}>
                  {badge}
                </Typography>
              ))}
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', display: 'block', fontSize: '0.65rem' }}>
                Copyright © {new Date().getFullYear()} - www.irctc.co.in. All Rights Reserved.
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.6rem' }}>
                Designed and Hosted by CRIS | Portfolio Clone Project
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Footer;
