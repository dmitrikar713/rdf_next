import { Section } from "@/components/section/section";
import c from "./guarantee.module.scss";
import { BulletPoint } from "@/components/bulletPoint/bulletPoint";
import { api } from "@/api";
import { ServerError } from "@/components";
import { parseHtmlToReact } from "@/utils/html";

export default async function Guarantee() {
  const response = await api.get("/static-pages?slug=warranty_return");

  if (!response.success) {
    return <ServerError />;
  }

  const { title, description, blocks } = response?.data;
  const blockByType = (typeName: string) =>
    blocks.find((b: any) => b.type === typeName);
  const blocksByType = (typeName: string) =>
    blocks.filter((b: any) => b.type === typeName);

  const { text: introText } = blockByType("intro");
  const { title: conditionsTitle } = blockByType("section");
  const conditions = blocksByType("condition");
  const { title: processTitle, text: processText } = blockByType("process");

  return (
    <div className={c.page}>
      <Section noMB noMT>
        <h1 className={c.title}>{title}</h1>
      </Section>
      <Section title={description} noMT>
        <p className={c.ourG}>{introText}</p>
      </Section>
      <Section title={conditionsTitle}>
        <div className={c.bullets}>
          {conditions.map((c: any, index: number) => (
            <BulletPoint
              key={c.order}
              number={index + 1}
              title={c.title}
              text={
                c.text +
                `<ul>${c.lists
                  .map((li: any) => "<li>" + li.text + "</li>")
                  .join("")}</ul>`
              }
            />
          ))}
        </div>
      </Section>
      <Section title={processTitle}>
        <p className={c.ourG}>{parseHtmlToReact(processText)}</p>
      </Section>
    </div>
  );
}
