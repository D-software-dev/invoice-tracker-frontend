import Dexie from "dexie";
import mockInvoices from "./mocks/invoiceMock";

const db = new Dexie("MyDatabase");

db.version(1).stores({
  //   users: "++id, name, email",
  //   posts: "++id, title, content, use"rId",
  invoices:
    "++id, invoiceId, clientName, invoiceDate, clientEmail, invoiceStatus",
});

db.on("populate", (transaction) => {
  transaction.invoices.bulkAdd(mockInvoices);
});

export default db;
