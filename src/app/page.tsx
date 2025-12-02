import { Categories } from "./main/widgets/categories/categories";
import { OftenCarousel } from "./main/widgets/often-carousel/often";
import styles from "./page.module.css";
import { OrderBullets } from "./main/widgets/order/order";

export default function Home() {
  return (
    <div className={styles.page}>
      <Categories />
      <OftenCarousel />
      <OrderBullets />
    </div>
  );
}
