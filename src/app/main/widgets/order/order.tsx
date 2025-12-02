import { Section } from "@/components/section/section";
import c from "./order.module.scss";
import {
  BulletPoint,
  IBulletPoint,
} from "@/components/bulletPoint/bulletPoint";
import { api } from "@/api";
import { ServerError } from "@/components/serverError";
import { Carousel } from "@mantine/carousel";
import { OrderCarousel } from "./carousel";

export const OrderBullets = async () => {
  const resp = await api.get("/order-steps");
  const points = resp?.data;

  if (!points) return <ServerError />;

  return (
    <>
      <Section title="Как заказать?" noMB>
        {" "}
      </Section>
      <Section className={c.grey} noMB>
        <div className={c.orderDesktop}>
          {(points as Array<any>).map((bullet: any) => (
            <BulletPoint
              number={bullet.step}
              title={bullet.title}
              text={bullet.description}
              key={bullet.id}
            />
          ))}
        </div>
        <OrderCarousel points={points} />
      </Section>
    </>
  );
};
