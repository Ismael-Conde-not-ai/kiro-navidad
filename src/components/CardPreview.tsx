import { getDisplayText, type CardState } from '../state/cardState';
import { themeRegistry } from '../themes/themeRegistry';
import { CardOrnaments } from './CardOrnaments';

export const CARD_EYEBROW = 'Felices fiestas';

interface CardPreviewProps {
  state: CardState;
}

export function CardPreview({ state }: CardPreviewProps) {
  const theme = themeRegistry[state.designId];
  const { recipient, message } = getDisplayText(state);

  return (
    <section className="panel preview" aria-labelledby="preview-title">
      <h2 id="preview-title" className="panel__title">
        Vista previa
      </h2>
      <div className="card-frame">
        <article
          className="card"
          data-theme={theme.id}
          aria-label={`Tarjeta con diseño ${theme.name}`}
        >
          <CardOrnaments />
          <div className="card__content">
            <p className="card__eyebrow">{CARD_EYEBROW}</p>
            <h3 className="card__recipient">{recipient}</h3>
            <p className="card__message">{message}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
