/*
  Payment Model (Firestore Collection: 'payments')

  This file is a placeholder to represent the data structure for a Payment.

  Example Payment Document:
  {
    "paymentId": "unique-payment-id",
    "bookingId": "unique-booking-id",
    "userId": "firebase-auth-uid",
    "amount": 99.99,
    "currency": "USD",
    "status": "succeeded", // e.g., 'pending', 'succeeded', 'failed'
    "paymentMethod": "stripe", // or 'paypal', etc.
    "transactionId": "stripe-transaction-id",
    "createdAt": "2023-10-27T10:05:00.000Z",
  }
*/