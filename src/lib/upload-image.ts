type ImgbbResponse = {
  success?: boolean;
  data?: { url?: string; display_url?: string };
};

// Uploads an image to ImgBB and returns its https URL. Throws an Error with a message fit for a toast.
export const uploadImage = async (file: File): Promise<string> => {
  const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!apiKey) {
    console.error("NEXT_PUBLIC_IMGBB_API_KEY is not set in .env.local");
    throw new Error("Photo upload is not set up yet.");
  }

  const body = new FormData();
  body.append("image", file);

  let result: ImgbbResponse | null = null;
  try {
    const response = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      body,
    });
    if (response.ok) result = (await response.json()) as ImgbbResponse;
  } catch {
    // Network error: handled below like any failed upload
  }

  const url = result?.data?.display_url ?? result?.data?.url;
  if (!url) {
    throw new Error("The photo could not be uploaded. Please try again.");
  }
  return url;
};
