import React, { useEffect, useRef } from 'react';

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '0x4AAAAAAGg7uzB645sZv-gn';

/**
 * Renders an explicit Cloudflare Turnstile widget for React forms and modals.
 */
export function TurnstileWidget({ onVerify, resetSignal = 0 }) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const onVerifyRef = useRef(onVerify);

  useEffect(() => {
    onVerifyRef.current = onVerify;
  }, [onVerify]);

  useEffect(() => {
    let cancelled = false;
    let pollTimer = null;

    const mountWidget = () => {
      if (cancelled || !containerRef.current || !window.turnstile) return false;
      if (widgetIdRef.current !== null) return true;

      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'dark',
        callback: (token) => {
          onVerifyRef.current?.(token || '');
        },
        'expired-callback': () => {
          onVerifyRef.current?.('');
        },
        'error-callback': () => {
          onVerifyRef.current?.('');
        }
      });
      return true;
    };

    if (!mountWidget()) {
      pollTimer = setInterval(() => {
        if (mountWidget()) {
          clearInterval(pollTimer);
          pollTimer = null;
        }
      }, 150);
    }

    return () => {
      cancelled = true;
      if (pollTimer) clearInterval(pollTimer);
      if (widgetIdRef.current !== null && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup errors if widget was already unmounted
        }
        widgetIdRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (resetSignal > 0 && widgetIdRef.current !== null && window.turnstile) {
      onVerifyRef.current?.('');
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        // Ignore reset errors
      }
    }
  }, [resetSignal]);

  return (
    <div className="flex justify-center pt-1">
      <div ref={containerRef} className="cf-turnstile" />
    </div>
  );
}

/**
 * Hidden decoy input that catches automated form fillers without affecting real users.
 */
export function HoneypotField({ value, onChange }) {
  return (
    <input
      type="text"
      name="company_website"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: '-9999px',
        width: '1px',
        height: '1px',
        opacity: 0,
        pointerEvents: 'none'
      }}
    />
  );
}
