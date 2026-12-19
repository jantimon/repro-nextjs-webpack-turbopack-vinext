import { useRouter } from "next/router";
import { useState } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  spacing,
} from "@example/theme";
import { Illustration, TextField } from "@example/ui";

export function NotFoundHero() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  return (
    <Hero aria-labelledby="not-found-title">
      <Illustration name="compass" size={140} />
      <div>
        <p>Error 404</p>
        <h1 id="not-found-title">This trail ends here</h1>
        <p>
          The page you were looking for has moved or no longer exists. Maybe the product sold out
          for good, or the link had a typo.
        </p>
        <Search
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            const trimmed = query.trim();
            if (trimmed !== "") {
              void router.push(`/search?q=${encodeURIComponent(trimmed)}`);
            }
          }}
        >
          <TextField
            label="Search the shop"
            type="search"
            placeholder="Tent, rain jacket, stove…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="submit">Search</button>
        </Search>
      </div>
    </Hero>
  );
}

const Hero = styled.section`
  display: grid;
  justify-items: center;
  gap: ${spacing.xl};
  padding: ${spacing.xxl} ${spacing.lg};
  color: ${colors.primary};
  text-align: center;

  & > div {
    display: grid;
    gap: ${spacing.md};
    max-width: 34rem;
    color: ${colors.text};
  }

  & > div > p:first-child {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.bold};
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  h1 {
    font-size: ${fontSize.xxl};
    line-height: ${lineHeight.tight};
  }

  ${breakpoints.md} {
    grid-template-columns: auto minmax(0, 1fr);
    justify-items: start;
    padding-block: ${spacing.xxxl};
    text-align: left;

    h1 {
      font-size: ${fontSize.display};
    }
  }
`;

const Search = styled.form`
  display: flex;
  align-items: flex-end;
  gap: ${spacing.sm};
  margin-top: ${spacing.sm};
  text-align: left;

  & > :first-child {
    flex: 1;
  }

  button {
    padding: ${spacing.sm} ${spacing.lg};
    border: 0;
    border-radius: ${radius.md};
    background: ${colors.primary};
    color: ${colors.textInverse};
    font: inherit;
    font-weight: ${fontWeight.bold};
    cursor: pointer;
  }
`;
