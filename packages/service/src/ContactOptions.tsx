import { useState } from "react";
import { css, styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { LazyCallbackDialog, OpeningHours } from "@example/shared";
import { contactChannels, contactHours } from "./helpArticles";
import { LazyContactFormDialog } from "./LazyContactFormDialog";

type ContactOptionsProps = { topic?: string };

type OpenDialog = "email" | "callback" | null;

function waitLabel(minutes: number | null): string | null {
  if (minutes === null) {
    return null;
  }
  return minutes <= 1 ? "No waiting time" : `About ${minutes} min waiting time`;
}

export function ContactOptions({ topic }: ContactOptionsProps) {
  const [openDialog, setOpenDialog] = useState<OpenDialog>(null);

  return (
    <section aria-labelledby="contact-options-title">
      <h2 id="contact-options-title">Still need help?</h2>
      <Layout>
        <List>
          {contactChannels.map((channel) => {
            const wait = waitLabel(channel.waitMinutes);
            return (
              <Channel
                key={channel.id}
                $quick={channel.waitMinutes !== null && channel.waitMinutes <= 1}
              >
                <strong>{channel.title}</strong>
                {channel.id === "phone" ? (
                  <a href={`tel:${channel.detail.replace(/\s/g, "")}`}>{channel.detail}</a>
                ) : (
                  <span>{channel.detail}</span>
                )}
                {wait && <small>{wait}</small>}
                {channel.id === "email" && (
                  <button type="button" onClick={() => setOpenDialog("email")}>
                    Write to us
                  </button>
                )}
                {channel.id === "callback" && (
                  <button type="button" onClick={() => setOpenDialog("callback")}>
                    Request a call
                  </button>
                )}
              </Channel>
            );
          })}
        </List>
        <OpeningHours hours={contactHours} />
      </Layout>
      {openDialog === "email" && (
        <LazyContactFormDialog topic={topic} onClose={() => setOpenDialog(null)} />
      )}
      {openDialog === "callback" && (
        <LazyCallbackDialog topic={topic} onClose={() => setOpenDialog(null)} />
      )}
    </section>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.lg};
  margin-top: ${spacing.md};

  ${breakpoints.lg} {
    grid-template-columns: 3fr 1fr;
    align-items: start;
  }
`;

const List = styled.ul`
  display: grid;
  gap: ${spacing.md};

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Channel = styled.li<{ $quick: boolean }>`
  display: grid;
  gap: ${spacing.xxs};
  padding: ${spacing.lg};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};
  font-size: ${fontSize.sm};

  strong {
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  small {
    color: ${colors.textMuted};
  }

  a,
  button {
    justify-self: start;
    border: 0;
    padding: 0;
    background: none;
    color: ${colors.primary};
    font: inherit;
    font-weight: ${fontWeight.medium};
    cursor: pointer;
  }

  ${({ $quick }) =>
    $quick &&
    css`
      border-color: ${colors.success};

      small {
        color: ${colors.success};
      }
    `}
`;
