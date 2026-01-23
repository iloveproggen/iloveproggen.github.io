import React, { useEffect, useState } from 'react';
import './Main.css';

function Main() {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'my portfolio';
  const typingSpeed = 50;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, typingSpeed);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="main-content">
      <h2>michelle gerwald</h2>
      <p>{displayedText}<span className="cursor">|</span></p>
    </main>
  );
}

export default Main;
