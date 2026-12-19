import { useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, fontSize, spacing } from "@example/theme";
import { Select } from "@example/ui";

const languages = [
  { value: "en", label: "English" },
  { value: "de", label: "Deutsch" },
  { value: "fr", label: "Français" },
  { value: "nl", label: "Nederlands" },
];

const currencies = [
  { value: "EUR", label: "Euro (€)" },
  { value: "TVK", label: "Tavren krone (TVK)" },
  { value: "KSM", label: "Kessmark mark (KSM)" },
];

export function LanguageSettings() {
  const [language, setLanguage] = useState("en");
  const [currency, setCurrency] = useState("EUR");

  return (
    <Wrapper aria-labelledby="language-title">
      <h2 id="language-title">Language and currency</h2>
      <Select label="Language" value={language} options={languages} onChange={setLanguage} />
      <Select label="Currency" value={currency} options={currencies} onChange={setCurrency} />
      {currency !== "EUR" && (
        <p>Prices in other currencies are estimates. You always pay in euros.</p>
      )}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};

  h2,
  p {
    grid-column: 1 / -1;
    margin: 0;
  }

  h2 {
    font-size: ${fontSize.lg};
  }

  p {
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${spacing.lg};
  }
`;
