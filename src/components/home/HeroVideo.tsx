"use client";

import { useEffect, useState } from "react";
import { Box } from "@chakra-ui/react";

type Props = { mp4: string; webm?: string; poster: string };

/**
 * Optional muted background video. Only plays on tablet/desktop widths, and
 * never when the visitor prefers reduced motion or has Save-Data on (phones on
 * mobile data keep the still photo underneath).
 */
export function HeroVideo({ mp4, webm, poster }: Props) {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- media queries are only readable on the client
    setAllowed(wide && !reduce && !saveData);
  }, []);

  if (!allowed) return null;

  return (
    <Box position="absolute" inset="0" aria-hidden="true">
      <video autoPlay muted loop playsInline poster={poster} preload="none" style={{ width: "100%", height: "100%", objectFit: "cover" }}>
        {webm && <source src={webm} type="video/webm" />}
        <source src={mp4} type="video/mp4" />
      </video>
    </Box>
  );
}
