import c from "./adress.module.scss";
import { Text } from "@mantine/core";

export function Adress({ address }: { address: string }) {
  return (
    <div className={c.Adress}>
      <Text className={c.City}>г. Обнинск</Text>
      {/* <Text className={c.FullAdress}>{address}</Text> */}
      <Text className={c.FullAdress}>{address}</Text>
    </div>
  );
}
