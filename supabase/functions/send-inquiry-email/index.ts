const recipient = 'alazka.tours@gmail.com'
const allowedServices = [
  'Umrah',
  'Hajj',
  'Ziyarat',
  'Family or group travel',
  'Other travel enquiry',
]
const siteOrigin = Deno.env.get('SITE_ORIGIN')

const corsHeaders = {
  'Access-Control-Allow-Origin': siteOrigin ?? 'null',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

function jsonResponse(body: Record<string, string>, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

Deno.serve(async (request) => {
  if (!siteOrigin) {
    console.error('SITE_ORIGIN must be configured.')
    return jsonResponse({ error: 'Email delivery is not configured.' }, 500)
  }

  if (request.headers.get('origin') !== siteOrigin) {
    return jsonResponse({ error: 'Origin not allowed.' }, 403)
  }

  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed.' }, 405)
  }

  const resendApiKey = Deno.env.get('RESEND_API_KEY')
  const fromEmail = Deno.env.get('RESEND_FROM_EMAIL')

  if (!resendApiKey || !fromEmail) {
    console.error('RESEND_API_KEY and RESEND_FROM_EMAIL must be configured.')
    return jsonResponse({ error: 'Email delivery is not configured.' }, 500)
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return jsonResponse({ error: 'Invalid JSON body.' }, 400)
  }

  if (!isRecord(payload)) {
    return jsonResponse({ error: 'Invalid enquiry.' }, 400)
  }

  const fullName = payload.full_name
  const contact = payload.contact
  const serviceInterest = payload.service_interest
  const message = payload.message

  if (
    typeof fullName !== 'string' ||
    fullName.trim().length < 1 ||
    fullName.trim().length > 100 ||
    typeof contact !== 'string' ||
    contact.trim().length < 1 ||
    contact.trim().length > 200 ||
    typeof serviceInterest !== 'string' ||
    !allowedServices.includes(serviceInterest) ||
    typeof message !== 'string' ||
    message.length > 2000
  ) {
    return jsonResponse({ error: 'Invalid enquiry fields.' }, 400)
  }

  const emailText = [
    'New enquiry from the Al-Azka Tours & Travel website',
    '',
    `Name: ${fullName.trim()}`,
    `Email or phone: ${contact.trim()}`,
    `Interested in: ${serviceInterest}`,
    '',
    'Message:',
    message.trim() || '(No additional message)',
  ].join('\n')

  let resendResponse: Response
  try {
    resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        subject: 'New website enquiry',
        text: emailText,
      }),
    })
  } catch (error) {
    console.error('Could not reach the email provider.', error)
    return jsonResponse({ error: 'Could not deliver the enquiry email.' }, 502)
  }

  if (!resendResponse.ok) {
    const providerError = await resendResponse.text()
    console.error(`Email provider returned ${resendResponse.status}: ${providerError}`)
    return jsonResponse({ error: 'Could not deliver the enquiry email.' }, 502)
  }

  return jsonResponse({ success: 'Email sent.' }, 200)
})
