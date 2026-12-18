import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const renderAt = (path: string) => {
  window.location.hash = `#${path}`;
  return render(<App />);
};

const pageHeading = () => screen.getByRole('heading', { level: 1 });

describe('pages', () => {
  test.each([
    ['/', /hi, i'm jason/i],
    ['/about', /about me/i],
    ['/experience', /^experience$/i],
    ['/projects', /^projects$/i],
    ['/contact', /^contact$/i],
  ])('%s renders its page', (path, heading) => {
    renderAt(path);
    expect(pageHeading()).toHaveTextContent(heading);
  });

  test('every page shows the navbar and footer', () => {
    renderAt('/projects');
    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toHaveTextContent(/jason boyd/i);
  });
});

describe('navigation', () => {
  test('navbar links switch pages and mark the current one', () => {
    renderAt('/');
    const nav = screen.getByRole('navigation');

    for (const label of ['About', 'Experience', 'Projects', 'Contact', 'Home']) {
      const link = Array.from(nav.querySelectorAll('a')).find((a) => a.textContent === label)!;
      userEvent.click(link);
      expect(link).toHaveClass('active');
    }
    expect(pageHeading()).toHaveTextContent(/hi, i'm jason/i);
  });

  test('home page buttons lead to projects and contact', () => {
    renderAt('/');
    userEvent.click(screen.getByRole('link', { name: /view my work/i }));
    expect(pageHeading()).toHaveTextContent(/^projects$/i);

    renderAt('/');
    userEvent.click(screen.getAllByRole('link', { name: /get in touch/i })[0]);
    expect(screen.getAllByRole('heading', { level: 1 }).at(-1)).toHaveTextContent(/^contact$/i);
  });

  test('theme toggle switches between dark and light', () => {
    renderAt('/');
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    userEvent.click(screen.getByRole('button', { name: /toggle theme/i }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });
});

describe('scroll position', () => {
  const setScrollY = (y: number) => {
    Object.defineProperty(window, 'scrollY', { value: y, configurable: true });
    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });
  };

  afterEach(() => setScrollY(0));

  test('a new page opens at the top, without smooth scrolling', () => {
    renderAt('/');
    setScrollY(900);
    (window.scrollTo as jest.Mock).mockClear();

    userEvent.click(screen.getByRole('link', { name: /view my work/i }));

    // 'instant' overrides the `scroll-behavior: smooth` set in index.css.
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' });
  });

  test('going back returns to where the visitor was', async () => {
    renderAt('/');
    setScrollY(900);
    userEvent.click(screen.getByRole('link', { name: /view my work/i }));
    expect(pageHeading()).toHaveTextContent(/^projects$/i);
    (window.scrollTo as jest.Mock).mockClear();

    act(() => window.history.back());

    await waitFor(() => expect(pageHeading()).toHaveTextContent(/hi, i'm jason/i));
    expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 900, left: 0, behavior: 'instant' });
  });
});
