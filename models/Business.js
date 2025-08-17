const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const businessSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: [true, 'Business name is required'], 
      trim: true, 
      minlength: 2 
    },
    email: { 
      type: String, 
      required: [true, 'Email is required'], 
      unique: true, 
      lowercase: true, 
      match: [/^\S+@\S+\.\S+$/, 'Invalid email format'] 
    },
    isVerified: { 
      type: Boolean, 
      default: false 
    },
    tenantId: { 
      type: String, 
      unique: true, 
      sparse: true // allows nulls
    },
    apiKey: { 
      type: String 
    }, // will be stored hashed
    status: { 
      type: String, 
      enum: ['pending', 'active', 'suspended'], 
      default: 'pending' 
    }
  },
  { timestamps: true }
);

// Unique index for email
businessSchema.index({ email: 1 }, { unique: true });

// ✅ Hash API Key before save
businessSchema.pre('save', async function (next) {
  if (this.isModified('apiKey') && this.apiKey) {
    try {
      this.apiKey = await bcrypt.hash(this.apiKey, 10);
    } catch (err) {
      return next(err);
    }
  }
  next();
});

// ✅ Method to compare API Keys later
businessSchema.methods.compareApiKey = async function (plainKey) {
  return bcrypt.compare(plainKey, this.apiKey);
};

module.exports = mongoose.model('Business', businessSchema);
