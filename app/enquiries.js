export const contacts = [
  { name: 'N. Khandelwal', email: 'n.khandelwal@ssabapp.com', phone: '+91 97207 06699' },
  { name: 'Mr. Vippan', email: 'vippan.r@ssabapp.com', phone: '+91 99585 87456' },
];

export function enquiryLink(email, product, brief) {
  const subject = product ? `Private-label enquiry — ${product}` : 'Private-label sourcing enquiry';
  const body = [
    'Company:',
    `Product category: ${product ?? ''}`,
    'Target market:',
    'Expected order volume:',
    'Target launch date:',
    brief ? 'Product requirements (' + brief.replace(/\.$/, '') + '):' : 'Product requirements:',
  ].join('\r\n');

  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
