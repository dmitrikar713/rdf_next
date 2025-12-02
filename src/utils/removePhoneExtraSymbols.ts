export function removePhoneExtraSymbols(phone: string) {
  // Удаляем все нецифровые символы
  const digitsOnly = phone.replace(/\D/g, "");

  // Удаляем первую цифру (7) и возвращаем результат
  return digitsOnly.substring(1);
}
