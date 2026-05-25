'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { site } from '@/lib/site';

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const alreadySeen = window.sessionStorage.getItem('isasa-preloader-seen') === 'true';
    const closeDelay = alreadySeen ? 320 : 1250;
    const hideDelay = alreadySeen ? 620 : 1750;

    document.body.classList.add('body--preloading');

    const closeTimer = window.setTimeout(() => setClosing(true), closeDelay);
    const hideTimer = window.setTimeout(() => {
      window.sessionStorage.setItem('isasa-preloader-seen', 'true');
      document.body.classList.remove('body--preloading');
      setVisible(false);
    }, hideDelay);

    return () => {
      window.clearTimeout(closeTimer);
      window.clearTimeout(hideTimer);
      document.body.classList.remove('body--preloading');
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`preloader ${closing ? 'preloader--closing' : ''}`} role="status" aria-live="polite" aria-label="Cargando sitio de ISASA Panamá">
      <div className="preloader__halo" />
      <div className="preloader__card">
        <Image src={site.logo} alt="Logo de ISASA Panamá" width={340} height={210} priority />
        <div className="preloader__bar"><span /></div>
        <p>Preparando soluciones de climatización</p>
      </div>
    </div>
  );
}
