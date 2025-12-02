"use client";

import c from "./success.module.scss";
import Image from "next/image";
import successImg from "@/assets/icons/order-success.svg";
import Link from "next/link";

export default function CartSuccess() {
  return (
    <div className={c.successWrapper}>
      <div className={c.successContainer}>
        <Image src={successImg} alt="success" />
        <h1>Заявка успешно отправлена</h1>
        <p>Наш менеджер скоро свяжется с Вами</p>
        <Link href="/" style={{ textDecoration: "underline" }}>
          Вернуться на главную
        </Link>
      </div>
    </div>
  );
}
