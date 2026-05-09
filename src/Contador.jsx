import React, { useState } from 'react';

const Contador = () => {
  const [count, setCount] = useState(0);

  const incrementarContador = () => {
    setCount(count + 1);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Contador: {count}</h1>
      <button 
        onClick={incrementarContador}
        style={{ padding: '10px 20px', cursor: 'pointer' }}
      >
        Clique aqui
      </button>
    </div>
  );
};

export default Contador;