export const formatDate = (createdAt) => {
  const date = new Date(createdAt);
  return date.toLocaleDateString("ja-JP");
};
