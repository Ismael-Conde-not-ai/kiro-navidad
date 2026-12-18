import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('starts with Aurora and the fallback texts', () => {
    render(<App />);

    expect(screen.getByRole('radio', { name: 'Aurora' })).toBeChecked();
    expect(screen.getByRole('article', { name: 'Tarjeta con diseño Aurora' })).toHaveTextContent(
      'Para ti¡Feliz Navidad!',
    );
  });

  it('updates the preview while typing and keeps the texts when the design changes', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Destinatario'), 'Ana');
    await user.type(screen.getByLabelText('Mensaje'), 'Felices fiestas{Enter}y próspero año');

    const preview = screen.getByRole('article');
    expect(screen.getByRole('heading', { level: 3, name: 'Ana' })).toBeInTheDocument();
    expect(preview).toHaveTextContent('Felices fiestas y próspero año');

    await user.click(screen.getByRole('radio', { name: 'Bosque' }));

    expect(screen.getByRole('article', { name: 'Tarjeta con diseño Bosque' })).toBeInTheDocument();
    expect(screen.getByLabelText('Destinatario')).toHaveValue('Ana');
    expect(screen.getByLabelText('Mensaje')).toHaveValue('Felices fiestas\ny próspero año');
    expect(screen.getByRole('heading', { level: 3, name: 'Ana' })).toBeInTheDocument();
  });

  it('pressing Enter in the recipient field does not submit the form', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Destinatario'), 'Ana{Enter}');

    expect(screen.getByLabelText('Destinatario')).toHaveValue('Ana');
  });

  it('restores the card after the app is opened again', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    await user.click(screen.getByRole('radio', { name: 'Neón' }));
    await user.type(screen.getByLabelText('Destinatario'), 'Leo');
    unmount();

    render(<App />);

    expect(screen.getByRole('radio', { name: 'Neón' })).toBeChecked();
    expect(screen.getByLabelText('Destinatario')).toHaveValue('Leo');
  });
});
