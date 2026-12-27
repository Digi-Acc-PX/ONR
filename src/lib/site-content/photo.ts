export const PHOTO_LIBRARY = "/media/nandana/lib";

/** A photo is either a picture from the estate library (by name) or an address. */
export const isPhotoAddress = (photo: string) => /^(\/|https?:\/\/|data:image\/)/.test(photo);

/** The file to load: "w" is the wide cut, "t" the tall one. Uploaded pictures have one cut. */
export function photoSrc(photo: string, shape: "w" | "t"): string {
  return isPhotoAddress(photo) ? photo : `${PHOTO_LIBRARY}/${photo}-${shape}.jpg`;
}
