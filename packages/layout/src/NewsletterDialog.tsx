import { styled } from "@yak/react";
import { spacing } from "@example/theme";
import { Dialog } from "@example/ui";
import { NewsletterSignup } from "@example/shared";

type NewsletterDialogProps = { onClose: () => void };

export default function NewsletterDialog({ onClose }: NewsletterDialogProps) {
  return (
    <Dialog open onClose={onClose} title="Newsletter">
      <Intro>
        <p>
          Once a week: trip ideas from our staff, care tips for your gear and early access to the
          season sales. You can unsubscribe with one click in every issue.
        </p>
      </Intro>
      <NewsletterSignup />
    </Dialog>
  );
}

const Intro = styled.div`
  display: grid;
  gap: ${spacing.sm};
  margin-bottom: ${spacing.lg};

  p {
    margin: 0;
  }
`;
