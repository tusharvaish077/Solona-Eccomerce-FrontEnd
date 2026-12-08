export const uploadToCloudinary = async (pics: File): Promise<string | null> => {
  const cloud_name = "ddtvoqj4n";
  const upload_preset = "solona_ecom";

  if (!pics) {
    console.error("error : pics not found");
    return null;
  }

  const data = new FormData();
  data.append("file", pics);
  data.append("upload_preset", upload_preset);
  data.append("cloud_name", cloud_name);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`,
    {
      method: "POST",
      body: data,
    }
  );

  if (!res.ok) {
    throw new Error("Cloudinary upload failed");
  }

  const fileData = await res.json();
  return fileData.secure_url || fileData.url || null;
};