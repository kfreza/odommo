// One size for every form control on the site (inputs, selects, textareas).
// Passed through className so it overrides the shadcn defaults via tailwind-merge.
// The data-[size=default] part beats the select trigger's own `data-[size=default]:h-8`.
export const fieldClass = "h-11 data-[size=default]:h-11 w-full rounded-xl bg-(--cs_card_color) px-3.5 text-sm disabled:bg-(--cs_muted_bg) disabled:text-(--cs_heading_color) disabled:opacity-100";

export const textareaClass = "min-h-32 w-full rounded-xl bg-(--cs_card_color) px-3.5 py-3 text-sm";
