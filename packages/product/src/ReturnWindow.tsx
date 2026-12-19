import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import { colors, fontSize } from "@example/theme";

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });

type ReturnWindowProps = { days?: number };

export function ReturnWindow({ days = 30 }: ReturnWindowProps) {
  const [lastDay, setLastDay] = useState<string | null>(null);

  useEffect(() => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    setLastDay(dateFormat.format(date));
  }, [days]);

  return (
    <Note>{lastDay ? `Free returns until ${lastDay}` : `Free returns within ${days} days`}</Note>
  );
}

const Note = styled.p`
  color: ${colors.success};
  font-size: ${fontSize.xs};
`;
