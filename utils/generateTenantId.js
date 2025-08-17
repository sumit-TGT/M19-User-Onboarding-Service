const { v4: uuidv4 } = require('uuid');

/**
 * Generates a unique Tenant ID (UUID v4)
 * @returns {string} Tenant ID
 */
function generateTenantId() {
  return `tenant_${uuidv4()}`;
}

module.exports = generateTenantId;
