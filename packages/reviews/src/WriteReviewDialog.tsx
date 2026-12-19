import { type FormEvent, useState } from "react";
import { css, styled } from "@yak/react";
import { getProduct, pluralize } from "@example/data";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  radius,
  spacing,
  truncate,
} from "@example/theme";
import { Button, Checkbox, Dialog, FileInput, TextArea, TextField } from "@example/ui";
import { RatingInput } from "./RatingInput";
import { ReviewGuidelines } from "./ReviewGuidelines";

type WriteReviewDialogProps = { onClose: () => void; productSlug: string };

const MIN_TEXT = 50;
const MAX_TEXT = 2000;
const MAX_PHOTOS = 5;

type Errors = { rating?: string; title?: string; text?: string };

function validate(rating: number, title: string, text: string): Errors {
  const errors: Errors = {};
  if (rating === 0) {
    errors.rating = "Choose between one and five stars";
  }
  if (title.trim().length === 0) {
    errors.title = "Give your review a short title";
  }
  if (text.trim().length < MIN_TEXT) {
    errors.text = `Write at least ${MIN_TEXT} characters`;
  }
  return errors;
}

export default function WriteReviewDialog({ onClose, productSlug }: WriteReviewDialogProps) {
  const product = getProduct(productSlug);
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [recommends, setRecommends] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);
  const errors = submitted ? validate(rating, title, text) : {};

  function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(validate(rating, title, text)).length === 0) {
      setSent(true);
    }
  }

  if (sent) {
    return (
      <Dialog open onClose={onClose} title="Thank you for your review">
        <Layout>
          <p>
            Our team reads every review before it goes online, usually within two working days. We
            email you once yours is live.
          </p>
          <Button variant="secondary" onClick={onClose}>
            Back to the product
          </Button>
        </Layout>
      </Dialog>
    );
  }

  return (
    <Dialog open onClose={onClose} title="Write a review" size="lg">
      <Layout>
        <Form onSubmit={submit} noValidate>
          {product && (
            <Product>
              Reviewing <strong>{product.name}</strong>
            </Product>
          )}
          <Rating $invalid={Boolean(errors.rating)}>
            <RatingInput value={rating} onChange={setRating} error={errors.rating} />
          </Rating>
          <TextField
            label="Title"
            value={title}
            maxLength={80}
            placeholder="Sum it up in a few words"
            error={errors.title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <TextArea
            label="Your review"
            value={text}
            rows={6}
            maxLength={MAX_TEXT}
            hint={`${text.trim().length} of at least ${MIN_TEXT} characters`}
            error={errors.text}
            onChange={setText}
          />
          <FileInput
            label="Photos"
            accept="image/jpeg,image/png"
            multiple
            hint={
              photos.length > 0
                ? `${pluralize(photos.length, "photo", "photos")} selected`
                : `Up to ${MAX_PHOTOS} photos, JPEG or PNG`
            }
            onChange={(files) => setPhotos(files.slice(0, MAX_PHOTOS))}
          />
          <Checkbox
            label="I would recommend this product to a friend"
            checked={recommends}
            onChange={setRecommends}
          />
          <Actions>
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Submit review</Button>
          </Actions>
        </Form>
        <ReviewGuidelines />
      </Layout>
    </Dialog>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.xl};

  ${breakpoints.lg} {
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    align-items: start;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
`;

const Product = styled.p`
  ${truncate};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  & strong {
    color: ${colors.text};
    font-weight: ${fontWeight.medium};
  }
`;

const Rating = styled.div<{ $invalid: boolean }>`
  padding: ${spacing.sm} ${spacing.md};
  border-radius: ${radius.md};
  background: ${colors.surfaceRaised};

  ${({ $invalid }) =>
    $invalid &&
    css`
      background: ${colors.dangerSubtle};
      color: ${colors.danger};
    `}
`;

const Actions = styled.div`
  display: flex;
  flex-direction: column-reverse;
  gap: ${spacing.sm};

  ${breakpoints.sm} {
    flex-direction: row;
    justify-content: flex-end;
  }
`;
