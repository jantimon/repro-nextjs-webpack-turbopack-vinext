import { styled } from "@yak/react";
import { breakpoints, fontSize, spacing } from "@example/theme";
import { CommunityPhoto } from "./CommunityPhoto";
import { communityPhotos } from "./homeContent";

type CommunityPhotosProps = {
  limit?: number;
};

export function CommunityPhotos({ limit = 6 }: CommunityPhotosProps) {
  const photos = communityPhotos.slice(0, limit);

  return (
    <section aria-labelledby="community-photos-title">
      <Intro>
        <h2 id="community-photos-title">Out there with Cairnline</h2>
        <p>Trip photos from our customers. Tag yours with #cairnline and we may feature it here.</p>
      </Intro>
      <Masonry>
        {photos.map((photo) => (
          <li key={photo.id}>
            <CommunityPhoto photo={photo} />
          </li>
        ))}
      </Masonry>
    </section>
  );
}

const Intro = styled.header`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  margin-bottom: ${spacing.lg};

  p {
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    flex-direction: row;
    justify-content: space-between;
    align-items: baseline;
    gap: ${spacing.xl};
  }
`;

const Masonry = styled.ul`
  columns: 2;
  column-gap: ${spacing.sm};

  li {
    break-inside: avoid;
    margin-bottom: ${spacing.sm};
  }

  ${breakpoints.md} {
    columns: 3;
    column-gap: ${spacing.md};

    li {
      margin-bottom: ${spacing.md};
    }
  }
`;
