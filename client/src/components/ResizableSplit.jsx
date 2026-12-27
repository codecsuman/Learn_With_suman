import { useEffect, useRef, useState } from 'react';
import {
  DEFAULT_SPLIT_WIDTH,
  clampSplitWidth,
  MAX_SPLIT_WIDTH,
  MIN_SPLIT_WIDTH,
  readSplitWidth,
  writeSplitWidth,
} from '../utilities/resizableLayout.js';

const KEYBOARD_STEP = 24;
const MOBILE_QUERY = '(max-width: 639px)';

/** Shared resizable syllabus/index layout for course and module readers. */
export default function ResizableSplit({
  left,
  right,
  leftClassName = '',
  rightClassName = '',
  handleLabel = 'Resize syllabus panel',
}) {
  const [width, setWidth] = useState(() => readSplitWidth());
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);
  const stopDrag = useRef(null);

  useEffect(() => () => stopDrag.current?.(), []);

  useEffect(() => {
    const sync = () => setWidth(readSplitWidth());
    const media = window.matchMedia(MOBILE_QUERY);
    const onMediaChange = (event) => {
      if (event.matches) stopDrag.current?.();
      setIsMobile(event.matches);
    };
    window.addEventListener('lws-split-width-changed', sync);
    media.addEventListener('change', onMediaChange);
    return () => {
      window.removeEventListener('lws-split-width-changed', sync);
      media.removeEventListener('change', onMediaChange);
    };
  }, []);

  function applyWidth(next) {
    const saved = writeSplitWidth(next);
    setWidth(saved);
  }

  function startDrag(event) {
    if (event.button !== 0 || !event.isPrimary) return;
    event.preventDefault();
    stopDrag.current?.();
    event.currentTarget.focus();
    const pointerId = event.pointerId;
    const startX = event.clientX;
    const startWidth = width;
    let nextWidth = startWidth;
    let frame = null;
    const previousUserSelect = document.body.style.userSelect;
    document.body.style.userSelect = 'none';

    function move(moveEvent) {
      if (moveEvent.pointerId !== pointerId) return;
      nextWidth = clampSplitWidth(startWidth + moveEvent.clientX - startX);
      if (frame === null) frame = requestAnimationFrame(() => { frame = null; setWidth(nextWidth); });
    }
    function stop(stopEvent) {
      if (stopEvent?.pointerId !== undefined && stopEvent.pointerId !== pointerId) return;
      if (frame !== null) cancelAnimationFrame(frame);
      // Keep pointer frames free of synchronous storage writes and global events.
      if (nextWidth !== startWidth) applyWidth(nextWidth);
      document.body.style.userSelect = previousUserSelect;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
      window.removeEventListener('blur', stop);
      stopDrag.current = null;
    }
    stopDrag.current = stop;
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    window.addEventListener('blur', stop);
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      applyWidth(width - KEYBOARD_STEP);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      applyWidth(width + KEYBOARD_STEP);
    } else if (event.key === 'Home') {
      event.preventDefault();
      applyWidth(MIN_SPLIT_WIDTH);
    } else if (event.key === 'End') {
      event.preventDefault();
      applyWidth(MAX_SPLIT_WIDTH);
    }
  }

  function resetWidth() {
    applyWidth(DEFAULT_SPLIT_WIDTH);
  }

  return (
    <div className="split-panel-shell">
      <div className="split-panel" data-mobile={isMobile ? 'true' : 'false'}>
        <div className={`split-panel-left ${leftClassName}`} style={{ '--split-width': `${width}px` }}>
          {left}
        </div>
        <div
          className="split-panel-handle"
          role="separator"
          aria-orientation="vertical"
          aria-label={handleLabel}
          aria-valuemin={MIN_SPLIT_WIDTH}
          aria-valuemax={MAX_SPLIT_WIDTH}
          aria-valuenow={width}
          tabIndex={isMobile ? -1 : 0}
          onPointerDown={startDrag}
          onDoubleClick={resetWidth}
          onKeyDown={handleKeyDown}
        />
        <div className={`split-panel-right ${rightClassName}`}>{right}</div>
      </div>
    </div>
  );
}
