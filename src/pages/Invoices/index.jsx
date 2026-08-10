import FilterDropDown from "../../components/forms/FilterDropDown";
import emptyList from "../../assets/illustration_empty.svg";
import "./index.css";
import formatDate from "../../utils/date_formatter";
import arrowRightIcon from "../../assets/arrow_right.svg";
import { useCallback, useRef, useState } from "react";
import { invoices } from "../../mocks/invoiceMock";

const Invoices = () => {
  const [filteredInvoices, setFilteredInvoices] = useState(invoices);
  // const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);

  const handleFilteredList = useCallback((filteredList) => {
    setFilteredInvoices(filteredList);
  }, []);

  return (
    <>
      <div className="invoices-wrapper">
        <header>
          <div className="title-wrapper">
            <h1 className="title">Invoices</h1>
            <p className="list-num">
              {invoices.length > 0
                ? `There are ${invoices.length} total invoices`
                : "No Invoices"}
            </p>
          </div>
          <div className="flush-right">
            <FilterDropDown onFilter={handleFilteredList} />
            <button className="new-invoice-btn">
              <span>+</span> New Invoice
            </button>
          </div>
        </header>
        {invoices.length > 0 ? (
          <main className="invoices-list">
            <ul>
              {filteredInvoices.map((invoice) => (
                <li key={invoice.id} className="invoice-item">
                  <div className="invoice-info">
                    <div className="start-content">
                      <h3 className="invoice-number">
                        <span>#</span>
                        {invoice.invoiceNumber}
                      </h3>
                      <p className="invoice-date">
                        Due {formatDate(invoice.invoiceDate)}
                      </p>
                      <p className="receiver-name">
                        {invoice.receiverInfo.name}
                      </p>
                    </div>
                    <div className="end-content">
                      <p className="invoice-total">
                        £{invoice.invoiceTotal.toFixed(2)}
                      </p>
                      <div
                        className={`badge ${invoice.invoiceStatus.toLowerCase()}`}
                      >
                        <span
                          className={`circle ${invoice.invoiceStatus.toLowerCase()}`}
                        ></span>
                        <p>{invoice.invoiceStatus}</p>
                      </div>
                      <img src={arrowRightIcon} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </main>
        ) : (
          <main className="empty">
            <img src={emptyList} alt="Empty List" />
            <div className="content">
              <h2 className="content-title">There is nothing here</h2>
              <p className="content-text">
                Create an invoice by clicking the <span>New Invoice</span>{" "}
                button and get started
              </p>
            </div>
          </main>
        )}
      </div>
      <dialog ref={dialogRef} onCancel={() => dialogRef.current.close()}>
        <form method="dialog">
          <h2></h2>
        </form>
      </dialog>
    </>
  );
};

export default Invoices;
