import 'regenerator-runtime/runtime';
import React, { useState } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

function App() {
  // Estado para la posición (X e Y en porcentaje)
  const [pos, setPos] = useState({ x: 50, y: 50 });

  // Definición de los comandos de voz
  const commands = [
    {
      command: 'arriba',
      callback: () => setPos(prev => ({ ...prev, y: Math.max(0, prev.y - 10) }))
    },
    {
      command: 'abajo',
      callback: () => setPos(prev => ({ ...prev, y: Math.min(90, prev.y + 10) }))
    },
    {
      command: 'izquierda',
      callback: () => setPos(prev => ({ ...prev, x: Math.max(0, prev.x - 10) }))
    },
    {
      command: 'derecha',
      callback: () => setPos(prev => ({ ...prev, x: Math.min(95, prev.x + 10) }))
    },
    {
      command: 'centro',
      callback: () => setPos({ x: 50, y: 50 })
    },
    {
      command: 'borrar',
      callback: ({ resetTranscript }) => resetTranscript()
    }
  ];

  const { transcript, browserSupportsSpeechRecognition, listening } = useSpeechRecognition({ commands });

  if (!browserSupportsSpeechRecognition) {
    return <span>Tu navegador no soporta el reconocimiento de voz.</span>;
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', textAlign: 'center', padding: '20px' }}>
      <h1>Tarea 2: Interfaz por Comandos de Voz</h1>
      <p>Estado del micro: <b>{listening ? 'Escuchando...' : 'Apagado'}</b></p>
      
      <div style={{ margin: '20px' }}>
        <button onClick={() => SpeechRecognition.startListening({ continuous: true, language: 'es-ES' })}>
          Iniciar micro
        </button>
        <button onClick={SpeechRecognition.stopListening}>Detener micro</button>
      </div>

      <p>Has dicho: <i>{transcript || " "}</i></p>

      {/* Escenario de movimiento */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '500px',
        backgroundColor: '#e0e0e0',
        border: '2px solid #333',
        borderRadius: '15px',
        overflow: 'hidden'
      }}>
        {/* El círculo que se mueve */}
        <div style={{
          position: 'absolute',
          top: `${pos.y}%`,
          left: `${pos.x}%`,
          width: '70px',
          height: '70px',
          backgroundColor: '#ff5722',
          borderRadius: '50%',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
        }} />
      </div>
    </div>
  );
}

export default App;