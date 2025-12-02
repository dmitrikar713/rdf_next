"use client";
import { Tabs } from "@mantine/core";
import t from "./advantages.module.scss";
import { parseHtmlToReact } from "@/utils/html";

export const AdvantagesTabs = ({
  advantages,
}: {
  advantages: Array<{
    icon: string;
    subtitle: string;
    text: string;
  }>;
}) => {
  return (
    <Tabs
      orientation="vertical"
      variant="unstyled"
      defaultValue={advantages[0].text}
      classNames={t}
      style={{
        borderRight: "1px solid #2F2F2F26",
      }}
    >
      <Tabs.List style={{ borderRight: "1px solid #2F2F2F26" }}>
        {advantages.map((adv, index) => (
          <Tabs.Tab value={adv.text} key={index}>
            {adv.text}
          </Tabs.Tab>
        ))}
      </Tabs.List>

      {advantages.map((adv, index) => (
        <Tabs.Panel value={adv.text} key={index}>
          <div className={t.tabsContent}>
            <img src={adv.icon} alt="tabimg" />
            <h4>{adv.text}</h4>
            <div>{parseHtmlToReact(adv.subtitle.replaceAll("<br>", "\n"))}</div>
          </div>
        </Tabs.Panel>
      ))}
    </Tabs>
  );
};
