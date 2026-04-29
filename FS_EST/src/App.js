import React, { useState } from 'react';

function Child(props) {
  return (
    <div>
      <h2>Child Component</h2>
      <p>Message: {props.message}</p>
    </div>
  );
}

export default function App() {
  const [msg, setMsg] = useState('Hello Child');

  return (
    <div>
      <h1>Parent Component</h1>
      <button onClick={() => setMsg('Message Updated!')}>
        Change Message
      </button>

      <Child message={msg} />
    </div>
  );
}
