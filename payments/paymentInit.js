import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

export const paymentInit = async (req,res) =>{
    
  const { amount, customer } = req.body;

  const tran_id = uuidv4();

  const paymentData = {
    store_id: process.env.STORE_ID,
    store_passwd: process.env.STORE_PASS,
    total_amount: amount,
    currency: 'BDT',
    tran_id,

    success_url: 'http://localhost:5000/api/payment/success',
    fail_url: 'http://localhost:5000/api/payment/fail',
    cancel_url: 'http://localhost:5000/api/payment/cancel',

    cus_name: customer.name,
    cus_email: customer.email,
    cus_phone: customer.phone,
    cus_add1: 'Dhaka',
    cus_city: 'Dhaka',
    cus_country: 'Bangladesh',

    shipping_method: 'NO',
    product_name: 'Test Product',
    product_category: 'General',
    product_profile: 'general'
  };

  try {
    const response = await axios.post(
      `${process.env.SSL_URL}/gwprocess/v4/api.php`,
      new URLSearchParams(paymentData).toString(),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    );

    res.status(200).json({
      gatewayUrl: response.data.GatewayPageURL
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: 'Payment initialization failed' });
  }

}