'use client';
import { useEffect, useState } from 'react';

/** Tekuća godina u podnožju; osvježi se u pregledniku, pa ne ostane godina kad je sajt napravljen. */
export function Year() {
  const [y, setY] = useState(() => new Date().getFullYear());
  useEffect(() => setY(new Date().getFullYear()), []);
  return <>{y}</>;
}
