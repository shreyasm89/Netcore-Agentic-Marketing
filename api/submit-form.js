// Vercel Serverless Function for Airtable Form Submissions
// This keeps your Airtable token secure (not exposed in client-side code)

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Enable CORS for your domain
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const data = req.body;
    const formType = data.formType;

    // Airtable credentials from environment variables
    const AIRTABLE_TOKEN = process.env.AIRTABLE_TOKEN;
    const BASE_ID = process.env.AIRTABLE_BASE_ID;
    const DEMO_TABLE_ID = process.env.AIRTABLE_DEMO_TABLE_ID;
    const NEWSLETTER_TABLE_ID = process.env.AIRTABLE_NEWSLETTER_TABLE_ID;

    // Validate environment variables
    if (!AIRTABLE_TOKEN || !BASE_ID) {
      console.error('Missing environment variables');
      return res.status(500).json({ error: 'Server configuration error' });
    }

    let tableId, fields;

    if (formType === 'demo') {
      tableId = DEMO_TABLE_ID;
      fields = {
        'Full Name': data.fullName,
        'Email': data.email,
        'Company': data.company,
        'Job Title': data.jobTitle,
        'Industry': data.industry,
        'Company Size': data.companySize,
        'Primary Use Case': data.useCase,
        'Current Challenges': data.challenges || '',
        'Phone Code': data.phoneCode || '+91',
        'Phone': data.phone,
        'Submission Date': new Date().toISOString().split('T')[0]
      };
    } else if (formType === 'newsletter') {
      tableId = NEWSLETTER_TABLE_ID;
      fields = {
        'Email': data.email,
        'Subscription Date': new Date().toISOString().split('T')[0],
        'Status': 'Active'
      };
    } else {
      return res.status(400).json({ error: 'Invalid form type' });
    }

    // Submit to Airtable
    const response = await fetch(
      `https://api.airtable.com/v0/${BASE_ID}/${tableId}`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${AIRTABLE_TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ fields })
      }
    );

    if (!response.ok) {
      const error = await response.json();
      console.error('Airtable error:', error);
      return res.status(response.status).json({
        error: error.error?.message || 'Airtable submission failed'
      });
    }

    const result = await response.json();

    return res.status(200).json({
      success: true,
      id: result.id
    });

  } catch (error) {
    console.error('Submission error:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
}
