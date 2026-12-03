function generateInvoiceId(existingIdsSet) {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const digits = "0123456789";

  // Max possible unique combinations = 26^2 * 10^4 = 6,760,000
  if (existingIdsSet.size >= 6760000) {
    throw new Error("Maximum unique ID capacity reached for this format.");
  }

  while (true) {
    let id = "";

    // Add 2 random uppercase letters
    for (let i = 0; i < 2; i++) {
      id += letters.charAt(Math.floor(Math.random() * letters.length));
    }

    // Add 4 random digits
    for (let i = 0; i < 4; i++) {
      id += digits.charAt(Math.floor(Math.random() * digits.length));
    }

    // Check if the ID has already been used
    if (!existingIdsSet.has(id)) {
      return id;
    }
  }
}

export default generateInvoiceId;
