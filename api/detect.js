// Vercel serverless function: reads MSISDN headers forwarded by the operator HE gateway.
// Configure the exact header name used by your operator with MSISDN_HEADER in Vercel.
const DEFAULT_HEADER_CANDIDATES = [
  'msisdn',
  'x-msisdn',
  'x-up-calling-line-id',
  'x-network-info'
];

function cleanMsisdn(value) {
  if (Array.isArray(value)) value = value[0];
  if (typeof value !== 'string') return '';
  // Accept a plain international number, optionally prefixed with +.
  const cleaned = value.trim().replace(/^\+/, '');
  return /^\d{7,15}$/.test(cleaned) ? cleaned : '';
}

module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  const configuredHeader = (process.env.MSISDN_HEADER || '').trim().toLowerCase();
  const candidates = configuredHeader
    ? [configuredHeader]
    : DEFAULT_HEADER_CANDIDATES;

  let msisdn = '';
  for (const headerName of candidates) {
    const value = req.headers[headerName];
    msisdn = cleanMsisdn(value);
    if (msisdn) break;
  }

  // Optional operator/country header. Set COUNTRY_HEADER in Vercel if your HE provider sends one.
  const countryHeader = (process.env.COUNTRY_HEADER || 'x-country-code').trim().toLowerCase();
  const countryValue = req.headers[countryHeader];
  const country = typeof countryValue === 'string' ? countryValue.trim().slice(0, 60) : '';

  return res.status(200).json({
    success: Boolean(msisdn),
    msisdn: msisdn || null,
    country: country || null,
    message: msisdn
      ? 'MSISDN received successfully.'
      : 'No valid MSISDN was received. Confirm that the operator HE gateway forwards the configured header.'
  });
};
