import c from "./section.module.scss";
interface ISection {
  children: React.ReactNode;
  noMT?: boolean;
  noMB?: boolean;
  title?: string | undefined;
  noPadding?: boolean;
  className?: string;
}
export const Section = ({
  children,
  noMB = false,
  noMT = false,
  noPadding = false,
  className = "",
  title,
}: ISection) => {
  return (
    <div
      className={`
      ${c.section}  
      ${noMT ? c.noMT : ""} 
      ${noMB ? c.noMB : ""} 
      ${className}`}
    >
      <div className={`${c.container} ${noPadding && c.noPadding}`}>
        {title !== undefined ? <h2 className={c.title}>{title}</h2> : null}
        {children}
      </div>
    </div>
  );
};
