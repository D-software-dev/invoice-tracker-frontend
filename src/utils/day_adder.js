function addDays(date, days) {
  const result = new Date(date);
  console.log(days + "days");
  console.log(result + "before adding days");
  console.log(result.getDate() + "before adding days");
  console.log(result.getUTCDate() + "before adding days");
  result.setUTCDate(result.getUTCDate() + days);
  console.log(result.toISOString().split("T")[0] + "after adding days");
  return result.toISOString().split("T")[0]; // Format as YYYY-MM-DD
}

export default addDays;
