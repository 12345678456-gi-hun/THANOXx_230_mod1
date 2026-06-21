"use client";

export interface UploadProgressCallback {
  (percent: number): void;
}

export interface UploadResult {
  url: string;
  publicId: string;
  bytes: number;
}

/**
 * Uploads a file directly to Cloudinary from the browser.
 * 1. Asks our own /api/cloudinary/sign route for a one-time signature
 *    (this is where auth + tier-based size limits are enforced).
 * 2. Uploads straight to Cloudinary using that signature.
 * The API secret never enters this file or the browser at all.
 */
export async function uploadToCloudinary(
  file: File,
  folder: "mods/files" | "mods/thumbnails" | "mods/models" | "avatars",
  resourceType: "raw" | "image" | "auto",
  onProgress?: UploadProgressCallback
): Promise<UploadResult> {
  const signRes = await fetch("/api/cloudinary/sign", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ folder, resourceType }),
  });

  if (!signRes.ok) {
    const { error } = await signRes.json();
    throw new Error(error || "Could not start upload. Please log in and try again.");
  }

  const { signature, timestamp, cloudName, apiKey, folder: signedFolder, uploadPreset, maxBytes } =
    await signRes.json();

  if (file.size > maxBytes) {
    const maxMb = Math.round(maxBytes / (1024 * 1024));
    throw new Error(`File exceeds your ${maxMb}MB upload limit. Go Premium for more room.`);
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", apiKey);
  formData.append("timestamp", String(timestamp));
  formData.append("signature", signature);
  formData.append("folder", signedFolder);
  formData.append("upload_preset", uploadPreset);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(
      "POST",
      `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`
    );

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        const res = JSON.parse(xhr.responseText);
        resolve({ url: res.secure_url, publicId: res.public_id, bytes: res.bytes });
      } else {
        reject(new Error("Upload to Cloudinary failed. Please try again."));
      }
    };

    xhr.onerror = () => reject(new Error("Network error during upload."));
    xhr.send(formData);
  });
}
