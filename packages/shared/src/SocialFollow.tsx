import { useState } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";

const HASHTAG = "#OutWithCairnline";
const PHOTO_COUNT = 18420;

export function SocialFollow() {
  const [copied, setCopied] = useState(false);

  async function copyHashtag() {
    await navigator.clipboard.writeText(HASHTAG);
    setCopied(true);
  }

  return (
    <Wrapper aria-labelledby="social-follow-title">
      <div>
        <h2 id="social-follow-title">{HASHTAG}</h2>
        <p>
          {PHOTO_COUNT.toLocaleString("en-GB")} photos from camps, crags and summits. Tag yours and
          we may feature it on our home page.
        </p>
      </div>
      <CopyButton type="button" onClick={copyHashtag} aria-live="polite">
        {copied ? "Copied" : "Copy hashtag"}
      </CopyButton>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  padding-block: ${spacing.xl};
  text-align: center;

  & h2 {
    color: ${colors.primary};
    font-size: ${fontSize.xxl};
    font-weight: ${fontWeight.bold};
  }

  & p {
    color: ${colors.textMuted};
  }

  ${breakpoints.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    text-align: left;
  }
`;

const CopyButton = styled.button`
  ${resetButton};
  ${focusRing};
  align-self: center;
  padding: ${spacing.sm} ${spacing.lg};
  border: 1px solid ${colors.borderStrong};
  border-radius: ${radius.pill};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};

  &:hover {
    border-color: ${colors.text};
  }
`;
