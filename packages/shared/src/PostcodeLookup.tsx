import { useEffect, useId, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, radius, spacing } from "@example/theme";
import { Spinner } from "@example/ui";

const knownTowns: Record<string, string> = {
  "Velmora:4021": "Brindlewick",
  "Velmora:4108": "Kestrel Quay",
  "Arvenne:6020": "Lorvic",
  "Orlesse:7440": "Mont Cerise",
};

type PostcodeLookupProps = {
  country: string;
  value: string;
  onChange: (value: string) => void;
  onTownFound: (town: string) => void;
  error?: string;
};

export function PostcodeLookup({
  country,
  value,
  onChange,
  onTownFound,
  error,
}: PostcodeLookupProps) {
  const id = useId();
  const [pending, setPending] = useState(false);
  const postcode = value.trim().toUpperCase();

  useEffect(() => {
    if (postcode.length < 3) {
      return;
    }
    setPending(true);
    const timer = window.setTimeout(() => {
      const town = knownTowns[`${country}:${postcode}`];
      if (town) {
        onTownFound(town);
      }
      setPending(false);
    }, 500);
    return () => window.clearTimeout(timer);
  }, [country, postcode, onTownFound]);

  return (
    <div>
      <label htmlFor={id}>Postcode</label>
      <Input
        id={id}
        value={value}
        autoComplete="postal-code"
        aria-invalid={error ? true : undefined}
        $invalid={Boolean(error)}
        onChange={(event) => onChange(event.target.value)}
      />
      <Status role="status" $error={Boolean(error)}>
        {pending ? <Spinner size={14} label="Looking up town" /> : error}
      </Status>
    </div>
  );
}

const Input = styled.input<{ $invalid: boolean }>`
  width: 100%;
  margin-top: ${spacing.xs};
  padding: ${spacing.sm} ${spacing.md};
  border: 1px solid ${colors.borderStrong};
  border-radius: ${radius.sm};
  font: inherit;

  ${({ $invalid }) =>
    $invalid &&
    css`
      border-color: ${colors.danger};
    `}
`;

const Status = styled.p<{ $error: boolean }>`
  margin: ${spacing.xxs} 0 0;
  color: ${({ $error }) => ($error ? colors.danger : colors.textMuted)};
  font-size: ${fontSize.xs};
`;
