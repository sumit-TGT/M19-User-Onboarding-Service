const mongoose = require('mongoose');

const emailTokenSchema = new mongoose.Schema(
  {
    email: { 
      type: String, 
      required: true, 
      lowercase: true, 
      match: [/^\S+@\S+\.\S+$/, 'Invalid email format'] 
    },
    token: { 
      type: String, 
      required: true, 
      unique: true 
    },
    expiresAt: { 
      type: Date, 
      required: true 
    }
  },
  { timestamps: true }
);

// 🔑 TTL index for auto-expiry
emailTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Extra index for fast lookup
emailTokenSchema.index({ email: 1, token: 1 });

module.exports = mongoose.model('EmailToken', emailTokenSchema);
