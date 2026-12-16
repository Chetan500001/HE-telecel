HE MSISDN TEST - VERCEL DEPLOYMENT

FILES
- index.html       Frontend status page
- api/detect.js    Vercel serverless function that reads request headers
- vercel.json      Vercel function configuration

DEPLOY
1. Extract this ZIP.
2. Push the folder contents to a GitHub repository, or import the folder using Vercel's supported deployment flow.
3. In Vercel, create a new project and import the repository.
4. Deploy. No PHP server is required.
5. In Vercel Project > Settings > Environment Variables, optionally set:
   MSISDN_HEADER = msisdn
   COUNTRY_HEADER = x-country-code
   Use the exact header names agreed with the operator/HE provider.
6. Redeploy after changing environment variables.
7. Open the deployed HTTPS URL on the test device and inspect the result.

IMPORTANT HE REQUIREMENTS
- Opening a normal Vercel URL from a phone does NOT reveal the SIM's MSISDN to a website.
- The mobile operator / HE gateway must be configured to inject or forward the MSISDN header on the request that reaches this Vercel endpoint.
- Ask the operator which exact header name it sends (for example, msisdn or x-msisdn). Set MSISDN_HEADER to that exact name.
- If the operator requires a fixed destination URL, it must configure your Vercel URL as that destination. A redirect from another HE URL may not preserve the header.
- This sample checks the API request headers. It does not itself activate HE or identify the carrier/country.

SECURITY WARNING
A public endpoint that trusts a plain MSISDN header can be spoofed by anyone who sends that header manually. Do not use the displayed value as verified identity or for account access, charging, OTP bypass, or authorization. For production, only trust a header inserted by a verified operator proxy; use an operator-signed request or an authenticated private integration, and apply appropriate access controls. Never log real subscriber numbers unnecessarily.

DEFAULT HEADER CANDIDATES
If MSISDN_HEADER is not set, the API checks: msisdn, x-msisdn, x-up-calling-line-id, x-network-info.
The last candidate is often not a plain MSISDN; set MSISDN_HEADER explicitly to the actual header from your operator.
