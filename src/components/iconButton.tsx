import Image from "next/image";
import { Button, IButton } from "./button/button";

interface IIconButton extends IButton {
  icon: any;
}

export const IconButton = (props: IIconButton) => {
  return (
    <Button {...props} style={{ padding: "8px 16px", borderRadius: "8px" }}>
      <Image src={props.icon} alt="icon" />
    </Button>
  );
};
