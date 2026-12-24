import { useEffect, useState } from 'react';

export function useTypewriter(text = '', speed = 28, active = true) {
  const [displayed, setDisplayed] = useState('');
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (!active) {
      setDisplayed('');
      setIsDone(false);
      return;
    }

    let index = 0;
    setDisplayed('');
    setIsDone(false);

    const timer = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(timer);
        setIsDone(true);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, active]);

  return { displayed, isDone };
}

