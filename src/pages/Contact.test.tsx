import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from './Contact';
import { buildMailtoUrl, openMailto } from '../utils/mailto';

jest.mock('../utils/mailto', () => ({
  ...jest.requireActual('../utils/mailto'),
  openMailto: jest.fn(),
}));

const fillForm = () => {
  userEvent.type(screen.getByLabelText(/name/i), 'Ada Lovelace');
  userEvent.type(screen.getByLabelText(/email/i), 'ada@example.com');
  userEvent.type(screen.getByLabelText(/message/i), "Let's talk about a role.");
};

test('submitting opens a pre-filled email draft', () => {
  render(<Contact />);
  fillForm();
  userEvent.click(screen.getByRole('button', { name: /open in email app/i }));

  expect(openMailto).toHaveBeenCalledTimes(1);
  expect(openMailto).toHaveBeenCalledWith(
    buildMailtoUrl({ name: 'Ada Lovelace', email: 'ada@example.com', message: "Let's talk about a role." })
  );
});

test('keeps what the visitor typed and never claims the message was sent', () => {
  render(<Contact />);
  fillForm();
  userEvent.click(screen.getByRole('button', { name: /open in email app/i }));

  expect(screen.getByLabelText(/name/i)).toHaveValue('Ada Lovelace');
  expect(screen.getByLabelText(/email/i)).toHaveValue('ada@example.com');
  expect(screen.getByLabelText(/message/i)).toHaveValue("Let's talk about a role.");
  expect(screen.queryByText(/message sent/i)).not.toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent(/draft ready for you to send/i);
});

test('does not open a draft while required fields are empty', () => {
  render(<Contact />);
  userEvent.click(screen.getByRole('button', { name: /open in email app/i }));
  expect(openMailto).not.toHaveBeenCalled();
});

test('shows the email address as a fallback', () => {
  render(<Contact />);
  const links = screen.getAllByRole('link', { name: 'eboyd.jason@gmail.com' });
  expect(links[0]).toHaveAttribute('href', 'mailto:eboyd.jason@gmail.com');
});
