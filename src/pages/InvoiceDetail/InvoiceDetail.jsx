import {
  Link,
  useLoaderData,
  useNavigate,
  useOutletContext,
} from "react-router-dom";
import "./InvoiceDetail.css";
import arrow_left_icon from "../../assets/arrow_left.svg";
import Badge from "../../components/common/Badge";
import formatDate from "../../utils/date_formatter";
import { useLiveQuery } from "dexie-react-hooks";
import db from "../../db";
import { useState } from "react";
import NewInvoiceModal from "../../components/forms/NewInvoiceModal/NewInvoiceModal";
import ConfirmModal from "../../components/forms/ConfirmModal/ConfirmModal";
import addDays from "../../utils/day_adder";
// import invoiceDetailLoader from "../../utils/invoiceDetailLoader";

const InvoiceDetail = () => {
  // const params = useParams();
  // const [id, setId] = useState(null);

  const [openModal, setOpenModal] = useState(false);
  const [openConfirmModal, setOpenConfirmModal] = useState(false);
  const navigate = useNavigate();
  const theme = useOutletContext();

  // 2. Consume data safely pre-fetched by the router loader
  // (Will be null on the '/todos/new' route)
  const { id } = useLoaderData();
  console.log(id);

  const existingInvoice = useLiveQuery(async () => {
    try {
      const invoice = await db.invoices
        .where("invoiceId")
        .equals(`#${id}`)
        .first();
      if (!invoice) {
        throw new Response(`Invoice with ID "${id}" was not found.`, {
          status: 404,
          statusText: "Not Found",
        });
      }

      return invoice;
    } catch (error) {
      console.error("Error fetching invoice:", error);
      return null;
    }
  }, [id]);

  // const existingInvoice = undefined;

  // const existingInvoice = loaderData?.invoice || null;
  console.log("Existing Invoice:", existingInvoice);
  console.log("Invoice ID:", id);
  console.log(typeof id);
  console.log(theme);

  const editMode = () => {
    console.log("Edit mode activated");
    // Implement your edit logic here
    // navigate(`/invoices/${id}/edit`);
    setOpenModal(true);
  };

  const deletehandler = async (id, invoiceId) => {
    // Optional safety confirmation check
    try {
      // Syntax: db.tableName.delete(primaryKey)
      await db.invoices.delete(id);
      console.log("Item deleted from IndexedDB successfully.");
      navigate("/invoices");
    } catch (error) {
      console.error(`Failed to delete ivoice with Id ${invoiceId}`, error);
    }
  };

  const handleMarkAsPaid = async (id) => {
    try {
      const invoice = await db.invoices.get(id);
      if (invoice) {
        invoice.invoiceStatus = "paid";
        await db.invoices.put(invoice);
        console.log(`Invoice with ID "${id}" marked as paid.`);
      } else {
        console.error(`Invoice with ID "${id}" not found.`);
      }
    } catch (error) {
      console.error(`Failed to mark invoice with ID "${id}" as paid.`, error);
      throw new Response(`Failed to mark invoice with ID "${id}" as paid.`, {
        status: 500,
        statusText: "Internal Server Error",
      });
    }
  };

  // if (existingInvoice === undefined) {
  //   return <p>Syncing indexedDB records...</p>;
  // }

  if (existingInvoice === null) {
    console.log("Invoice not found for ID:", id);
    throw new Response(`Invoice with ID "${id}" was not found.`, {
      status: 404,
      statusText: "Not Found",
    });
  }

  return (
    <div className="invoice-detail-wrapper">
      <div className="main-content">
        <Link
          to="/invoices"
          style={{ textDecoration: "none", width: "fit-content" }}
        >
          <img src={arrow_left_icon} />{" "}
          <span style={{ marginLeft: "8px" }}>Go back</span>
        </Link>

        <div className="inner-content">
          <div className="status-with-actions">
            <div className="left">
              <p className="status-label">Status</p>
              <Badge
                inlineSpaceStyle={
                  existingInvoice === undefined
                    ? {
                        backgroundColor: "hsla(233, 31%, 51%, 0.5)",
                        color: "transparent",
                        pointerEvents: "none",
                        userSelect: "none",
                        animation: "pulse 1.5s infinite",
                      }
                    : {}
                }
                invoiceStatus={
                  existingInvoice === undefined
                    ? "unknown"
                    : existingInvoice?.invoiceStatus
                }
              />
            </div>
            <div className="right">
              <button className="edit-btn" onClick={editMode}>
                Edit
              </button>
              <button
                className="delete-btn"
                onClick={
                  () => {
                    setOpenConfirmModal(true);
                    console.log("Delete button clicked, opening confirm modal");
                    console.log(openConfirmModal, "openConfirmModal state");
                  }
                  // deletehandler(existingInvoice.id, existingInvoice.invoiceId)
                }
              >
                Delete
              </button>
              {existingInvoice === undefined ? (
                <button
                  style={{
                    backgroundColor: "hsla(233, 31%, 51%, 0.5)",
                    color: "transparent",
                    pointerEvents: "none",
                    userSelect: "none",
                    animation: "pulse 1.5s infinite",
                  }}
                  onClick={() => handleMarkAsPaid(existingInvoice.id)}
                >
                  Mark as Paid
                </button>
              ) : (
                existingInvoice.invoiceStatus !== "paid" &&
                existingInvoice.invoiceStatus !== "draft" && (
                  <button
                    className="mark-paid-btn"
                    onClick={() => handleMarkAsPaid(existingInvoice.id)}
                  >
                    Mark as Paid
                  </button>
                )
              )}
            </div>
          </div>

          <section
            className={`invoice-details-wrapper ${existingInvoice === undefined ? "loading" : ""}`}
          >
            <div className="invoice-info">
              <div className="invoice-head">
                <p className="invoice-id">
                  <span className="hash">#</span>
                  {existingInvoice === undefined
                    ? "unknown"
                    : existingInvoice?.invoiceId.slice(1)}
                </p>
                <p className="invoice-description">
                  {existingInvoice === undefined
                    ? "unknown"
                    : existingInvoice?.projectDescription}
                </p>
              </div>
              <div className="bill-from-info">
                <p className="street-address">
                  {existingInvoice === undefined
                    ? "unknown"
                    : existingInvoice?.companyStreetAddress}
                </p>
                <p className="city">
                  {existingInvoice === undefined
                    ? "unknown"
                    : existingInvoice?.companyCity}
                </p>
                <p className="post-code">
                  {existingInvoice === undefined
                    ? "unknown"
                    : existingInvoice?.companyPostCode}
                </p>
                <p className="country">
                  {existingInvoice === undefined
                    ? "unknown"
                    : existingInvoice?.companyCountry}
                </p>
              </div>
            </div>
            <div className="invoice-info-extra">
              <div className="invoice-date">
                <p className="label">Invoice Date</p>
                <p className="value">
                  {existingInvoice === undefined
                    ? "13 NOV 2021"
                    : formatDate(existingInvoice?.invoiceDate)}
                </p>
              </div>
              <div className="bill-to-info">
                <p className="label">Bill To</p>
                <p className="value">
                  {existingInvoice === undefined
                    ? "unknown"
                    : existingInvoice?.clientName}
                </p>
                <div className="delivery-details">
                  <p className="street-address">
                    {existingInvoice === undefined
                      ? "unknown"
                      : existingInvoice?.clientStreetAddress}
                  </p>
                  <p className="city">
                    {existingInvoice === undefined
                      ? "unknown"
                      : existingInvoice?.clientCity}
                  </p>
                  <p className="post-code">
                    {existingInvoice === undefined
                      ? "unknown"
                      : existingInvoice?.clientPostCode}
                  </p>
                  <p className="country">
                    {existingInvoice === undefined
                      ? "unknown"
                      : existingInvoice?.clientCountry}
                  </p>
                </div>
              </div>
              <div className="sent-to-info">
                <p className="label">Sent To</p>
                <p className="value">
                  {existingInvoice === undefined
                    ? "unknown"
                    : existingInvoice?.clientEmail}
                </p>
              </div>
              <div className="payment-due-info">
                <p className="label">Payment Due</p>
                <p className="value">
                  {existingInvoice === undefined
                    ? "13 NOV 2021"
                    : formatDate(
                        addDays(
                          existingInvoice.invoiceDate,
                          existingInvoice.paymentTerms,
                        ),
                      )}
                </p>
              </div>
            </div>
            <div className="invoice-items-info">
              <div className="items-details">
                <h4 className="name">Item Name</h4>
                <h4 className="quantity">QTY.</h4>
                <h4 className="price">Price</h4>
                <h4 className="total">Total</h4>
                {existingInvoice === undefined ? (
                  <div className="item loading">
                    <p className="name">Web Design</p>
                    <p className="quantity">2</p>
                    <p className="price">£23000</p>
                    <p className="total">£23000</p>
                  </div>
                ) : (
                  existingInvoice.items?.map((item, index) => (
                    <div className="item" key={index}>
                      <p className="name">{item.name}</p>
                      <p className="quantity">{item.quantity}</p>
                      <p className="price">
                        £{" "}
                        {item.price.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                      <p className="price-and-quantity">
                        {item.quantity} x £{" "}
                        {item.price.toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                      <p className="total">
                        £{" "}
                        {(item.quantity * item.price).toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    </div>
                  ))
                )}
              </div>
              <div className="items-total">
                <p className="total-label">
                  {theme === "dark" ? "Amount Due" : "Grand Total"}
                </p>
                <p
                  className={`total-amount ${existingInvoice === undefined ? "loading" : ""}`}
                >
                  £{" "}
                  {existingInvoice === undefined
                    ? "0.00"
                    : existingInvoice.invoiceTotal.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                </p>
              </div>
            </div>
          </section>

          {/* <div>
              <h2>{existingInvoice.clientName}</h2>
              <p>Invoice ID: {existingInvoice.invoiceId}</p>
              <p>Date: {existingInvoice.invoiceDate}</p>
              <p>Total: £{existingInvoice.invoiceTotal.toFixed(2)}</p>
            </div> */}
        </div>
      </div>
      <NewInvoiceModal
        existingInvoice={existingInvoice}
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
      <ConfirmModal
        isOpen={openConfirmModal}
        onClose={() => {
          setOpenConfirmModal(false);
        }}
        onConfirm={() =>
          deletehandler(existingInvoice.id, existingInvoice.invoiceId)
        }
        existingInvoice={existingInvoice}
      />
      {/* Outlet for nested routes (e.g., /invoices/:id/edit) */}
    </div>
  );
};

export default InvoiceDetail;
