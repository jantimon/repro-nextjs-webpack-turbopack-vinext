import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  spacing,
  surface,
} from "@example/theme";
import { AppStoreBadges } from "./AppStoreBadges";

const appFeatures = [
  "Scan a barcode in store to read reviews",
  "Track your parcel and returns",
  "Your club card always with you",
];

export function AppTeaser() {
  return (
    <Wrapper aria-labelledby="app-teaser-title">
      <div>
        <h2 id="app-teaser-title">Take Cairnline with you</h2>
        <p>Rated 4.7 by 9,800 hikers. Free for phones and tablets.</p>
        <ul>
          {appFeatures.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <AppStoreBadges />
      </div>
      <Code role="img" aria-label="QR code that opens the app download page">
        <span>Scan to download</span>
      </Code>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  ${surface};
  display: grid;
  gap: ${spacing.xl};
  margin-block: ${spacing.xl};
  padding: ${spacing.xl} ${spacing.lg};

  & h2 {
    margin-bottom: ${spacing.xs};
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  & p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  & ul {
    display: flex;
    flex-wrap: wrap;
    gap: ${spacing.sm};
    margin-block: ${spacing.md};
    padding: 0;
    list-style: none;
    line-height: ${lineHeight.normal};
  }

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 1fr) 160px;
    align-items: center;
    padding: ${spacing.xxl};
  }
`;

const Code = styled.div`
  display: none;

  ${breakpoints.md} {
    display: grid;
    place-items: end center;
    aspect-ratio: 1;
    padding: ${spacing.sm};
    border: 1px solid ${colors.borderStrong};
    border-radius: ${radius.md};
    background: repeating-conic-gradient(${colors.text} 0% 25%, ${colors.surface} 0% 50%) 0 0 / 16px
      16px;
  }

  & > span {
    padding: ${spacing.xxs} ${spacing.xs};
    border-radius: ${radius.sm};
    background: ${colors.surface};
    font-size: ${fontSize.xs};
  }
`;
