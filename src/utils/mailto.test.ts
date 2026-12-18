import { buildMailtoUrl, CONTACT_EMAIL } from './mailto';

const parse = (url: string) => {
  const [address, query] = url.replace(/^mailto:/, '').split('?');
  const params = Object.fromEntries(
    query.split('&').map((pair) => {
      const [key, value] = pair.split('=');
      return [key, decodeURIComponent(value)];
    })
  );
  return { address, ...params } as { address: string; subject: string; body: string };
};

test('addresses the email to Jason and fills subject and body', () => {
  const url = buildMailtoUrl({ name: 'Ada Lovelace', email: 'ada@example.com', message: 'Hello!' });
  const { address, subject, body } = parse(url);

  expect(address).toBe(CONTACT_EMAIL);
  expect(subject).toBe('Portfolio contact from Ada Lovelace');
  expect(body).toBe('Hello!\r\n\r\n— Ada Lovelace\r\nada@example.com');
});

test('encodes characters that would otherwise break the link', () => {
  const message = 'Q&A? 50% off = great #deal\nLine two + more';
  const url = buildMailtoUrl({ name: 'Zoë & Co', email: 'z+tag@example.com', message });

  // Nothing unescaped that a mail client would treat as a separator.
  const query = url.split('?')[1];
  expect(query.split('&')).toHaveLength(2);
  expect(url).not.toMatch(/[ #\n]/);
  // Spaces are %20, never "+", which some mail clients show literally.
  expect(url).toContain('%20');
  expect(url).not.toMatch(/\+/);

  const { subject, body } = parse(url);
  expect(subject).toBe('Portfolio contact from Zoë & Co');
  expect(body).toBe('Q&A? 50% off = great #deal\r\nLine two + more\r\n\r\n— Zoë & Co\r\nz+tag@example.com');
});

test('trims stray whitespace', () => {
  const { subject, body } = parse(
    buildMailtoUrl({ name: '  Sam  ', email: ' sam@example.com ', message: '\n Hi \n' })
  );
  expect(subject).toBe('Portfolio contact from Sam');
  expect(body).toBe('Hi\r\n\r\n— Sam\r\nsam@example.com');
});
