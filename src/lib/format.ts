// "+880 1700-000000" → "tel:+8801700000000" (a tel: link needs only "+" and digits)
export const toTelHref = (phone: string) => {
  const digits = [...phone].filter((char) => char === "+" || (char >= "0" && char <= "9")).join("");
  return `tel:${digits}`;
};
