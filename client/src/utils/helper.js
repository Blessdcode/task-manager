export const cn = (...classes) => {
  return classes.filter(Boolean).join(" ");
};

export const getInitials = (username) =>
  (username || "Guest").slice(0, 2).toUpperCase();
