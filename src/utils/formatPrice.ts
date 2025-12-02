export function formatPrice(str: string) {
  // Удаляем все существующие пробелы
  const cleanStr = str.replace(/\s/g, "");

  // Используем регулярное выражение для добавления пробелов
  return cleanStr.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
