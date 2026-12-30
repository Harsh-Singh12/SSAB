'use client';

import { useRef } from 'react';
import { contacts, enquiryLink } from '../enquiries';

export default function ProductEnquiry({ product: { id, name, description, brief }, upcoming }) {
  const dialog = useRef(null);
  return <>
    <button className="button enquire" aria-haspopup="dialog" aria-label={(upcoming ? 'Ask about availability of ' : 'Enquire now about ') + name}
      onClick={() => dialog.current.showModal()}>{upcoming ? 'Ask about availability' : 'Enquire now'} <span aria-hidden="true">→</span></button>
    <dialog ref={dialog} className="product-dialog" aria-labelledby={id + '-title'}>
      <form method="dialog"><button aria-label="Close enquiry">×</button></form>
      <p className="label">{upcoming ? 'Upcoming product' : 'Product enquiry'}</p>
      <h2 id={id + '-title'}>{name}</h2>
      <p>{description}</p>
      <p><strong>What to share</strong><br />Your {brief}</p>
      {contacts.map(({ name: person, email, phone }) => (
        <div className="enquiry-contact" key={email}>
          <strong>{person}</strong>
          <a className="text-link" href={'tel:' + phone.replaceAll(' ', '')}>{phone}</a>
          <a className="button" aria-label={'Email ' + person + ' about ' + name}
            href={enquiryLink(email, upcoming ? name + ' (availability)' : name, brief)}>Email ↗</a>
        </div>
      ))}
    </dialog>
  </>;
}
