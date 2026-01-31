import express from 'express';
import { paymentInit } from '../payments/paymentInit.js';


const router = express.Router();

router.post('/init',paymentInit);


router.post('/success', (req, res) => {
  res.redirect('http://localhost:3000/success');
});


router.post('/fail', (req, res) => {
  res.redirect('http://localhost:3000/fail');
});


router.post('/cancel', (req, res) => {
  res.redirect('http://localhost:3000/cancel');
});

export default router;
