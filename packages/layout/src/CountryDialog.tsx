import { useState } from "react";
import { css, styled } from "@yak/react";
import { useLocalStorage } from "@example/data";
import { colors, focusRing, fontSize, radius, spacing } from "@example/theme";
import { Button, Dialog, RadioGroup } from "@example/ui";
import { countries, type Country } from "./chatContent";
import { CountryFlag } from "./CountryFlag";

type CountryDialogProps = { onClose: () => void };

type Locale = { country: Country["code"]; language: string };

export default function CountryDialog({ onClose }: CountryDialogProps) {
  const [locale, setLocale] = useLocalStorage<Locale>("locale", {
    country: "vm",
    language: "English",
  });
  const [countryCode, setCountryCode] = useState(locale.country);
  const [language, setLanguage] = useState(locale.language);

  const languages = countries.find((entry) => entry.code === countryCode)?.languages ?? [];

  function chooseCountry(code: string) {
    const next = countries.find((entry) => entry.code === code);
    if (!next) {
      return;
    }
    setCountryCode(next.code);
    if (!next.languages.includes(language)) {
      setLanguage(next.languages[0] ?? "English");
    }
  }

  return (
    <Dialog open onClose={onClose} title="Country and language">
      <RadioGroup
        name="country"
        value={countryCode}
        onChange={chooseCountry}
        options={countries.map((entry) => ({
          value: entry.code,
          title: (
            <>
              <CountryFlag code={entry.code} size="sm" /> {entry.name}
            </>
          ),
          description: `Prices in ${entry.currency}`,
        }))}
      />
      <Languages role="group" aria-label="Language">
        {languages.map((entry) => (
          <LanguageButton
            key={entry}
            type="button"
            aria-pressed={entry === language}
            $selected={entry === language}
            onClick={() => setLanguage(entry)}
          >
            {entry}
          </LanguageButton>
        ))}
      </Languages>
      <Button
        fullWidth
        onClick={() => {
          setLocale({ country: countryCode, language });
          onClose();
        }}
      >
        Save and continue shopping
      </Button>
    </Dialog>
  );
}

const Languages = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
  margin-block: ${spacing.lg};
`;

const LanguageButton = styled.button<{ $selected: boolean }>`
  ${focusRing};
  padding: ${spacing.xs} ${spacing.md};
  border: 1px solid ${colors.border};
  border-radius: ${radius.pill};
  background: ${colors.surface};
  color: ${colors.text};
  font: inherit;
  font-size: ${fontSize.sm};
  cursor: pointer;

  ${({ $selected }) =>
    $selected &&
    css`
      border-color: ${colors.primary};
      background: ${colors.primarySubtle};
      color: ${colors.primary};
    `}
`;
