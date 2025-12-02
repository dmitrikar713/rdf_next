import c from "./company.module.scss";
import { Text } from "@mantine/core";

export function Company({
  inn,
  name_with_year,
}: {
  name_with_year: string;
  inn: string;
}) {
  return (
    <div className={c.Company}>
      <Text className={c.INN}>ИНН {inn}</Text>
      <Text className={c.C}>{name_with_year}</Text>
    </div>
  );
}
