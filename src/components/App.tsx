import { useCardState } from '../state/useCardState';
import { CardConfigurator } from './CardConfigurator';
import { CardPreview } from './CardPreview';

export function App() {
  const { state, setDesignId, setRecipient, setMessage } = useCardState();

  return (
    <div className="app-shell" data-theme={state.designId}>
      <header className="app-header">
        <p className="app-header__eyebrow">Tarjetas navideñas</p>
        <h1 className="app-header__title">Crea tu tarjeta de Navidad</h1>
        <p className="app-header__lead">
          Elige un diseño, escribe a quién va dirigida y tu mensaje. La vista previa se actualiza al
          instante y todo se guarda solo en este dispositivo.
        </p>
      </header>
      <main className="layout">
        <CardConfigurator
          state={state}
          onDesignChange={setDesignId}
          onRecipientChange={setRecipient}
          onMessageChange={setMessage}
        />
        <CardPreview state={state} />
      </main>
    </div>
  );
}
