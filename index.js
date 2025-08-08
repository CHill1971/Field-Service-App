// Cloud Function entry point
const { generateInvoice } = require('./generateInvoice');
exports.generateInvoice = generateInvoice;