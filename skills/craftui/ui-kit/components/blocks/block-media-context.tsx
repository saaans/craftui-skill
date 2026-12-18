"use client";

import { createContext, useContext, type ReactNode } from "react";

const BlockMediaContext = createContext<Record<string, string>>({});

export function BlockMediaProvider({
  overrides,
  children,
}: {
  overrides: Record<string, string>;
  children: ReactNode;
}) {
  return (
    <BlockMediaContext.Provider value={overrides}>
      {children}
    </BlockMediaContext.Provider>
  );
}

export function useBlockImage(src: string): string {
  const overrides = useContext(BlockMediaContext);
  return overrides[src] ?? src;
}

export function BlockImg({
  src,
  alt,
  className,
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const resolved = useBlockImage(src);
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img src={resolved} alt={alt} className={className} style={style} />
  );
}
