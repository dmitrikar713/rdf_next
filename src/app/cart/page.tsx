import { Section, ServerError } from "@/components";
import c from "./cart.module.scss";
import { Items } from "./widgets/items";
import { Form } from "./widgets/form";
import { Result } from "./widgets/result";
import { api } from "@/api";

export default async function Cart() {
  const responses = await Promise.all(
    ["/delivery-methods", `/payment-methods`].map((url) => api.get(url))
  );

  if (!responses.every((r) => r.success)) {
    return <ServerError />;
  }

  const [deliveryMethodsResp, paymentOptionsResponse] = responses;

  return (
    <div className={c.page}>
      <Section title="Корзина">
        <div className={c.container}>
          <div className={c.left}>
            <Items />
            <Form deliveryOptions={deliveryMethodsResp.data} />
          </div>
          <div className={c.divider}></div>
          <div className={c.right}>
            <Result
              paymentOptions={paymentOptionsResponse.data}
              deliveryOptions={deliveryMethodsResp.data}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
