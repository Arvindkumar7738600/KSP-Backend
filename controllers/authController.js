const { auth, db } = require('../config/db');
const { generateOTP } = require('../utils/otpGenerator');

// In-memory store for OTPs (for demonstration purposes)
// In a production environment, use a database like Redis.
const otpStore = {};

// @desc    Send OTP to a phone number
// @route   POST /api/auth/send-otp
// @access  Public
const sendOtp = async (req, res) => {
  const { phoneNumber } = req.body;
  if (!phoneNumber) {
    return res.status(400).json({ message: 'Phone number is required' });
  }

  const otp = generateOTP();
  otpStore[phoneNumber] = otp;

  // --- OTP Sending Logic ---
  // In a real application, you would use an SMS gateway service (e.g., Twilio) here.
  // For now, we'll just log it to the console for testing.
  console.log(`OTP for ${phoneNumber} is: ${otp}`);
  // -------------------------

  res.status(200).json({ message: 'OTP sent successfully' });
};

// @desc    Verify OTP and login/signup user
// @route   POST /api/auth/verify-otp
// @access  Public
const verifyOtp = async (req, res) => {
  const { phoneNumber, otp } = req.body;
  if (!phoneNumber || !otp) {
    return res.status(400).json({ message: 'Phone number and OTP are required' });
  }

  const storedOtp = otpStore[phoneNumber];
  if (!storedOtp || storedOtp !== otp) {
    return res.status(400).json({ message: 'Invalid or expired OTP' });
  }

  // OTP is correct, clear it from the store
  delete otpStore[phoneNumber];

  try {
    let userRecord;
    try {
      // Check if user already exists
      userRecord = await auth.getUserByPhoneNumber(phoneNumber);
    } catch (error) {
      if (error.code === 'auth/user-not-found') {
        // If user doesn't exist, create a new one
        userRecord = await auth.createUser({ phoneNumber });
        // Optionally, save user info in Firestore
        await db.collection('users').doc(userRecord.uid).set({
          phoneNumber,
          createdAt: new Date().toISOString(),
        });
      } else {
        throw error; // Re-throw other errors
      }
    }

    // Generate a custom token for the client to sign in
    const customToken = await auth.createCustomToken(userRecord.uid);

    res.status(200).json({
      message: 'Login successful',
      token: customToken,
      uid: userRecord.uid,
    });
  } catch (error) {
    console.error('Error during OTP verification:', error);
    res.status(500).json({ message: 'Failed to verify OTP' });
  }
};

module.exports = {
  sendOtp,
  verifyOtp,
};