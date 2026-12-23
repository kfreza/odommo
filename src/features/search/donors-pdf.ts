import { siteConfig } from "@/config/site";
import type { DonorSearchValues } from "./search.schema";
import type { Donor } from "./search.types";

// A4 in millimetres
const MARGIN = 14;
const PAGE_WIDTH = 210;
const PAGE_BOTTOM = 280;
const ROW_HEIGHT = 9;

type Column = { title: string; x: number; width: number; value: (donor: Donor, index: number) => string };

const getColumns = (hasEmails: boolean): Column[] => [
  { title: "#", x: MARGIN, width: 10, value: (_donor, index) => String(index + 1) },
  { title: "Name", x: 24, width: hasEmails ? 48 : 80, value: (donor) => donor.name },
  { title: "Blood", x: hasEmails ? 74 : 106, width: 14, value: (donor) => donor.bloodGroup },
  {
    title: "Location",
    x: hasEmails ? 90 : 122,
    width: hasEmails ? 46 : 74,
    value: (donor) => `${donor.upazila}, ${donor.district}`,
  },
  ...(hasEmails ? [{ title: "Email", x: 138, width: 58, value: (donor: Donor) => donor.email ?? "" }] : []),
];

// The PDF's built-in font only has Latin letters
const isLatin = (text: string) => [...text].every((char) => char.codePointAt(0)! <= 255);

// Draws text with the browser's fonts, so Bangla names come out right. Returns a picture and its size in mm.
const textToImage = (text: string, heightMm: number) => {
  const scale = 12; // pixels per mm: sharp when printed
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d")!;
  const font = `${heightMm * 0.62 * scale}px "Noto Sans Bengali", "Nirmala UI", Vrinda, sans-serif`;
  context.font = font;
  canvas.width = Math.ceil(context.measureText(text).width) + 2;
  canvas.height = heightMm * scale;
  context.font = font; // resizing a canvas clears its settings
  context.fillStyle = "#1e293b";
  context.textBaseline = "middle";
  context.fillText(text, 0, canvas.height / 2);
  return { data: canvas.toDataURL("image/png"), width: canvas.width / scale };
};

// O+ in Cox's Bazar → "odommo-donors-o-positive-coxs-bazar.pdf"
const getFileName = ({ bloodGroup, district, upazila }: DonorSearchValues) => {
  const group = bloodGroup.endsWith("+") ? bloodGroup.replace("+", " positive") : bloodGroup.replace("-", " negative");
  const parts = ["odommo donors", group, district, upazila].filter(Boolean).join(" ");
  return `${parts.toLowerCase().replaceAll("'", "").replaceAll(" ", "-")}.pdf`;
};

export const downloadDonorsPdf = async (donors: Donor[], search: DonorSearchValues) => {
  // Loaded on demand: most visitors never download a PDF
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  const columns = getColumns(donors.some((donor) => donor.email));

  const drawText = (text: string, x: number, y: number, maxWidth: number) => {
    if (isLatin(text)) {
      // Long text is cut to its column instead of running into the next one
      let fitted = text;
      while (fitted.length > 1 && doc.getTextWidth(fitted) > maxWidth) fitted = fitted.slice(0, -1);
      doc.text(fitted === text ? text : `${fitted.slice(0, -1)}...`, x, y);
      return;
    }
    const image = textToImage(text, 6);
    const width = Math.min(image.width, maxWidth);
    doc.addImage(image.data, "PNG", x, y - 4.2, width, 6 * (width / image.width));
  };

  const drawTableHeader = (y: number) => {
    doc.setFillColor(185, 28, 28);
    doc.rect(MARGIN - 2, y - 6, PAGE_WIDTH - 2 * MARGIN + 4, ROW_HEIGHT, "F");
    doc.setFont("helvetica", "bold").setFontSize(9).setTextColor(255, 255, 255);
    columns.forEach((column) => doc.text(column.title, column.x, y));
    doc.setFont("helvetica", "normal").setTextColor(30, 41, 59);
  };

  const area = search.upazila ? `${search.upazila}, ${search.district}` : search.district;
  const today = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(new Date());

  doc.setFont("helvetica", "bold").setFontSize(18).setTextColor(185, 28, 28);
  doc.text(siteConfig.name, MARGIN, 20);
  doc.setFontSize(13).setTextColor(30, 41, 59);
  doc.text(`${search.bloodGroup} blood donors in ${area}${search.eligible ? " who can donate now" : ""}`, MARGIN, 29);
  doc.setFont("helvetica", "normal").setFontSize(9).setTextColor(71, 85, 105);
  doc.text(`${donors.length} ${donors.length === 1 ? "donor" : "donors"}, downloaded on ${today}`, MARGIN, 35);

  let y = 46;
  drawTableHeader(y);
  donors.forEach((donor, index) => {
    y += ROW_HEIGHT;
    if (y > PAGE_BOTTOM) {
      doc.addPage();
      y = 20;
      drawTableHeader(y);
      y += ROW_HEIGHT;
    }
    columns.forEach((column) => drawText(column.value(donor, index), column.x, y, column.width));
    doc.setDrawColor(237, 228, 224).line(MARGIN - 2, y + 3, PAGE_WIDTH - MARGIN + 2, y + 3);
  });

  doc.save(getFileName(search));
};
