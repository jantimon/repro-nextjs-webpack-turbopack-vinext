import { useEffect, useRef, type ReactNode } from "react";
import { styled } from "@yak/react";
import { breakpoints, colors, focusRing, radius, shadow, spacing } from "@example/theme";
import { Heading } from "./Heading";
import { Icon } from "./Icon";
import { IconButton } from "./IconButton";

type Size = "sm" | "md" | "lg";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: Size;
};

const widths: Record<Size, string> = { sm: "420px", md: "560px", lg: "800px" };

export function Dialog({ open, onClose, title, children, size = "md" }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <Modal
      ref={dialogRef}
      aria-label={title}
      $width={widths[size]}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <Top>
        <Heading level={2} size="md">
          {title}
        </Heading>
        <IconButton label="Close" icon={<Icon name="close" />} onClick={onClose} />
      </Top>
      <Body>{open && children}</Body>
    </Modal>
  );
}

const Modal = styled.dialog<{ $width: string }>`
  ${focusRing};
  width: 100%;
  max-width: 100%;
  max-height: 100%;
  margin: auto 0 0;
  padding: 0;
  border: 0;
  border-radius: ${radius.lg} ${radius.lg} 0 0;
  background: ${colors.surface};
  box-shadow: ${shadow.lg};
  color: ${colors.text};

  &::backdrop {
    background: ${colors.overlay};
  }

  ${breakpoints.md} {
    width: ${({ $width }) => $width};
    max-height: 85vh;
    margin: auto;
    border-radius: ${radius.lg};
  }
`;

const Top = styled.header`
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  padding: ${spacing.md} ${spacing.lg};
  border-bottom: 1px solid ${colors.border};
  background: ${colors.surface};
`;

const Body = styled.div`
  padding: ${spacing.lg};

  ${breakpoints.md} {
    padding: ${spacing.xl};
  }
`;
