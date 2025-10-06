/**
 * Generates a random OTP of a specified length.
 * @param {number} length The length of the OTP to generate. Defaults to 6.
 * @returns {string} The generated OTP.
 */
const generateOTP = (length = 6) => {
  let otp = '';
  const digits = '0123456789';
  for (let i = 0; i < length; i++) {
    otp += digits[Math.floor(Math.random() * 10)];
  }
  return otp;
};

module.exports = {
  generateOTP,
};