'use client';

import { useEffect, useState, useRef } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  triggerOnView?: boolean;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

export default function ScrambleText({
  text,
  className = '',
  speed = 30,
  delay = 0,
  triggerOnView = true,
}: ScrambleTextProps) {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(!triggerOnView);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!triggerOnView) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [triggerOnView]);

  useEffect(() => {
    if (!started) return;

    const timeout = setTimeout(() => {
      let current = 0;
      const finalText = text;

      const interval = setInterval(() => {
        if (current >= finalText.length) {
          clearInterval(interval);
          setDisplayed(finalText);
          return;
        }

        let result = '';
        for (let i = 0; i < finalText.length; i++) {
          if (i < current) {
            result += finalText[i];
          } else if (i === current) {
            result += CHARS[Math.floor(Math.random() * CHARS.length)];
          } else {
            result += ' ';
          }
        }
        setDisplayed(result);
        current++;
      }, speed);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [started, text, speed, delay]);

  return (
    <span ref={ref} className={className}>
      {displayed || '\u00A0'}
    </span>
  );
}
