import { useId } from 'react';
import { DESIGN_IDS, themeRegistry, type DesignId } from '../themes/themeRegistry';

interface DesignSelectorProps {
  value: DesignId;
  onChange: (designId: DesignId) => void;
}

export function DesignSelector({ value, onChange }: DesignSelectorProps) {
  const groupName = useId();

  return (
    <fieldset className="design-selector">
      <legend className="field-legend">Elige un diseño</legend>
      <div className="design-selector__options">
        {DESIGN_IDS.map((id) => {
          const theme = themeRegistry[id];
          const nameId = `${groupName}-${id}-name`;
          const descriptionId = `${groupName}-${id}-description`;

          return (
            <label key={id} className="design-option">
              <input
                className="design-option__radio"
                type="radio"
                name={groupName}
                value={id}
                checked={value === id}
                onChange={() => onChange(id)}
                aria-labelledby={nameId}
                aria-describedby={descriptionId}
              />
              <span className="design-option__swatch" data-theme={id} aria-hidden="true">
                <span className="design-option__dot" />
                <span className="design-option__dot" />
                <span className="design-option__dot" />
              </span>
              <span className="design-option__text">
                <span id={nameId} className="design-option__name">
                  {theme.name}
                </span>
                <span id={descriptionId} className="design-option__description">
                  {theme.description}
                </span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
