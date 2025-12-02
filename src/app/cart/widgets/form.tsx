"use client";
import c from "./form.module.scss";

import { useAppDispatch, useAppSelector } from "@/providers";
import { useForm, useWatch } from "react-hook-form";
import { Input } from "./input";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { ReactElement, useEffect, useRef } from "react";
import { setFormData, setIsValid } from "../cartSlice";
import { Radio } from "./radiogr";
import { isEmail } from "validator";

const schema = yup.object({
  email: yup
    .string()
    .matches(
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      "awdawd"
    ),

  termsOfService: yup.boolean(),
  name: yup.string().min(1, "Обязательное поле"),
  phone: yup
    .string()
    .min(1, "Телефон обязателен для заполнения")
    .matches(
      /^\+7 \d{3} \d{3} \d{2} \d{2}$/,
      "Телефон должен быть в формате: +7 999 999 99 99"
    ),
  deliveryOptionId: yup.string(),
  adress: yup.string().min(1, "Обязательное поле"),
  comment: yup.string(),
});

export type CartFormSchemaType = yup.InferType<typeof schema>;

export const initialValues = {
  name: "",
  phone: "+7 ",
  email: "",
  termsOfService: false,
  deliveryOptionId: "1",
  adress: "",
  comment: "",
};

export const Form: React.FC<{
  deliveryOptions: Array<{
    id: number;
    title: string;
    slug: string;
    price: number;
    order: number;
    is_address: number;
    placeholder: string;
  }>;
}> = ({ deliveryOptions }) => {
  const dispatch = useAppDispatch();
  const formDataRedux = useAppSelector((state) => state.cart.form);
  const items = useAppSelector((state) => state.cart.items);

  const {
    control,
    watch,
    handleSubmit,
    formState: { isValid },
  } = useForm<any>({
    // mode: "controlled",
    // validateInputOnChange: true,
    defaultValues: formDataRedux,
    mode: "all",
    resolver: yupResolver(schema),
  });
  const formData = watch();

  const formValues = useWatch({ control });
  const previousFormValues = useRef("");

  useEffect(() => {
    const currentValuesString = JSON.stringify(formValues);

    if (currentValuesString !== previousFormValues.current) {
      previousFormValues.current = currentValuesString;
      dispatch(setFormData(formValues));
    }
  }, [formData, dispatch]);

  useEffect(() => {
    dispatch(setIsValid(isValid));
  }, [isValid]);

  const onSubmit = (data: any) => console.log(data);

  if (items.length === 0) return null;
  return (
    <div className={c.container}>
      <h2>Форма заказа</h2>
      <form action="" className={c.form} onSubmit={handleSubmit(onSubmit)}>
        <div className={c.inputs}>
          <div className={c.singleInput}>
            <p className={c.inputLabel}>
              ФИО <b>*</b>
            </p>
            <Input
              control={control}
              required
              size="md"
              name="name"
              placeholder="Имя"
              classNames={{ input: c.input }}
            />
          </div>

          <div className={c.singleInput}>
            <p className={c.inputLabel}>
              Телефон <b>*</b>
            </p>
            <Input
              control={control}
              name="phone"
              required
              size="md"
              classNames={{ input: c.input }}
              placeholder="Телефон"
            />
          </div>

          <div className={c.singleInput}>
            <p className={c.inputLabel}>
              Email <b>*</b>
            </p>
            <Input
              control={control}
              name="email"
              placeholder="example@mail.ru"
              required
              size="md"
              classNames={{ input: c.input }}
            />
          </div>
        </div>
        <span className={c.divider}></span>
        <div className={c.delivery}>
          <h2>Способ доставки</h2>
          {/* <RadioGroup
            control={control}
            name="deliveryOptionId"
            className={c.radioGroup}
            withAsterisk
          >
            <div className={c.radioGroup}>
              {deliveryOptions.map((o) => (
                <Radio
                  key={o.slug}
                  value={o.id}
                  label={o.title}
                  checked={
                    String(formDataRedux.deliveryOptionId) == String(o.id)
                  }
                />
              ))}
            </div>
          </RadioGroup> */}

          <Radio.Group name="deliveryOptionId" control={control} withAsterisk>
            <div className={c.radioGroup}>
              {deliveryOptions.map((o) => (
                <Radio.Item key={o.slug} value={String(o.id)} label={o.title} />
              ))}
            </div>
          </Radio.Group>
        </div>
        <div className={c.inputs2}>
          <div className={c.singleInput}>
            <p className={c.inputLabel}>
              Адрес <b>*</b>
            </p>
            <Input
              control={control}
              name="adress"
              placeholder="Введите адрес доставки"
              required
              size="md"
              classNames={{ input: c.input }}
            />
          </div>
          <div className={c.singleInput}>
            <p className={c.inputLabel}>Комментарий</p>
            <Input
              control={control}
              name="comment"
              placeholder="Введите комментарий к заказу"
              size="md"
              classNames={{ input: c.input }}
            />
          </div>
        </div>
      </form>
    </div>
  );
};
