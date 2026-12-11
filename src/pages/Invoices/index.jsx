import FilterDropDown from "../../components/forms/FilterDropDown";
import emptyList from "../../assets/illustration_empty.svg";
import "./index.css";
import formatDate from "../../utils/date_formatter";
import arrowRightIcon from "../../assets/arrow_right.svg";
import { useCallback, useState } from "react";
// import { invoices } from "../../mocks/invoiceMock";
import { useLiveQuery } from "dexie-react-hooks";
import db from "../../db.js";
import NewInvoiceModal from "../../components/forms/NewInvoiceModal/NewInvoiceModal";
import { Link } from "react-router-dom";
import Badge from "../../components/common/Badge/index.jsx";

const Invoices = () => {
  // const [filteredInvoices, setFilteredInvoices] = useState(invoices);
  const [openModal, setOpenModal] = useState(false);
  const [filteredOptions, setFilteredOptions] = useState([]);
  const filteredInvoices = useLiveQuery(
    () => {
      if (filteredOptions.length === 0) {
        return db.invoices.reverse().toArray();
      }
      return db.invoices
        .filter((invoice) => filteredOptions.includes(invoice.invoiceStatus))
        .reverse()
        .toArray();
    },

    [filteredOptions],
    undefined,
    {
      onError: (error) => {
        console.error("Error fetching invoices:", error);
      },
    },
  );
  console.log(filteredOptions);
  console.log(filteredInvoices);

  // const [isOpen, setIsOpen] = useState(false);

  // const handleFilteredList = useCallback((filteredList) => {
  //   setFilteredOptions(filteredList);
  //   // setFilteredInvoices(filteredList);
  // }, []);

  const handleFilteredList = useCallback((filteredList) => {
    setFilteredOptions((prev) => {
      const unchanged =
        prev.length === filteredList.length &&
        prev.every((value, index) => value === filteredList[index]);

      return unchanged ? prev : filteredList;
    });
  }, []);

  return (
    <div className="actual-content">
      <div className="invoices-wrapper">
        <header>
          <div className="title-wrapper">
            <h1 className="title">Invoices</h1>
            <p className="list-num">
              {filteredInvoices != undefined && filteredInvoices?.length > 0
                ? filteredInvoices?.length === 1
                  ? `There is only ${filteredInvoices.length} invoice`
                  : `There are ${filteredInvoices.length} total invoices`
                : "No Invoices"}
            </p>
          </div>
          <div className="flush-right">
            <FilterDropDown onFilter={handleFilteredList} />
            <button
              className="new-invoice-btn"
              onClick={() => setOpenModal(true)}
            >
              <span className="circle">+</span> New{" "}
              <span className="mobile-hidden">Invoice</span>
            </button>
          </div>
        </header>
        {console.log({
          filteredOptions,
          filteredInvoices,
          isNonEmpty: filteredInvoices?.length > 0,
        })}
        {filteredInvoices === undefined && console.log("Loading invoices... 1")}
        {filteredInvoices === undefined ? (
          <main className="invoices-list">
            <ul>
              {[{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }].map(
                (invoice) => (
                  <li
                    key={invoice.id}
                    className="invoice-item invoice-link loading"
                  >
                    <Badge
                      invoiceStatus={"loading"}
                      inlineSpaceStyle={{
                        marginRight: "1em",
                        marginLeft: "2em",
                        visibility: "hidden",
                      }}
                    />
                  </li>
                ),
              )}
            </ul>
            {console.log("Loading invoices... 2")}
          </main>
        ) : filteredInvoices?.length > 0 ? (
          <main className="invoices-list">
            <ul>
              {filteredInvoices.map((invoice) => (
                <li key={invoice.id} className="invoice-item">
                  <Link
                    to={`/invoices/${invoice.invoiceId.slice(1)}`}
                    className="invoice-link"
                  >
                    <div className="invoice-info">
                      <div className="start-content">
                        <h3 className="invoice-number">
                          {/* <span>#</span> */}
                          {invoice.invoiceId}
                        </h3>
                        <p className="invoice-date">
                          Due {formatDate(invoice.invoiceDate)}
                        </p>
                        <p className="receiver-name">{invoice.clientName}</p>
                      </div>
                      <div className="end-content">
                        <p className="invoice-total">
                          £{" "}
                          {invoice.invoiceTotal.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </p>
                        <Badge
                          invoiceStatus={invoice.invoiceStatus}
                          inlineSpaceStyle={{
                            marginRight: "1em",
                            marginLeft: "2em",
                          }}
                        />
                        {/* <div
                          className={`badge ${invoice.invoiceStatus.toLowerCase()}`}
                        >
                          <span
                            className={`circle ${invoice.invoiceStatus}`}
                          ></span>
                          <p>
                            {invoice.invoiceStatus.charAt(0).toUpperCase() +
                              invoice.invoiceStatus.slice(1)}
                          </p>
                        </div> */}
                        <img src={arrowRightIcon} className="arrow-right" />
                      </div>
                    </div>
                  </Link>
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
      <NewInvoiceModal isOpen={openModal} onClose={() => setOpenModal(false)} />
    </div>
  );
};

export default Invoices;
