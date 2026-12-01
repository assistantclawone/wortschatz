/* Signierte Zugangscodes (Renato 01.12.2026).
   Der private Schluessel liegt NUR auf dem Host (secrets/wortschatz-codes-private.pem).
   Die App prueft die Signatur mit dem oeffentlichen Schluessel — kein Backend, kein Stripe. */

export type CodePlan = 'pro' | 'all'

export interface CodePayload {
  v: 1
  exp: string       // ISO-Datum
  plan: CodePlan
  seats?: number
}

const PUBLIC_KEY_B64 = 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAtQlvYxwBjHAdeaCb9aX87BQu+s4fbayHSc3pl6EZHFg3Bp217miBj2rwLekdFGeDXnnaNPhZb6VeItJ1/laG1/VZZ1DBm/ll8Dy2jH0rcag5ElnKxHZvS44bnQJFg6r4pAKuR9kkQTBlBKD1rTZW7u3ZvLG1c+XT3WEp1fCcdLagr7rRcFKbKibTJNl27ctgDi+xRZD5IYUvxBNpokKsgY8K0OPiK7Wea5ZikJhHFFQzUVvdrA0J8EUNA81nPwI4Huy/cPfNZheXN0zH4wYvGZsh66m2jpdBUDOcb+ikEDpXoQMPYWhc+uW0U4WE/Ym63eAQl353dEYOW10CsxoY3QIDAQAB'

function b64urlToBytes(s: string): Uint8Array {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)
  const bin = atob(b64)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

async function importPublicKey(): Promise<CryptoKey> {
  const der = b64urlToBytes(PUBLIC_KEY_B64)
  return crypto.subtle.importKey(
    'spki', der.buffer as ArrayBuffer,
    { name: 'RSA-PSS', hash: 'SHA-256' }, false, ['verify'],
  )
}

export async function verifyCode(code: string): Promise<CodePayload | null> {
  // Trennzeichen ist der Punkt: Base64url enthaelt selbst Bindestriche.
  const parts = code.trim().split('.')
  if (parts.length !== 3 || parts[0].toUpperCase() !== 'WS') return null
  try {
    const payloadBin = b64urlToBytes(parts[1])
    const sig = b64urlToBytes(parts[2])
    const key = await importPublicKey()
    const ok = await crypto.subtle.verify(
      { name: 'RSA-PSS', saltLength: 32 }, key, sig.buffer as ArrayBuffer, payloadBin.buffer as ArrayBuffer,
    )
    if (!ok) return null
    const payload = JSON.parse(new TextDecoder().decode(payloadBin)) as CodePayload
    if (payload.v !== 1 || !payload.exp) return null
    if (new Date(payload.exp) < new Date()) return null
    return payload
  } catch {
    return null
  }
}
