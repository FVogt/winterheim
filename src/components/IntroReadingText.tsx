import { useId, useLayoutEffect, useRef, useState } from 'react';

type IntroReadingTextProps = {
  className: string;
  text: string;
  pageCue?: boolean;
  compactCue?: boolean;
};

export function IntroReadingText({
  className,
  text,
  pageCue = false,
  compactCue = false,
}: IntroReadingTextProps) {
  const textId = useId();
  const textRef = useRef<HTMLPreElement>(null);
  const [hasMore, setHasMore] = useState(false);

  const updateScrollHint = () => {
    const element = textRef.current;
    if (element) {
      setHasMore(element.scrollHeight - element.clientHeight - element.scrollTop > 2);
    }
  };

  useLayoutEffect(() => {
    const element = textRef.current;
    if (!element) return;

    updateScrollHint();
    const observer = new ResizeObserver(updateScrollHint);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={pageCue ? 'intro-reading intro-reading--page-cue' : 'intro-reading'}>
      <pre
        id={textId}
        ref={textRef}
        className={className}
        onScroll={updateScrollHint}
        tabIndex={0}
      >
        {text}
      </pre>
      {hasMore ? (
        <div className="intro-reading__cue">
          <button
            type="button"
            className="intro-reading__more"
            aria-controls={textId}
            aria-label={compactCue ? 'Weiterlesen' : undefined}
            onClick={() => {
              const element = textRef.current;
              if (!element) return;

              element.focus({ preventScroll: true });
              const lineHeight = Number.parseFloat(window.getComputedStyle(element).lineHeight);
              element.scrollBy({
                top: pageCue
                  ? Math.max(lineHeight, element.clientHeight - lineHeight)
                  : element.clientHeight * 0.8,
              });
            }}
          >
            {compactCue ? <span aria-hidden="true">↓</span> :
              pageCue ? <><span aria-hidden="true">↓</span> Weiterlesen</> :
              <>Weiterlesen <span aria-hidden="true">↓</span></>}
          </button>
        </div>
      ) : null}
    </div>
  );
}
