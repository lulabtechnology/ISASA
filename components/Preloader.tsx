'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { site } from '@/lib/site';

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem('isasa-preloader-seen');
    if (alreadySeen) return;

    setVisible(true);
    const closeTimer = window.setTimeout(() => setClosing(true), 1250);
    const hideTimer = window.setTimeout(() => {
      sessionStorage.setItem('isasa-preloader-seen', 'true');
      setVisible(false);
    }, 1750);

    return () => {
      window.clearTimeout(closeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`preloader ${closing ? 'preloader--closing' : ''}`} aria-label="Cargando sitio de ISASA Panamá">
      <div className="preloader__halo" />
      <div className="preloader__card">
        <Image src={site.logo} alt="Logo de ISASA Panamá" width={340} height={210} priority />
        <div className="preloader__bar"><span /></div>
        <p>Preparando soluciones de climatización</p>
      </div>
    </div>
  );
}
