import { useState, useEffect } from 'react';
import EstampillaItem from '../../components/Estampilla';
import { DIBUJOS_PERSONAJE_01 } from './personaje01.js';
import './personaje01.css';

export default function Personaje01({ lienzoRef, recortes, resetKey }) {
  const [ordenDibujos, setOrdenDibujos] = useState(
    DIBUJOS_PERSONAJE_01.map((d) => d.id)
  );

  useEffect(() => {
    setOrdenDibujos(DIBUJOS_PERSONAJE_01.map((d) => d.id));
  }, [resetKey]);

  const traerAlFrente = (id) => {
    setOrdenDibujos((prev) => [...prev.filter((item) => item !== id), id]);
  };

  return (
    <>
      {DIBUJOS_PERSONAJE_01.map((dibujo) => {
        const zIndex = ordenDibujos.indexOf(dibujo.id) + 10;
        return (
          <EstampillaItem
            key={`${dibujo.id}-${resetKey}`}
            dibujo={dibujo}
            srcFinal={recortes[dibujo.archivo]}
            zIndex={zIndex}
            lienzoRef={lienzoRef}
            onFrente={traerAlFrente}
          />
        );
      })}
    </>
  );
}