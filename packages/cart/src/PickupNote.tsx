import { styled } from "@yak/react";
import { colors, fontSize, fontWeight } from "@example/theme";
import type { Store } from "./storeData";

type PickupNoteProps = { store: Store };

export function PickupNote({ store }: PickupNoteProps) {
  return (
    <Note>
      Pick up today from <strong>{store.pickupFrom}</strong> in {store.name}, free of charge
    </Note>
  );
}

const Note = styled.p`
  color: ${colors.success};
  font-size: ${fontSize.sm};

  & strong {
    font-weight: ${fontWeight.bold};
  }
`;
