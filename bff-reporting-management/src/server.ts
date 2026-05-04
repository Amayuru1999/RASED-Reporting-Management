import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';

const app = express();
const PORT = parseInt(process.env.PORT || '8085', 10);

app.use(helmet());
app.use(cors({ origin: ['http://localhost:9000', 'http://localhost:4004'], credentials: true }));
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'bff-reporting-management' }));

app.get('/api/reports/summary', (_req, res) => {
  res.json({
    data: {
      totalLicenses: 1284,
      activeLicenses: 1189,
      expiredLicenses: 95,
      totalUsers: 23,
      productionThisMonth: 342,
      revenueThisMonth: 4200000,
    },
    success: true,
  });
});

app.get('/api/reports/licenses-by-type', (_req, res) => {
  res.json({
    data: [
      { type: 'MANUFACTURER', count: 45 },
      { type: 'RETAILER',     count: 892 },
      { type: 'WHOLESALER',   count: 178 },
      { type: 'IMPORTER',     count: 112 },
      { type: 'EXPORTER',     count: 57 },
    ],
    success: true,
  });
});

app.get('/api/reports/monthly-revenue', (_req, res) => {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  res.json({
    data: months.map((month, i) => ({
      month,
      revenue: Math.floor(3000000 + Math.random() * 2000000),
      licenses: Math.floor(100 + Math.random() * 50),
    })),
    success: true,
  });
});

app.listen(PORT, () => console.log(`🚀 BFF Reporting Management running at http://localhost:${PORT}`));
