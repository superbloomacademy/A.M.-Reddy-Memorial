'use client';

import { useEffect } from 'react';

/** Sets the browser tab title on pages where Next.js metadata is replaced after load (the 404 page). */
export default function DocumentTitle({ title }) {
  useEffect(() => {
    document.title = title;
  }, [title]);
  return null;
}
