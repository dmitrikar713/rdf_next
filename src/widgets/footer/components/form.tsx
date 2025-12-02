"use client";
import c from "./form.module.scss";
import { TextInput, Text } from "@mantine/core";
import Arrow from "@/assets/icons/arrow-forward.svg";
import Image from "next/image";
import { Checkbox } from "@/components";
import { useForm } from "@mantine/form";
import { z } from "zod";
import { api } from "@/api";

const schema = z.object({
  email: z.string().email({ message: "Неверный формат Email" }),
  termsOfService: z.literal<boolean>(true),
});

type FooterFormSchemaType = z.infer<typeof schema>;
export function Company() {
  return (
    <div className={c.Company}>
      <Text className={c.INN}>ИНН 38945763894</Text>
      <Text className={c.C}>© R.D.F store, 2025</Text>
    </div>
  );
}

export const FooterForm = () => {
  const form = useForm<FooterFormSchemaType>({
    mode: "controlled",
    initialValues: {
      email: "",
      termsOfService: false,
    },
  });
  return (
    <form
      className={c.Form}
      onSubmit={(val) => {
        val.preventDefault();
        api.post("");
      }}
    >
      <Text className={c.FormCTA}>Хочу получить бесплатную консультацию</Text>
      <TextInput
        className={c.FormInput}
        placeholder="Введите Email"
        key={form.key("email")}
        {...form.getInputProps("email")}
        error={form.errors["email"]}
        rightSection={
          <Image
            src={Arrow}
            alt="Arrow"
            onClick={() => {
              form.onSubmit((values) => console.log(values));
            }}
          />
        }
      />
      <Checkbox
        className={c.FormCheckbox}
        key={form.key("termsOfService")}
        {...form.getInputProps("termsOfService")}
        label={
          <span className={c.FormCheckboxLabel}>
            Оставляя заявку вы принимаете
            <a href="/confidential" style={{ color: "#2AC4F2" }}>
              {" политику конфиденциальности"}
            </a>
          </span>
        }
      />
    </form>
  );
};
