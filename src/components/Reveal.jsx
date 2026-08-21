import { useEffect, useRef, useState } from 'react';

/* Animates content in as it scrolls into view. Falls back to visible when
   IntersectionObserver is unavailable or the user prefers reduced motion. */
export default function Reveal({
  children, delay = 0, as: Tag = 'div', className = '', style,
  variant = 'up', once = true, ...rest
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setShown(true); return; }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setShown(true); return; }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setShown(true); if (once) io.disconnect(); }
        else if (!once) setShown(false);
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  return (
    <Tag
      ref={ref}
      className={`reveal rv-${variant} ${shown ? 'in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* Counts a number up when it scrolls into view — used by the stats band. */
export function Counter({ value, duration = 1600, className = '' }) {
  const ref = useRef(null);
  const [text, setText] = useState(String(value));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Split "4200+" or "₹4.8 LPA" into prefix / number / suffix so only the digits animate.
    const match = String(value).match(/^([^\d]*)([\d.,]+)(.*)$/);
    if (!match || typeof IntersectionObserver === 'undefined'
        || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const [, prefix, rawNum, suffix] = match;
    const decimals = (rawNum.split('.')[1] || '').length;
    const target = parseFloat(rawNum.replace(/,/g, ''));
    const grouped = rawNum.includes(',');
    const format = (n) => {
      const fixed = n.toFixed(decimals);
      return grouped ? Number(fixed).toLocaleString('en-IN') : fixed;
    };

    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setText(prefix + format(target * eased) + suffix);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });

    io.observe(el);
    setText(prefix + format(0) + suffix);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, duration]);

  return <span ref={ref} className={className}>{text}</span>;
}

/* Cycles through a list of words with a typewriter effect (hero headline). */
export function TypeCycle({ words, typeSpeed = 78, holdMs = 1700, className = '' }) {
  const [i, setI] = useState(0);
  const [len, setLen] = useState(0);
  const [erasing, setErasing] = useState(false);
  const reduced = typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reduced) return;
    const word = words[i];
    if (!erasing && len === word.length) {
      const t = setTimeout(() => setErasing(true), holdMs);
      return () => clearTimeout(t);
    }
    if (erasing && len === 0) {
      setErasing(false);
      setI((n) => (n + 1) % words.length);
      return;
    }
    const t = setTimeout(() => setLen((n) => n + (erasing ? -1 : 1)), erasing ? typeSpeed / 2 : typeSpeed);
    return () => clearTimeout(t);
  }, [len, erasing, i, words, typeSpeed, holdMs, reduced]);

  if (reduced) return <span className={className}>{words[0]}</span>;
  return (
    <span className={className}>
      {words[i].slice(0, len)}
      <span className="type-caret" aria-hidden />
    </span>
  );
}
