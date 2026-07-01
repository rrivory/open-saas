import { useEffect } from 'react';

export function KnocketWidget() {
  const knocketId = import.meta.env.REACT_APP_KNOCKET_ID;

  useEffect(() => {
    if (!knocketId) return;

    const script = document.createElement('script');
    script.src = `https://trtc.io/knocket-sdk/sdk.js?identifier=${knocketId}`;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [knocketId]);

  return null;
}
