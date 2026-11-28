/* Email capture endpoint for "Save your progress".
 *
 * Vercel serverless function. It validates and forwards each signup to a
 * webhook you control, so the list lives in your Formspree / Supabase /
 * Google Sheet account rather than in this repository.
 *
 * Set one of these environment variables in the Vercel project:
 *   SUBSCRIBE_WEBHOOK_URL  (preferred, any endpoint that accepts JSON POST)
 *   SUBSCRIBE_ENDPOINT     (alias)
 *
 * With no variable set the function answers 503 not_configured and the UI
 * offers a prefilled email instead, so no signup is silently lost.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'method_not_allowed' })
    return
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body || '{}')
    } catch {
      body = {}
    }
  }
  body = body || {}

  const email = String(body.email || '').trim().toLowerCase()
  if (!EMAIL.test(email) || email.length > 254) {
    res.status(400).json({ ok: false, error: 'invalid_email' })
    return
  }
  if (body.consent !== true) {
    res.status(400).json({ ok: false, error: 'consent_required' })
    return
  }

  const endpoint = process.env.SUBSCRIBE_WEBHOOK_URL || process.env.SUBSCRIBE_ENDPOINT
  if (!endpoint) {
    res.status(503).json({ ok: false, error: 'not_configured' })
    return
  }

  try {
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        email,
        consent: true,
        source: String(body.source || 'lets-conserve'),
        list: 'lets-conserve-progress',
        submittedAt: new Date().toISOString(),
      }),
    })
    if (!upstream.ok) {
      res.status(502).json({ ok: false, error: 'upstream_failed' })
      return
    }
    res.status(200).json({ ok: true })
  } catch {
    res.status(502).json({ ok: false, error: 'upstream_unreachable' })
  }
}
