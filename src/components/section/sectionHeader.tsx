import c from "./section.module.scss";

export const SectionHeader = ({ title }: { title: string }) => {
  return <h2 className={c.title}>{title}</h2>;
};
