import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Badge, Dialog } from "@example/ui";
import { MaterialRow } from "./MaterialRow";
import type { Material } from "./productDetails";
import { SustainabilityNote } from "./SustainabilityNote";

type MaterialInfoDialogProps = {
  onClose: () => void;
  materials: Material[];
  certificates: string[];
};

function isStandard(certificate: string) {
  return /^(VN|RB)\b/.test(certificate);
}

export default function MaterialInfoDialog({
  onClose,
  materials,
  certificates,
}: MaterialInfoDialogProps) {
  const recycledShare = materials
    .filter((material) => material.recycled)
    .reduce((sum, material) => sum + material.share, 0);
  const byShare = [...materials].sort((first, second) => second.share - first.share);

  return (
    <Dialog open onClose={onClose} title="About the materials">
      <Layout>
        <section aria-labelledby="material-parts">
          <h3 id="material-parts">What it is made of</h3>
          <List>
            {byShare.map((material) => (
              <MaterialRow key={material.part} material={material} />
            ))}
          </List>
        </section>
        <section aria-labelledby="material-certificates">
          <h3 id="material-certificates">Certificates and standards</h3>
          {certificates.length === 0 ? (
            <p>This product has no independent certificates yet.</p>
          ) : (
            <List>
              {certificates.map((certificate) => (
                <Certificate key={certificate} $standard={isStandard(certificate)}>
                  <Badge tone={isStandard(certificate) ? "neutral" : "success"}>
                    {isStandard(certificate) ? "Standard" : "Certified"}
                  </Badge>
                  {certificate}
                </Certificate>
              ))}
            </List>
          )}
          <SustainabilityNote recycledShare={recycledShare} certificates={[]} />
        </section>
      </Layout>
    </Dialog>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.xl};

  & h3 {
    margin-bottom: ${spacing.md};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  margin-bottom: ${spacing.lg};
`;

const Certificate = styled.li<{ $standard: boolean }>`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  padding-bottom: ${spacing.sm};
  border-bottom: 1px solid ${colors.border};
  font-size: ${fontSize.sm};
  color: ${({ $standard }) => ($standard ? colors.textMuted : colors.text)};
`;
