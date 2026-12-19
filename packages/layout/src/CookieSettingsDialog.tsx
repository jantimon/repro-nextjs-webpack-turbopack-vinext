import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing, surface } from "@example/theme";
import { Accordion, Button, Dialog, Switch } from "@example/ui";
import { cookiePurposes, type CookieConsent } from "./chatContent";

type CookieSettingsDialogProps = {
  onClose: () => void;
  initialConsent: CookieConsent;
  onSave: (consent: CookieConsent) => void;
};

export default function CookieSettingsDialog({
  onClose,
  initialConsent,
  onSave,
}: CookieSettingsDialogProps) {
  const [consent, setConsent] = useState(initialConsent);
  const optional = cookiePurposes.filter((purpose) => !purpose.required);
  const allOn = optional.every((purpose) => consent[purpose.id]);

  return (
    <Dialog open onClose={onClose} title="Cookie settings">
      <Purposes>
        <p>
          Choose which cookies we may use. You can change this at any time under Cookie settings in
          the footer.
        </p>
        <ul>
          {cookiePurposes.map((purpose) => (
            <Purpose key={purpose.id} $required={purpose.required}>
              {purpose.required ? (
                <p>
                  <strong>{purpose.title}</strong> · always on
                  <br />
                  {purpose.description}
                </p>
              ) : (
                <Switch
                  label={purpose.title}
                  hint={purpose.description}
                  checked={consent[purpose.id]}
                  onChange={(checked) => setConsent({ ...consent, [purpose.id]: checked })}
                />
              )}
            </Purpose>
          ))}
        </ul>
      </Purposes>
      <Accordion
        items={cookiePurposes.map((purpose) => ({
          id: purpose.id,
          title: `What “${purpose.title}” stores`,
          content: purpose.details,
        }))}
      />
      <Actions>
        <Button
          variant="secondary"
          onClick={() =>
            setConsent(
              Object.fromEntries(
                cookiePurposes.map((purpose) => [purpose.id, purpose.required || !allOn]),
              ) as CookieConsent,
            )
          }
        >
          {allOn ? "Turn all off" : "Turn all on"}
        </Button>
        <Button onClick={() => onSave(consent)}>Save settings</Button>
      </Actions>
    </Dialog>
  );
}

const Purposes = styled.div`
  margin-bottom: ${spacing.lg};

  > p {
    margin: 0 0 ${spacing.lg};
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ul {
    display: grid;
    gap: ${spacing.sm};
  }
`;

const Purpose = styled.li<{ $required: boolean }>`
  ${surface};
  padding: ${spacing.md};

  p {
    margin: 0;
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  strong {
    color: ${colors.text};
    font-weight: ${fontWeight.bold};
  }

  ${({ $required }) =>
    $required &&
    css`
      background: ${colors.surfaceRaised};
      box-shadow: none;
    `}
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${spacing.sm};
  margin-top: ${spacing.lg};
`;
