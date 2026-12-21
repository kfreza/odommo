import districtsData from "@/data/districts.json";
import upazilasData from "@/data/upazilas.json";

// Source: https://github.com/nuhil/bangladesh-geocode

export type District = { id: string; name: string; bnName: string; lat: number; lon: number };
export type Upazila = { id: string; districtId: string; name: string; bnName: string };

export const DISTRICTS: District[] = districtsData;
export const UPAZILAS: Upazila[] = upazilasData;

// Upazilas of a district, looked up by name (we store names, not ids)
export const getUpazilasByDistrict = (districtName: string): Upazila[] => {
  const district = DISTRICTS.find((item) => item.name === districtName);
  if (!district) return [];
  return UPAZILAS.filter((item) => item.districtId === district.id);
};
