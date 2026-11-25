"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function PageTransition({children}:{children:React.ReactNode}) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const premier = useRef(true);
  useEffect(()=>{
    const el = ref.current;
    if(!el) return;
    // Au premier chargement, la page est déjà affichée par le serveur : la cacher puis la refaire apparaître la faisait clignoter.
    if(premier.current){ premier.current = false; return; }
    el.style.opacity="0";
    el.style.transform="translateY(10px)";
    requestAnimationFrame(()=>{
      el.style.transition="opacity 0.45s ease, transform 0.45s ease";
      el.style.opacity="1";
      el.style.transform="translateY(0)";
    });
  },[pathname]);
  return <div ref={ref}>{children}</div>;
}
