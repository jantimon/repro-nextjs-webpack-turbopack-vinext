import { useRouter } from "next/router";
import { styled } from "@yak/react";
import { breakpoints, fontSize, truncate } from "@example/theme";
import { Button, Icon } from "@example/ui";

type CheckoutButtonProps = { fullWidth?: boolean };

export function CheckoutButton({ fullWidth = false }: CheckoutButtonProps) {
  const router = useRouter();

  return (
    <Button
      size="lg"
      fullWidth={fullWidth}
      onClick={() => void router.push("/checkout")}
      icon={<Icon name="lock" size={18} />}
    >
      <Label>Go to secure checkout</Label>
    </Button>
  );
}

const Label = styled.span`
  ${truncate};
  font-size: ${fontSize.md};

  ${breakpoints.md} {
    font-size: ${fontSize.lg};
  }
`;
