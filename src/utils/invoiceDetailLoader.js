// import db from "../db";

const invoiceDetailLoader = async ({ params }) => {
  // const id = parseInt(params.id, 10);
  const id = params.id;
  const invoiceIdPattern = /^[A-Z]{2}\d{4}$/; // Example pattern: DE2341

  if (!invoiceIdPattern.test(id)) {
    throw new Response("Invalid ID Format", { status: 400 });
  }

  // const invoice = await db.invoices.get(invoiceId);

  // // If the item doesn't exist in IndexedDB, throw a 404 response
  // if (!invoice) {
  //   throw new Response("Invoice Not Found", { status: 404 });
  // }

  // return { invoice, invoiceId };
  return { id };
};

export default invoiceDetailLoader;
