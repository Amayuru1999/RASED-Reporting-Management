import React from 'react';
import ReactDOM from 'react-dom/client';
import singleSpaReact from 'single-spa-react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box, Typography, Chip, Grid, Card, CardContent } from '@mui/material';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: { primary: { main: '#1B2A4A' }, secondary: { main: '#C9A84C' } },
  typography: { fontFamily: "'Inter', system-ui, sans-serif" },
  shape: { borderRadius: 12 },
});

const MOCK_STATS = [
  { label: 'Total Licenses',    value: '1,284', icon: '📋' },
  { label: 'Revenue (Month)',   value: 'LKR 4.2M', icon: '💰' },
  { label: 'Production Batches',value: '342', icon: '🏭' },
  { label: 'Pending Reviews',   value: '23', icon: '⏳' },
];

function ReportingDashboard() {
  return (
    <Box sx={{ p: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <Typography variant="h5" fontWeight={700} color="primary.main">Reports & Analytics</Typography>
        <Chip label="Live Data Coming Soon" color="secondary" size="small" />
      </Box>
      <Grid container spacing={3} mb={3}>
        {MOCK_STATS.map((s) => (
          <Grid item xs={6} md={3} key={s.label}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography fontSize={32}>{s.icon}</Typography>
                <Typography variant="h5" fontWeight={700} color="primary.main">{s.value}</Typography>
                <Typography variant="body2" color="text.secondary">{s.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Box sx={{ p: 3, bgcolor: 'background.paper', borderRadius: 3, border: '1px dashed', borderColor: 'divider' }}>
        <Typography variant="body2" color="text.secondary" fontFamily="monospace">
          MFE: @ras/mfe-reporting-management | Port: 4004 | BFF: http://localhost:8085
          {'\n'}Full charting and export features ready for implementation with recharts/chart.js.
        </Typography>
      </Box>
    </Box>
  );
}

function Root() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/reporting/*" element={<ReportingDashboard />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

const lifecycles = singleSpaReact({ React, ReactDOMClient: ReactDOM, rootComponent: Root, errorBoundary: (e) => <div>Reporting MFE Error: {e.message}</div> });
export const { bootstrap, mount, unmount } = lifecycles;

if (document.getElementById('root') && !(window as any).singleSpaNavigate) {
  ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Root /></React.StrictMode>);
}
