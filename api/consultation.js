const { endpoint, customer } = require('../lib/http');

module.exports = endpoint('consultations', 'CON', (body) => ({ customer: customer(body), status: 'requested' }));
