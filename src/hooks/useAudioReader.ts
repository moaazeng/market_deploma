import { useCallback, useEffect, useRef, useState } from 'react';

export function useAudioReader(lang: 'en' | 'ar') {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const [speakingProgress, setSpeakingProgress] = useState(0); // 0..100
  const [rate, setRate] = useState<number>(1.0);
  const [isSupported, setIsSupported] = useState(false);

  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
      setIsSupported(true);
    }
  }, []);

  // Stop speaking on unmount
  useEffect(() => {
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const stop = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
    setIsPlaying(false);
    setIsPaused(false);
    setSpeakingProgress(0);
  }, []);

  const pause = useCallback(() => {
    if (synthRef.current && isPlaying && !isPaused) {
      synthRef.current.pause();
      setIsPaused(true);
    }
  }, [isPlaying, isPaused]);

  const resume = useCallback(() => {
    if (synthRef.current && isPaused) {
      synthRef.current.resume();
      setIsPaused(false);
    }
  }, [isPaused]);

  const speak = useCallback(
    (textToRead: string, onFinish?: () => void) => {
      if (!synthRef.current || !textToRead.trim()) return;

      synthRef.current.cancel();

      // Clean markdown, symbols, and excessive whitespace
      const clean = textToRead
        .replace(/[#*_`~[\]()]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

      if (!clean) return;

      const utterance = new SpeechSynthesisUtterance(clean);
      utteranceRef.current = utterance;

      // Select voice appropriate for language
      const voices = synthRef.current.getVoices();
      const targetLang = lang === 'ar' ? 'ar' : 'en';
      const matchedVoice = voices.find((v) => v.lang.toLowerCase().startsWith(targetLang));

      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }
      utterance.lang = lang === 'ar' ? 'ar-SA' : 'en-US';
      utterance.rate = rate;
      utterance.pitch = 1.0;

      utterance.onstart = () => {
        setIsPlaying(true);
        setIsPaused(false);
        setCurrentText(clean.slice(0, 140) + '...');
        setSpeakingProgress(5);
      };

      utterance.onboundary = (e) => {
        if (clean.length > 0) {
          const charIndex = e.charIndex || 0;
          const pct = Math.min(100, Math.round((charIndex / clean.length) * 100));
          setSpeakingProgress(pct);
        }
      };

      utterance.onend = () => {
        setIsPlaying(false);
        setIsPaused(false);
        setSpeakingProgress(100);
        if (onFinish) onFinish();
      };

      utterance.onerror = () => {
        setIsPlaying(false);
        setIsPaused(false);
      };

      synthRef.current.speak(utterance);
    },
    [lang, rate]
  );

  const cycleRate = useCallback(() => {
    setRate((prev) => {
      if (prev <= 0.95) return 1.0;
      if (prev <= 1.1) return 1.25;
      if (prev <= 1.35) return 1.5;
      return 0.9;
    });
  }, []);

  return {
    isSupported,
    isPlaying,
    isPaused,
    currentText,
    speakingProgress,
    rate,
    setRate,
    cycleRate,
    speak,
    pause,
    resume,
    stop,
  };
}
