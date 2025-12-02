import c from "./footer.module.scss";
import { Section } from "@/components/section/section";
import { Company } from "./components/company";
import { Contacts } from "./components/contacts";
import { Adress } from "./components/adress";

export interface FooterResponseData {
  contact: {
    id: number;
    phone: string;
    email: string;
    inn: string;
  };
  organization: {
    id: number;
    name: string;
    address: string;
    latitude: string;
    longitude: string;
    comment: string | null;
    name_with_year: string;
  };
  social_links: Array<{
    name: string;
    url: string;
    icon: string;
    order: number;
  }>;
}

export default async function Footer({ data }: { data: FooterResponseData }) {
  const { contact, social_links, organization } = data;
  const { inn, phone } = contact;
  const { name_with_year, address } = organization;

  return (
    <Section noMB noMT className={c.FooterSection}>
      <div className={c.Footer}>
        {/* <FooterForm /> */}
        <div className={c.ContactsWrapper}>
          <Contacts {...{ phone, social_links }} />
        </div>
        <div className={c.AdressInfoWrapper}>
          <Adress {...{ address }} />
          <Company {...{ name_with_year, inn }} />
        </div>

        <ContactsInfoMini {...data} />
      </div>
    </Section>
  );
}

export function ContactsInfoMini(data: FooterResponseData) {
  const { contact, social_links, organization } = data;
  const { inn, phone } = contact;
  const { name_with_year, address } = organization;

  return (
    <div className={c.ContactsInfoMini}>
      <Adress {...{ address }} />
      <Contacts {...{ phone, social_links }} />
      <Company {...{ name_with_year, inn }} />
    </div>
  );
}
