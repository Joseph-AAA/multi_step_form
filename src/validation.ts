export type FormData = {
  name: string;
  email: string;
  phone: string;
};

/* Letters from any language (José, O'Brien, မောင်မောင်), plus spaces, ' . and - */
export const isNameValid = (name: string) =>
  /^\p{L}[\p{L}\p{M}\s'’.-]*$/u.test(name.trim());

export const isEmailValid = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

export const isPhoneValid = (phone: string) =>
  /^\+?[0-9\s-]{7,20}$/.test(phone.trim());

export const isFormValid = ({ name, email, phone }: FormData) =>
  isNameValid(name) && isEmailValid(email) && isPhoneValid(phone);
