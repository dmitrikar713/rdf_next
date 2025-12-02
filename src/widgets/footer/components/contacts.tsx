import c from "./contacts.module.scss";

export function Contacts({
  phone,
  social_links,
}: {
  phone: string;
  social_links: Array<{
    name: string;
    url: string;
    icon: string;
    order: number;
  }>;
}) {
  return (
    <div className={c.Contacts}>
      <a href={`tel:+${phone.replace(/\D/g, "")}`} className={c.ContactsPhone}>
        {phone}
      </a>
      <div className={c.ContactsIcons}>
        {social_links.map((link) => {
          return (
            <a
              key={link.url}
              className={c.ContactsIcon}
              style={{
                background: `url(${link.icon})`,
                backgroundSize: "100%",
              }}
              href={link.url}
            ></a>
          );
        })}
      </div>
    </div>
  );
}
