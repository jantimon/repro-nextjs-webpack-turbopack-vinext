import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { keyframes, styled } from "@yak/react";
import { breakpoints, colors, motion, zIndex } from "@example/theme";

// Short route changes finish before the bar would flash.
const SHOW_AFTER = 120;

export function RouteProgress() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    const start = () => {
      timer = window.setTimeout(() => setLoading(true), SHOW_AFTER);
    };
    const done = () => {
      window.clearTimeout(timer);
      setLoading(false);
    };
    router.events.on("routeChangeStart", start);
    router.events.on("routeChangeComplete", done);
    router.events.on("routeChangeError", done);
    return () => {
      window.clearTimeout(timer);
      router.events.off("routeChangeStart", start);
      router.events.off("routeChangeComplete", done);
      router.events.off("routeChangeError", done);
    };
  }, [router.events]);

  return (
    <Bar role="progressbar" aria-label="Loading page" aria-hidden={!loading} $visible={loading} />
  );
}

const slide = keyframes`
  from {
    transform: translateX(-100%) scaleX(0.3);
  }
  to {
    transform: translateX(100%) scaleX(0.6);
  }
`;

const Bar = styled.div<{ $visible: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: ${zIndex.toast};
  height: 3px;
  background: ${colors.accent};
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity ${motion.normal};
  animation: ${slide} 1.2s ease-in-out infinite;
  animation-play-state: ${({ $visible }) => ($visible ? "running" : "paused")};
  pointer-events: none;

  ${breakpoints.reducedMotion} {
    animation: none;
  }
`;
