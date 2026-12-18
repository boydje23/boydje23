import { render, screen } from '@testing-library/react';
import Card from './Card';

const base = { title: 'Example', description: 'Does a thing.', tags: ['React'] };

test('a card without an image or demo shows only the GitHub link', () => {
  const { container } = render(<Card {...base} link="https://github.com/x/y" linkText="View on GitHub" />);

  expect(container.querySelector('img')).toBeNull();
  expect(screen.getAllByRole('link')).toHaveLength(1);
  expect(screen.getByRole('link', { name: /view on github/i })).toHaveAttribute('href', 'https://github.com/x/y');
});

test('a card can show a screenshot and a live demo link', () => {
  render(
    <Card
      {...base}
      image={{ src: '/images/projects/example.png', alt: 'Example app home screen' }}
      demoLink="https://example.com"
      link="https://github.com/x/y"
      linkText="View on GitHub"
    />
  );

  const img = screen.getByRole('img', { name: 'Example app home screen' });
  expect(img).toHaveAttribute('src', '/images/projects/example.png');
  expect(img).toHaveAttribute('loading', 'lazy');

  const demo = screen.getByRole('link', { name: /live demo/i });
  expect(demo).toHaveAttribute('href', 'https://example.com');
  expect(demo).toHaveAttribute('rel', 'noopener noreferrer');
});
