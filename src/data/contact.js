export const CONTACT = {
  name: 'Mother Terasa College of Agriculture',
  affiliation: '(Affiliated to Tamil Nadu Agricultural University)',
  address: 'Mettusalai, Illupur (Po), Pudukkottai, Tamil Nadu - 622102.',
  email: 'deanmtca@tnau.ac.in',
  phones: ['+91 94433 72141', '+91 94423 62856', '+91 93452 55406'],
  mapQuery: 'Mother Teresa Group of Institutions, Mettusalai, Illupur, Pudukkottai, Tamil Nadu 622102',
}

// No backend is wired up yet: form submissions open the visitor's mail client addressed to the college.
export function mailtoHref(subject, fields) {
  const body = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
