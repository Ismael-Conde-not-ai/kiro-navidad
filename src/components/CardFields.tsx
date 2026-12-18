import { useId } from 'react';
import { MESSAGE_MAX_LENGTH, RECIPIENT_MAX_LENGTH } from '../state/cardState';

interface CardFieldsProps {
  recipient: string;
  message: string;
  onRecipientChange: (recipient: string) => void;
  onMessageChange: (message: string) => void;
}

export function CardFields({
  recipient,
  message,
  onRecipientChange,
  onMessageChange,
}: CardFieldsProps) {
  const id = useId();
  const recipientId = `${id}-recipient`;
  const messageId = `${id}-message`;

  return (
    <fieldset className="card-fields">
      <legend className="field-legend">Escribe tu saludo</legend>

      <div className="field">
        <label className="field__label" htmlFor={recipientId}>
          Destinatario
        </label>
        <input
          id={recipientId}
          className="field__control"
          type="text"
          value={recipient}
          maxLength={RECIPIENT_MAX_LENGTH}
          autoComplete="off"
          placeholder="Por ejemplo, Querida abuela"
          aria-describedby={`${recipientId}-count`}
          onChange={(event) => onRecipientChange(event.target.value)}
        />
        <p id={`${recipientId}-count`} className="field__counter">
          {recipient.length}/{RECIPIENT_MAX_LENGTH} caracteres
        </p>
      </div>

      <div className="field">
        <label className="field__label" htmlFor={messageId}>
          Mensaje
        </label>
        <textarea
          id={messageId}
          className="field__control field__control--multiline"
          value={message}
          maxLength={MESSAGE_MAX_LENGTH}
          rows={6}
          placeholder="Escribe aquí tus mejores deseos…"
          aria-describedby={`${messageId}-count`}
          onChange={(event) => onMessageChange(event.target.value)}
        />
        <p id={`${messageId}-count`} className="field__counter">
          {message.length}/{MESSAGE_MAX_LENGTH} caracteres
        </p>
      </div>
    </fieldset>
  );
}
