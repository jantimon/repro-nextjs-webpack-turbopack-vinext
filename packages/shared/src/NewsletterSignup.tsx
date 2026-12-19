import { type FormEvent, useEffect, useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Button, Notice, Spinner, Text, TextField } from "@example/ui";
import { LazyNewsletterTopicsDialog } from "./LazyNewsletterTopicsDialog";
import { NewsletterConsent } from "./NewsletterConsent";

type Status = "idle" | "pending" | "done";

const SUBMIT_DELAY_MS = 800;

function validate(email: string, consent: boolean): string | undefined {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Please enter a valid email address.";
  }
  if (!consent) {
    return "Please confirm that we may send you the newsletter.";
  }
  return undefined;
}

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string>();
  const [status, setStatus] = useState<Status>("idle");
  const [topicsOpen, setTopicsOpen] = useState(false);

  useEffect(() => {
    if (status !== "pending") {
      return;
    }
    const timer = window.setTimeout(() => setStatus("done"), SUBMIT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [status]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = validate(email.trim(), consent);
    setError(message);
    if (!message) {
      setStatus("pending");
    }
  };

  return (
    <Wrapper aria-labelledby="newsletter-title">
      <Title id="newsletter-title">Trip ideas in your inbox</Title>
      <Text tone="muted">One email a month with routes, gear tests and member offers.</Text>
      {status === "done" ? (
        <Notice tone="success" title="Almost done">
          We sent a confirmation link to {email}. Open it to start your subscription.{" "}
          <Button variant="ghost" size="sm" onClick={() => setTopicsOpen(true)}>
            Choose topics
          </Button>
        </Notice>
      ) : (
        <Form onSubmit={handleSubmit} noValidate>
          <TextField
            label="Email address"
            type="email"
            autoComplete="email"
            value={email}
            error={error}
            onChange={(event) => setEmail(event.target.value)}
          />
          <NewsletterConsent checked={consent} onChange={setConsent} />
          <Button type="submit" disabled={status === "pending"}>
            {status === "pending" ? <Spinner size={16} label="Signing up" /> : "Sign up"}
          </Button>
        </Form>
      )}
      {topicsOpen && (
        <LazyNewsletterTopicsDialog email={email} onClose={() => setTopicsOpen(false)} />
      )}
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  padding: ${spacing.xl} ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${colors.primarySubtle};

  ${breakpoints.md} {
    padding: ${spacing.xxl};
  }
`;

const Title = styled.h2`
  color: ${colors.primary};
  font-size: ${fontSize.xl};
  font-weight: ${fontWeight.bold};

  ${breakpoints.md} {
    font-size: ${fontSize.xxl};
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  max-width: 560px;
`;
