'use client';
import { useEffect } from 'react';

/**
 * Meki skrol s malo inercije (Lenis), kao na Locomotive sajtovima.
 * Samo na računaru s mišem i kad posjetilac nije tražio manje pokreta; telefon i tablet skrolaju po svom.
 * Radi na GSAP satu, pa paralaksa i ostale animacije ostaju usklađene sa skrolom.
 */
export function SmoothScroll() {
  useEffect(() => {
    const mq = matchMedia('(min-width: 1100px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!mq.matches) return;
    let stop = () => {};
    let cancelled = false;
    (async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import('lenis'), import('gsap'), import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, prevent: (n: HTMLElement) => !!n.closest?.('dialog') });
      lenis.on('scroll', ScrollTrigger.update);
      // Kad je otvorena fotografija preko cijelog ekrana ili meni, stranica ispod stoji.
      const tick = (t: number) => {
        const locked = document.documentElement.style.overflow === 'hidden' || !!document.querySelector('dialog[open]');
        if (locked && !lenis.isStopped) lenis.stop();
        else if (!locked && lenis.isStopped) lenis.start();
        lenis.raf(t * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      // Linkovi na sekcije iste stranice (#radovi, /#radovi) klize istim tempom.
      const onClick = (e: MouseEvent) => {
        const a = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null;
        if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const url = new URL(a.href, location.href);
        if (url.pathname !== location.pathname || !url.hash) return;
        const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -24, duration: 1.4 });
        history.pushState(null, '', url.hash);
      };
      document.addEventListener('click', onClick);
      stop = () => { gsap.ticker.remove(tick); document.removeEventListener('click', onClick); lenis.destroy(); };
    })();
    return () => { cancelled = true; stop(); };
  }, []);
  return null;
}
