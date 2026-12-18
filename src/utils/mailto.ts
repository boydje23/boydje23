export const CONTACT_EMAIL = 'eboyd.jason@gmail.com';

export interface ContactFields {
  name: string;
  email: string;
  message: string;
}

// mailto: needs percent-encoding (RFC 6068). encodeURIComponent turns spaces
// into %20 rather than "+", which some mail clients would show literally.
// Line breaks are sent as CRLF (%0D%0A), as the RFC asks.
export const buildMailtoUrl = ({ name, email, message }: ContactFields): string => {
  const trimmedName = name.trim();
  const subject = trimmedName ? `Portfolio contact from ${trimmedName}` : 'Portfolio contact';
  const body = [message.trim(), '', `— ${trimmedName}`, email.trim()]
    .join('\n')
    .replace(/\r?\n/g, '\r\n');

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

// Kept separate so tests can replace it: jsdom cannot follow a mailto: link.
export const openMailto = (url: string) => {
  window.location.href = url;
};
