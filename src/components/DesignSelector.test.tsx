import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import type { DesignId } from '../themes/themeRegistry';
import { DesignSelector } from './DesignSelector';

function ControlledSelector({ initial = 'aurora' }: { initial?: DesignId }) {
  const [value, setValue] = useState<DesignId>(initial);
  return <DesignSelector value={value} onChange={setValue} />;
}

describe('DesignSelector', () => {
  it('shows the three designs as a labelled group of native radios', () => {
    render(<DesignSelector value="aurora" onChange={() => {}} />);

    const group = screen.getByRole('group', { name: 'Elige un diseño' });
    expect(group).toBeInTheDocument();

    const radios = screen.getAllByRole('radio');
    expect(radios).toHaveLength(3);
    expect(screen.getByRole('radio', { name: 'Aurora' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Bosque' })).not.toBeChecked();
    expect(screen.getByRole('radio', { name: 'Neón' })).not.toBeChecked();
  });

  it('describes what each design looks like', () => {
    render(<DesignSelector value="aurora" onChange={() => {}} />);

    expect(screen.getByRole('radio', { name: 'Bosque' })).toHaveAccessibleDescription(
      'Verdes profundos, dorados y adornos clásicos.',
    );
  });

  it('reports the chosen design when an option is clicked', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<DesignSelector value="aurora" onChange={onChange} />);

    await user.click(screen.getByText('Neón'));

    expect(onChange).toHaveBeenCalledWith('neon');
  });

  it('can be operated with the keyboard', async () => {
    const user = userEvent.setup();
    render(<ControlledSelector />);

    await user.tab();
    expect(screen.getByRole('radio', { name: 'Aurora' })).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: 'Bosque' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Bosque' })).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('radio', { name: 'Neón' })).toBeChecked();
  });
});
