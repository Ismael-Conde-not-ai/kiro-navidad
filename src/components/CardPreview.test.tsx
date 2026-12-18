import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CardPreview } from './CardPreview';

describe('CardPreview', () => {
  it('shows the fallback texts when the fields are empty', () => {
    render(<CardPreview state={{ designId: 'aurora', recipient: '', message: '' }} />);

    const card = screen.getByRole('article', { name: 'Tarjeta con diseño Aurora' });
    expect(card).toHaveTextContent('Para ti');
    expect(card).toHaveTextContent('¡Feliz Navidad!');
  });

  it('shows the recipient and message with the chosen design', () => {
    render(
      <CardPreview
        state={{ designId: 'neon', recipient: 'Querida abuela', message: 'Te quiero' }}
      />,
    );

    const card = screen.getByRole('article', { name: 'Tarjeta con diseño Neón' });
    expect(screen.getByRole('heading', { level: 3, name: 'Querida abuela' })).toBeInTheDocument();
    expect(card).toHaveTextContent('Te quiero');
    expect(card).not.toHaveTextContent('Para ti');
  });

  it('keeps line breaks as text instead of markup', () => {
    render(
      <CardPreview
        state={{ designId: 'bosque', recipient: 'Ana', message: 'Línea 1\nLínea 2\n<b>3</b>' }}
      />,
    );

    const message = screen.getByText(/Línea 1/);
    expect(message.textContent).toBe('Línea 1\nLínea 2\n<b>3</b>');
    expect(message.querySelector('b, br')).toBeNull();
  });

  it('hides the decoration from assistive technologies', () => {
    render(<CardPreview state={{ designId: 'aurora', recipient: '', message: '' }} />);

    const card = screen.getByRole('article');
    for (const svg of card.querySelectorAll('svg')) {
      expect(svg.closest('[aria-hidden="true"]')).not.toBeNull();
    }
  });
});
