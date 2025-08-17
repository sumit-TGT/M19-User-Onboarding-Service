const Business = require('../models/Business');
const EmailToken = require('../models/EmailToken');
const generateApiKey = require('../utils/generateApiKey');
const generateTenantId = require('../utils/generateTenantId');
const crypto = require('crypto');

// @desc Register new business
exports.registerBusiness = async (req, res, next) => {
  try {
    const { name, email } = req.body;

    // Check if business already exists
    let business = await Business.findOne({ email });
    if (business) {
      return res.status(400).json({ message: 'Business already registered' });
    }

    // Generate TenantId & ApiKey
    const tenantId = generateTenantId();
    const apiKey = generateApiKey();

    // Create new business (isVerified = false initially)
    business = await Business.create({
      name,
      email,
      tenantId,
      apiKey,
      isVerified: false,
    });

    // Generate email verification token
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour expiry

    await EmailToken.create({
      email,
      token,
      expiresAt,
    });

    // (Simulate sending email link)
    const verifyUrl = `${process.env.BASE_URL}/api/v1/auth/verify-email?token=${token}&email=${email}`;
    console.log(`📧 Verification email sent: ${verifyUrl}`);

    res.status(201).json({
      message: 'Business registered. Please verify your email.',
      business: {
        id: business._id,
        name: business.name,
        email: business.email,
        tenantId: business.tenantId,
        apiKey: business.apiKey, // ⚠️ In production, do not expose directly
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc Verify email with token
exports.verifyEmail = async (req, res, next) => {
  try {
    const { token, email } = req.query;

    const record = await EmailToken.findOne({ email, token });
    if (!record) {
      return res.status(400).json({ message: 'Invalid or expired token' });
    }

    // Check expiry
    if (record.expiresAt < new Date()) {
      return res.status(400).json({ message: 'Token has expired' });
    }

    // Mark business as verified
    const business = await Business.findOneAndUpdate(
      { email },
      { isVerified: true },
      { new: true }
    );

    // Remove used token
    await EmailToken.deleteOne({ _id: record._id });

    res.status(200).json({
      message: 'Email verified successfully!',
      business: {
        id: business._id,
        email: business.email,
        isVerified: business.isVerified,
      },
    });
  } catch (err) {
    next(err);
  }
};
