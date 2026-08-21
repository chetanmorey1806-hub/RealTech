import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import './carousel.css';

/* Dependency-free slider. Renders `items` through `renderItem`, showing
   `perView` at a time (responsive via `perViewMd` / `perViewSm`). */
export default function Carousel({
  items,
  renderItem,
  perView = 3,
  perViewMd = 2,
  perViewSm = 1,
  gap = 22,
  autoplay = 0,
  loop = true,
  showArrows = true,
  showDots = true,
  className = '',
  ariaLabel = 'Carousel',
}) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(perView);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef(null);
  const touch = useRef({ x: 0, dx: 0 });

  useEffect(() => {
    const measure = () => {
      const w = window.innerWidth;
      setVisible(w < 640 ? perViewSm : w < 1024 ? perViewMd : perView);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [perView, perViewMd, perViewSm]);

  const maxIndex = Math.max(0, items.length - visible);
  useEffect(() => { setIndex((i) => Math.min(i, maxIndex)); }, [maxIndex]);

  const go = useCallback((next) => {
    setIndex(() => {
      if (next < 0) return loop ? maxIndex : 0;
      if (next > maxIndex) return loop ? 0 : maxIndex;
      return next;
    });
  }, [loop, maxIndex]);

  const prev = useCallback(() => go(index - 1), [go, index]);
  const next = useCallback(() => go(index + 1), [go, index]);

  useEffect(() => {
    if (!autoplay || paused || maxIndex === 0) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setIndex((i) => (i >= maxIndex ? 0 : i + 1)), autoplay);
    return () => clearInterval(t);
  }, [autoplay, paused, maxIndex]);

  const onTouchStart = (e) => { touch.current.x = e.touches[0].clientX; touch.current.dx = 0; };
  const onTouchMove = (e) => { touch.current.dx = e.touches[0].clientX - touch.current.x; };
  const onTouchEnd = () => {
    if (touch.current.dx > 55) prev();
    else if (touch.current.dx < -55) next();
  };

  const shift = `calc(-${index} * (100% / ${visible}))`;

  return (
    <div
      className={`carousel ${className}`}
      role="group"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="carousel-viewport" onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
        <div
          ref={trackRef}
          className="carousel-track"
          style={{ transform: `translate3d(${shift},0,0)`, gap: `${gap}px` }}
        >
          {items.map((item, i) => (
            <div
              key={item.slug || item.id || item.name || item.title || i}
              className="carousel-slide"
              style={{ flex: `0 0 calc((100% - ${gap * (visible - 1)}px) / ${visible})` }}
              aria-hidden={i < index || i >= index + visible}
            >
              {renderItem(item, i)}
            </div>
          ))}
        </div>
      </div>

      {showArrows && maxIndex > 0 && (
        <>
          <button className="carousel-arrow left" onClick={prev} aria-label="Previous slide">
            <Icon name="chevron-left" size={20} />
          </button>
          <button className="carousel-arrow right" onClick={next} aria-label="Next slide">
            <Icon name="chevron-right" size={20} />
          </button>
        </>
      )}

      {showDots && maxIndex > 0 && (
        <div className="carousel-dots" role="tablist">
          {Array.from({ length: maxIndex + 1 }, (_, i) => (
            <button
              key={i}
              className={`carousel-dot ${i === index ? 'on' : ''}`}
              onClick={() => go(i)}
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* Continuously scrolling strip — used for the partner and technology rails.
   The list is duplicated so the loop has no visible seam. */
export function Marquee({ items, renderItem, speed = 38, reverse = false, className = '' }) {
  const doubled = [...items, ...items];
  return (
    <div className={`marquee ${className}`} aria-label="Scrolling list">
      <div
        className={`marquee-track ${reverse ? 'rev' : ''}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((item, i) => (
          <div className="marquee-item" key={i} aria-hidden={i >= items.length}>
            {renderItem(item, i % items.length)}
          </div>
        ))}
      </div>
    </div>
  );
}
