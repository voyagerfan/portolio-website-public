import { useEffect } from 'react';
import '../../styles/feedback-form.css'

declare global {
  interface Window {
    Tally?: {
      loadEmbeds: () => void;
    };
  }
}

export const FeedbackForm = () => {
  useEffect(() => {
    const widgetScriptSrc = 'https://tally.so/widgets/embed.js';

    const load = () => {
      if (typeof window.Tally !== 'undefined') {
        window.Tally.loadEmbeds();
        return;
      }

      // Fallback: manually load iframe src
      document
        .querySelectorAll('iframe[data-tally-src]:not([src])')
        .forEach((iframeEl) => {
          iframeEl.setAttribute('src', iframeEl.getAttribute('data-tally-src') || '');
        });
    };

    if (typeof window.Tally !== 'undefined') {
      load();
      return;
    }

    if (!document.querySelector(`script[src="${widgetScriptSrc}"]`)) {
      const script = document.createElement('script');
      script.src = widgetScriptSrc;
      script.onload = load;
      script.onerror = load;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className='form-iframe-wrapper'>
        <iframe
            className='tally-iframe' 
            data-tally-src="lorem ipsem" 
            loading="lazy"  
            title="Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.s">
        </iframe>
    </div>
  );
};
