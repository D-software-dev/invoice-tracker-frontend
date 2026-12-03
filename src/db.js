import Dexie from "dexie";

const db = new Dexie("MyDatabase");

db.version(1).stores({
  //   users: "++id, name, email",
  //   posts: "++id, title, content, use"rId",
  invoices:
    "++id, invoiceId, clientName, invoiceDate, clientEmail, invoiceStatus",
});

export default db;
