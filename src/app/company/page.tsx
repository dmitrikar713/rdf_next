import { BulletPoint, IBulletPoint, ServerError } from "@/components";
import c from "./company.module.scss";

import { Section } from "@/components/section/section";
import { api } from "@/api";
import { ValuesMobile, AdvantagesTabs, AdvantagesCarousel } from "./components";

export default async function Company() {
  const response = await api.get("/static-pages?slug=about_company");

  if (!response.success) {
    return <ServerError />;
  }
  const { title, blocks, description } = response?.data;

  const { text: introText, image: introImage } = blocks.find(
    (b: any) => b.type == "intro"
  );
  const { title: missionTitle, text: missionText } = blocks.find(
    (b: any) => b.type == "mission"
  );
  const { title: historyTitle, text: historyText } = blocks.find(
    (b: any) => b.type == "history"
  );
  const { title: advantagesTitle, lists: advantagesList } = blocks.find(
    (b: any) => b.type == "advantage"
  );

  const values = blocks.filter((b: any) => b.type == "value");
  const valuesTitle = values[0].title;

  return (
    <div>
      <Section noMT noPadding className={c.heroSection}>
        <div className={c.heroContainer}>
          <div className={c.heroLeft}>
            <h1>{title}</h1>
            <h2> {description}</h2>
            <p>{introText}</p>
          </div>
          <div className={c.heroRight}>
            <div className={c.heroImgWrapper}>
              <img src={introImage} alt="introImage" />
            </div>
          </div>
        </div>
      </Section>
      <Section>
        <div className={c.mission}>
          <h2>{missionTitle}</h2>
          <p>{missionText}</p>
        </div>
      </Section>
      <Section title={historyTitle}>
        <p>{historyText}</p>
      </Section>
      <Section title={valuesTitle}>
        <div className={c.values}>
          {values.map((value: any, index: number) => (
            <BulletPoint
              key={index}
              title={value.title}
              text={value.text}
              number={index + 1}
            />
          ))}
        </div>
        <div className={c.valuesMobile}>
          <ValuesMobile {...{ values }} />
        </div>
      </Section>
      <Section title={advantagesTitle} noMB>
        {" "}
      </Section>
      <Section className={c.bonusesWrapper} noMB noPadding>
        <div className={c.bonuses}>
          <AdvantagesTabs advantages={advantagesList} />
        </div>
        <div className={c.bonusesMobile}>
          <AdvantagesCarousel advantages={advantagesList} />
        </div>
      </Section>
    </div>
  );
}
