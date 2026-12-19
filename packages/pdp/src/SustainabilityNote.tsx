import { styled } from "@yak/react";
import { EcoScore } from "@example/product";
import { breakpoints, colors, fontSize, radius, spacing } from "@example/theme";
import { Icon } from "@example/ui";

type SustainabilityNoteProps = { recycledShare: number; certificates: string[] };

const ecoScores = ["E", "D", "C", "B", "A"] as const;

/** One point per certificate and per quarter of recycled material. */
function getEcoScore(recycledShare: number, certificateCount: number) {
  const points = Math.floor(recycledShare / 25) + certificateCount;
  return ecoScores[Math.min(points, ecoScores.length - 1)];
}

export function SustainabilityNote({ recycledShare, certificates }: SustainabilityNoteProps) {
  if (recycledShare === 0 && certificates.length === 0) {
    return null;
  }
  return (
    <Note>
      <Icon name="check" size={18} />
      <div>
        <EcoScore score={getEcoScore(recycledShare, certificates.length)} />
        {recycledShare > 0 && <p>{recycledShare} % of the materials are recycled.</p>}
        {certificates.length > 0 && <p>Certified: {certificates.join(", ")}</p>}
      </div>
    </Note>
  );
}

const Note = styled.aside`
  display: flex;
  gap: ${spacing.sm};
  margin-top: ${spacing.lg};
  padding: ${spacing.md};
  border-radius: ${radius.md};
  background: ${colors.successSubtle};
  color: ${colors.text};
  font-size: ${fontSize.sm};

  & > svg {
    color: ${colors.success};
  }

  ${breakpoints.md} {
    padding: ${spacing.lg};
  }
`;
