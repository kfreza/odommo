// "+880 1700-000000" → "tel:+8801700000000" (a tel: link needs only "+" and digits)
export const toTelHref = (phone: string) => {
  const digits = [...phone].filter((char) => char === "+" || (char >= "0" && char <= "9")).join("");
  return `tel:${digits}`;
};

// 125000 → "1,25,000" (grouped the way it is written in Bangladesh)
export const formatNumber = (value: number) => new Intl.NumberFormat("en-IN").format(value);

// 1250.5 → "৳1,250.50", 1250 → "৳1,250"
export const formatTaka = (amount: number) =>
  `৳${new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount)}`;
