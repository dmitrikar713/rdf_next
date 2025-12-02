import { Section, ServerError } from "@/components";
import c from "./categories.module.scss";
import { Category, ICategory } from "./components/category";
import { api } from "@/api";

export const Categories = async () => {
  const response = await api.get("/menu/categories/main");

  if (!response.success) {
    return <ServerError />;
  }

  const list = response?.data;
  return (
    <Section noMT className={c.section}>
      <div className={c.container}>
        {list.map((cat: any) => (
          <Category
            id={cat.id}
            key={cat.title}
            brands={cat.brands}
            imgUrl={cat.icon}
            name={cat.title}
          />
        ))}
      </div>
    </Section>
  );
};
