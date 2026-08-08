const formatDate = (dateObj) => {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(dateObj);
};

export default formatDate;
