'use client'

import { useState } from 'react';

const Counter = ({ title = 'Counter' }) => {
  const [count, setCountCanBeAnyName] = useState(0);

  const increment = () => {
    setCountCanBeAnyName(count + 1);
  };

  const decrement = () => {
    setCountCanBeAnyName(count - 1);
  };

  return (
    <div className="counter">
      <h2>{title}</h2>
      <div className="counter-controls">
        <button onClick={decrement}>-</button>
        <span>{count}</span>
        <button onClick={increment}>+</button>
      </div>
    </div>
  );
};

export default Counter;
