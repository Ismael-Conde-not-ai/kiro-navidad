import type { FormEvent } from 'react';
import type { CardState } from '../state/cardState';
import type { DesignId } from '../themes/themeRegistry';
import { CardFields } from './CardFields';
import { DesignSelector } from './DesignSelector';

interface CardConfiguratorProps {
  state: CardState;
  onDesignChange: (designId: DesignId) => void;
  onRecipientChange: (recipient: string) => void;
  onMessageChange: (message: string) => void;
}

// Changes apply as the user types; pressing Enter must not submit or reload the page.
function preventSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
}

export function CardConfigurator({
  state,
  onDesignChange,
  onRecipientChange,
  onMessageChange,
}: CardConfiguratorProps) {
  return (
    <section className="panel configurator" aria-labelledby="configurator-title">
      <h2 id="configurator-title" className="panel__title">
        Personaliza tu tarjeta
      </h2>
      <form className="configurator__form" onSubmit={preventSubmit}>
        <DesignSelector value={state.designId} onChange={onDesignChange} />
        <CardFields
          recipient={state.recipient}
          message={state.message}
          onRecipientChange={onRecipientChange}
          onMessageChange={onMessageChange}
        />
      </form>
    </section>
  );
}
