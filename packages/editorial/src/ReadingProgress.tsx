import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import { colors, zIndex } from "@example/theme";

type ReadingProgressProps = { label: string };

export function ReadingProgress({ label }: ReadingProgressProps) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setPercent(
        scrollable > 0 ? Math.min(100, Math.round((window.scrollY / scrollable) * 100)) : 0,
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <Bar
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      $percent={percent}
    />
  );
}

const Bar = styled.div<{ $percent: number }>`
  position: fixed;
  top: 0;
  left: 0;
  z-index: ${zIndex.sticky};
  width: 100%;
  height: 3px;
  background: linear-gradient(
    to right,
    ${colors.primary} ${({ $percent }) => `${$percent}%`},
    transparent ${({ $percent }) => `${$percent}%`}
  );
`;
