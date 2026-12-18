import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CardFields } from './CardFields';

function renderFields(props: Partial<Parameters<typeof CardFields>[0]> = {}) {
  const handlers = { onRecipientChange: vi.fn(), onMessageChange: vi.fn() };
  render(<CardFields recipient="" message="" {...handlers} {...props} />);
  return handlers;
}

describe('CardFields', () => {
  it('labels both fields and limits them to 60 and 500 characters', () => {
    renderFields();

    const recipient = screen.getByLabelText('Destinatario');
    const message = screen.getByLabelText('Mensaje');

    expect(recipient).toHaveAttribute('maxLength', '60');
    expect(message).toHaveAttribute('maxLength', '500');
    expect(message.tagName).toBe('TEXTAREA');
  });

  it('shows how many characters have been used', () => {
    renderFields({ recipient: 'Ana', message: 'Hola' });

    expect(screen.getByLabelText('Destinatario')).toHaveAccessibleDescription('3/60 caracteres');
    expect(screen.getByLabelText('Mensaje')).toHaveAccessibleDescription('4/500 caracteres');
  });

  it('reports every change as the user types', async () => {
    const user = userEvent.setup();
    const { onRecipientChange, onMessageChange } = renderFields();

    await user.type(screen.getByLabelText('Destinatario'), 'A');
    await user.type(screen.getByLabelText('Mensaje'), 'B');

    expect(onRecipientChange).toHaveBeenLastCalledWith('A');
    expect(onMessageChange).toHaveBeenLastCalledWith('B');
  });
});
