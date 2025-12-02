import { parseHtmlToReact } from "@/utils/html";
import c from "./bulletPoint.module.scss";

export type IBulletPoint = {
  title: string;
  text?: string | undefined;
  number: number;
};
export const BulletPoint = ({ title, text, number }: IBulletPoint) => {
  return (
    <div className={c.container}>
      <span className={c.number}>{number}</span>
      <h4 className={c.title}>{title}</h4>
      {text && <div className={c.text}>{parseHtmlToReact(text)}</div>}
    </div>
  );
};
