export function createUniqueFileName(originalName: string) {
  const ext = originalName.includes(".") ? originalName.slice(originalName.lastIndexOf(".")) : "";
  const safeExt = ext.toLowerCase().replace(/[^.a-z0-9]/g, "");
  const timestamp = Date.now();
  const randomPart = crypto.randomUUID();
  return `${timestamp}_${randomPart}${safeExt}`;
}
