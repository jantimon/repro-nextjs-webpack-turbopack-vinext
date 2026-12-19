import Link from "next/link";
import { styled } from "@yak/react";
import { colors, fontWeight, spacing } from "@example/theme";
import { Notice } from "@example/ui";
import { serviceStatus } from "./helpArticles";

export function ServiceStatus() {
  if (!serviceStatus) {
    return null;
  }

  return (
    <Wrapper>
      <Notice tone="warning" title={serviceStatus.title}>
        {serviceStatus.text} <Link href="/help/delivery">Track your parcel</Link>
      </Notice>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  margin-block: ${spacing.md};

  a {
    color: ${colors.text};
    font-weight: ${fontWeight.medium};
    text-decoration: underline;
  }
`;
