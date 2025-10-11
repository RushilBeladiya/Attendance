import { UserDetailsType } from "../context";

export const isEmpty = (value: any): boolean => {
  if (value == null) return true; // null or undefined

  if (typeof value === "string") {
    return value.trim() === "";
  }

  if (Array.isArray(value)) {
    return value.length === 0;
  }

  if (typeof value === "object") {
    return Object.keys(value).length === 0;
  }

  return false;
};

export const isString = (value: any): boolean => {
  return typeof value === "string" || value instanceof String;
};

export const getUserRole = ({ user }: { user: UserDetailsType }) => {
  let role = { admin: false, customer: false, staff: false };

  switch (user?.role?.role_name) {
    case "Admin":
      return { ...role, admin: true };
    case "Staff":
      return { ...role, staff: true };
    case "Customer":
      return { ...role, customer: true };
    default:
      return { ...role };
  }
};

export const isTrue = (value: any): boolean => {
  return (
    value === true ||
    value === "true" ||
    value === 1 ||
    value === "1" ||
    value === "Yes"
  );
};
