function required(key) {
  const value = import.meta.env[key];
  if (!value) throw new Error(`Missing environment variable: ${key}`);
  return value;
}

export const EMAILJS_SERVICE_ID = required("VITE_EMAILJS_SERVICE_ID");
export const EMAILJS_TEMPLATE_ID = required("VITE_EMAILJS_TEMPLATE_ID");
export const EMAILJS_USER_ID = required("VITE_EMAILJS_USER_ID");
