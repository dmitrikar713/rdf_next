import Link from "next/link";
import c from "./link.module.scss";

export type LinkData = {
  link: string;
  label: string;
  onClick: () => void;
};

export default function HeaderLink({ link, label }: LinkData) {
  return (
    <Link href={link} className={c.link} key={label}>
      <span className={c.inner}>{label}</span>
    </Link>
  );
}
