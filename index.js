import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import router from './routes/routes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/payment', router);

app.get('/', (req, res) => {
  res.send('SSLCommerz Backend Running');
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
