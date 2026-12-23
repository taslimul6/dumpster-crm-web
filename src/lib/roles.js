export const ROLES = { admin: "admin", operator: "operator", customer: "customer" };

const HOMES = { admin: "/admin/dashboard", operator: "/operator/dashboard", customer: "/dashboard" };

export const homeFor = (role) => HOMES[role] || HOMES.customer;

export const PHONE_PATTERN = /^\+?[0-9\s-]{7,15}$/;
