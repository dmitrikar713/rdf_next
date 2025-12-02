import c from "./loader.module.scss";
export const Loader = () => {
  return (
    <div className={c.wrapper}>
      <div className={c.loader}>
        <svg className={c.loaderSvg} viewBox="0 0 50 50">
          <circle
            className={c.loaderCircle}
            cx="25"
            cy="25"
            r="20"
            fill="none"
            strokeWidth="4"
          ></circle>
        </svg>
      </div>
    </div>
  );
};
