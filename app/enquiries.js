const email = process.env.SSAB_ENQUIRY_EMAIL?.trim();
const phone = process.env.SSAB_ENQUIRY_PHONE?.trim();
const dial = phone?.replace(/[\s().-]/g, '');

const emailAddress = email && /^[^\s@?#]+@[^\s@?#]+\.[^\s@?#]+$/.test(email)
  ? 'mailto:' + encodeURIComponent(email).replace('%40', '@') : null;

export const enquiryEmail = emailAddress ? { label: email, href: emailAddress } : null;
export const enquiryPhone = dial && /^\+[1-9][0-9]{6,14}$/.test(dial)
  ? { label: phone, href: 'tel:' + dial } : null;

export function enquiryLink(product) {
  if (!enquiryEmail) return '/contact/#business-enquiries';

  const subject = product ? `Private-label enquiry — ${product}` : 'Private-label sourcing enquiry';
  const body = [
    'Company:',
    `Product category: ${product ?? ''}`,
    'Target market:',
    'Expected order volume:',
    'Target launch date:',
    'Product requirements:',
  ].join('\r\n');

  return `${enquiryEmail.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
