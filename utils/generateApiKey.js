const crypto = require('crypto');

// Function to generate secure API Key
function generateApiKey() {
  return crypto.randomBytes(20).toString('hex'); // 40 characters hex string
}

module.exports = generateApiKey;
