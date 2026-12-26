import { useEffect, useState } from 'react';

const KEY = 'ts_consent_v1';

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  if (!visible) return null;

  const choose = (choice: 'accepted' | 'essential') => {
    try {
      localStorage.setItem(KEY, choice);
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  return (
    <div className="ts-consent" role="dialog" aria-label="Preferencias de privacidad">
      <div>
        <strong>Privacidad y anuncios en TuSignificado</strong>
        <p style={{ margin: '6px 0 0', color: '#d6d6cf', lineHeight: 1.45 }}>
          Usamos almacenamiento local para recordar tus filtros y cookies de Google AdSense para mantener este decodificador
          gratuito. Consulta nuestra <a href="/privacidad/" style={{ textDecoration: 'underline', color: '#ffffff' }}>política de privacidad</a>.
        </p>
      </div>
      <div className="ts-consent-actions">
        <button type="button" className="ts-btn-primary" onClick={() => choose('accepted')}>
          Aceptar todo
        </button>
        <button
          type="button"
          className="ts-btn-outline"
          style={{ background: 'transparent', color: '#f5f5f2', borderColor: '#555550' }}
          onClick={() => choose('essential')}
        >
          Solo esenciales
        </button>
      </div>
    </div>
  );
}
