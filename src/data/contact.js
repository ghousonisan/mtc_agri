export const CONTACT = {
  name: 'Mother Terasa College of Agriculture',
  affiliation: '(Affiliated to Tamil Nadu Agricultural University)',
  address: 'Mettusalai, Illupur (Po), Pudukkottai, Tamil Nadu - 622102.',
  email: 'deanmtca@tnau.ac.in',
  phones: ['+91 94433 72141', '+91 94423 62856', '+91 93452 55406'],
  mapQuery: 'Mother Teresa Group of Institutions, Mettusalai, Illupur, Pudukkottai, Tamil Nadu 622102',
}

// Form submissions go through Web3Forms (https://web3forms.com), which emails them to the inbox the
// access key was created for. The key is public by design and lives in VITE_WEB3FORMS_KEY in .env.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

// Resolves when Web3Forms confirms the email was sent; rejects on a network error or a refused submission.
export async function submitForm(subject, fields) {
  if (!WEB3FORMS_KEY) throw new Error('VITE_WEB3FORMS_KEY is not set')

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject,
      from_name: 'MTCA Website',
      ...Object.fromEntries(Object.entries(fields).filter(([, v]) => v)),
    }),
  })
  const result = await res.json().catch(() => ({}))
  if (!res.ok || !result.success) throw new Error(result.message || `Web3Forms responded ${res.status}`)
}
