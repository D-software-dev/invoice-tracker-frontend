const formatDate = (dateObj) => {
  // 1. Define your raw date string
  // const rawDate = "2026-09-01";

  // 2. Convert it into a JavaScript Date object
  const dateObject = new Date(dateObj + "T00:00:00");

  // 3. Define your target format options
  const options = {
    day: "2-digit", // "01"
    month: "short", // "Sep"
    year: "numeric", // "2026"
  };

  // 4. Format the date ('en-GB' outputs day-first order)
  return dateObject.toLocaleDateString("en-GB", options);
};

export default formatDate;
