"use client";
import c from "./header.module.scss";
import HeaderLink from "./components/link";
import Logo from "./components/logo";
import { routes } from "@/routes";
import Cart from "@/assets/icons/cart.svg";
import Cross from "@/assets/icons/cross.svg";
import Burger from "@/assets/icons/burger.svg";
import { IconButton } from "@/components/iconButton";
import { ContactsInfoMini, FooterResponseData } from "../footer/footer";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useAppSelector } from "@/providers";
import { SearchField } from "./components/searchField";
import { usePathname } from "next/navigation";

export function Header({ data }: { data: FooterResponseData }) {
  const [open, setOpen] = useState<boolean>(false);

  const pathname = usePathname();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className={c.header}>
      <div className={c.inner}>
        <Logo />
        <SearchField />
        <div className={c.links}>
          {routes.map((linkData) => (
            <HeaderLink key={linkData.label} {...linkData} />
          ))}
        </div>
        <CartButton />
      </div>
      <div className={c.tablet}>
        <Logo />
        <SearchField />
        <div className={c.tabletButtonsWrapper}>
          <IconButton icon={Burger} onClick={() => setOpen(!open)} />
          <CartButton />
        </div>
      </div>

      <div className={c.mobile}>
        <div className={c.mobileTop}>
          <Logo mobile />
          <div className={c.mobileButtonsWrapper}>
            <IconButton icon={Burger} onClick={() => setOpen(!open)} />
            <CartButton />
          </div>
        </div>
        <SearchField />
      </div>

      {open ? (
        <div className={c.modal}>
          <div className={c.modalBg} />
          <div className={c.modalContainer}>
            <div className={c.closeButtonWrapper}>
              <IconButton
                variant="transparent"
                icon={Cross}
                onClick={() => setOpen(!open)}
              />
            </div>

            <div className={c.modalLinks}>
              {routes.map((linkData) => (
                <HeaderLink
                  key={linkData.label}
                  {...linkData}
                  onClick={() => setOpen(false)}
                />
              ))}
            </div>
            <ContactsInfoMini {...data} key={"ContactsInfoMini"} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

const CartButton = () => {
  const cartItems = useAppSelector((state) => state.cart.items);
  return (
    <Link href={"/cart"} style={{ position: "relative" }}>
      <IconButton icon={Cart} />
      {cartItems.length > 0 ? (
        <div className={c.cartItemsCount}>{cartItems.length}</div>
      ) : null}
    </Link>
  );
};
