import {
  type UseControllerProps,
  useController,
  type FieldValues,
} from "react-hook-form";
import { Input as $Input, type InputProps as $InputProps } from "@mantine/core";

export type InputProps<T extends FieldValues> = UseControllerProps<T> &
  $InputProps & { placeholder: string };

export function Input<T extends FieldValues>({
  name,
  control,
  defaultValue,
  rules,
  shouldUnregister,
  ...props
}: InputProps<T>) {
  const {
    field: { value, ...field },
    fieldState,
  } = useController<T>({
    name,
    control,
    defaultValue,
    rules,
    shouldUnregister,
  });

  return (
    <$Input
      value={value}
      error={fieldState.error?.message}
      {...field}
      {...props}
      minLength={name == "phone" ? 16 : undefined}
      onChange={(e) => {
        if (name == "phone") {
          field.onChange(formatPhone(e.target.value));
        } else {
          field.onChange(e.target.value);
        }
      }}
    />
  );
}

function formatPhone(value: string) {
  const cleaned = value.replace(/[^\d+]/g, "");
  if (!cleaned.startsWith("+7")) {
    return "+7 ";
  }

  const numbers = cleaned.slice(2).replace(/\D/g, "");
  let formatted = "+7";

  if (numbers.length > 0) {
    formatted += " " + numbers.slice(0, 3);
  }
  if (numbers.length > 3) {
    formatted += " " + numbers.slice(3, 6);
  }
  if (numbers.length > 6) {
    formatted += " " + numbers.slice(6, 8);
  }
  if (numbers.length > 8) {
    formatted += " " + numbers.slice(8, 10);
  }

  return formatted;
}
