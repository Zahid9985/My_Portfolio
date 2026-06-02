import * as React from 'react';
import { useEffect, useState } from 'react';

export interface TypewriterProps {
  text: string | string[];
  speed?: number;
  cursor?: string;
  loop?: boolean;
  deleteSpeed?: number;
  delay?: number;
  startDelay?: number;
  className?: string;
}

export function Typewriter({
  text,
  speed = 100,
  cursor = '|',
  loop = false,
  deleteSpeed = 50,
  delay = 1500,
  startDelay = 300,
  className,
}: TypewriterProps) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [textArrayIndex, setTextArrayIndex] = useState(0);

  const textArray = Array.isArray(text) ? text : [text];
  const currentText = textArray[textArrayIndex] || '';

  useEffect(() => {
    if (!currentText) return;

    const timeoutDuration =
      !isDeleting && currentIndex === 0 ? startDelay : isDeleting ? deleteSpeed : speed;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const nextIndex = currentIndex + 1;
        setDisplayText(currentText.slice(0, nextIndex));

        if (currentIndex < currentText.length) {
          setCurrentIndex(nextIndex);
        } else if (loop) {
          setIsDeleting(true);
        }
      } else {
        const nextIndex = Math.max(currentIndex - 1, 0);
        setDisplayText(currentText.slice(0, nextIndex));

        if (nextIndex > 0) {
          setCurrentIndex(nextIndex);
        } else {
          setIsDeleting(false);
          setTextArrayIndex((prev) => (prev + 1) % textArray.length);
        }
      }
    }, !isDeleting && currentIndex >= currentText.length && loop ? delay : timeoutDuration);

    return () => clearTimeout(timeout);
  }, [
    currentIndex,
    isDeleting,
    currentText,
    loop,
    speed,
    deleteSpeed,
    delay,
    startDelay,
    textArray.length,
  ]);

  return (
    <span className={className}>
      {displayText}
      <span className="typewriter-cursor">{cursor}</span>
    </span>
  );
}
