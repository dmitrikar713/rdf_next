import { Section } from "@/components/section/section";
import c from "./contacts.module.scss";
import { Yamap } from "./map";
import { ServerError } from "@/components";
import { api } from "@/api";

export default async function Contacts() {
  const contactsResponse = await api.get("/contacts");
  const mapResponse = await api.get("/organizations");

  if (!contactsResponse.success || !mapResponse.success) {
    return <ServerError />;
  }

  const { phone, email, inn } = contactsResponse?.data[0];
  const contacts = [
    {
      title: "Телефон для связи",
      content: phone,
    },
    {
      title: "Почта",
      content: email,
    },
    {
      title: "ИНН",
      content: inn,
    },
  ];
  return (
    <Section title="Контакты" className={c.section}>
      <div className={c.contacts}>
        {contacts.map((contact, index) => (
          <div key={index + "wrapper"} className={c.contact}>
            <p key={index + "title"} className={c.contactTitle}>
              {contact.title}
            </p>
            <p key={index + "content"} className={c.contactContent}>
              {contact.content}
            </p>
          </div>
        ))}
      </div>
      <Yamap data={mapResponse.data[0]} />
    </Section>
  );
}
