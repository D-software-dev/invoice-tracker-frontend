import { useState, useRef, useEffect } from "react";
import "./FilterDropDown.css";
import arrowDownIcon from "../../../assets/arrow_down.svg";
import arrowUpIcon from "../../../assets/arrow_up.svg";
// import { useLiveQuery } from "dexie-react-hooks";
// import db from "../../../db";
// import { invoices } from "../../../mocks/invoiceMock";

const optionsData = [
  { id: "1", label: "draft" },
  { id: "2", label: "pending" },
  { id: "3", label: "paid" },
];

export default function FilterDropDown({ onFilter }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [focusedIdx, setFocusedIdx] = useState(-1);

  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const listboxRef = useRef(null);

  // Toggle selection state of an option
  const toggleOption = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  // const invoices = useLiveQuery(() => {
  //   return db.invoices.toArray();
  // }, []);
  // const filteredOptions = optionsData.filter((option) => {
  //   return selectedIds.includes(option.id);
  // });

  // const filteredOptionsList = filteredOptions.map((option) => option.label);
  // const invoices = useLiveQuery(
  //   () => {
  //     if (filteredOptions.length === 0) {
  //       return db.invoices.toArray();
  //     }
  //     return db.invoices
  //       .filter((invoice) => filteredOptions.includes(invoice.invoiceStatus))
  //       .toArray();
  //   },

  //   [filteredOptions],
  //   {
  //     onError: (error) => {
  //       console.error("Error fetching invoices:", error);
  //     },
  //   },
  // );

  useEffect(() => {
    // if (!invoices) return;
    const filteredOptions = optionsData.filter((option) => {
      return selectedIds.includes(option.id);
    });

    const filteredOptionsList = filteredOptions.map((option) => option.label);

    // onFilter(filteredInvoices.length > 0 ? filteredInvoices : invoices);
    onFilter(filteredOptionsList);
    console.log(selectedIds, filteredOptions, filteredOptionsList);
    // console.log(filteredInvoices);
  }, [selectedIds, onFilter]);

  // const filteredInvoices = useLiveQuery(async () => {
  //   db.invoices
  //     .filter(
  //       (invoice) => filteredOptionsList.includes(invoice.invoiceStatus),
  //       [invoices],
  //     )
  //     .toArray();
  // });

  // console.log(invoices);

  // Close dropdown if user clicks completely outside the component
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setFocusedIdx(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle keyboard events matching ARIA spec guidelines
  const handleKeyDown = (e) => {
    if (!isOpen) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        setIsOpen(true);
        setFocusedIdx(0);
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setFocusedIdx((prev) => (prev + 1) % optionsData.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setFocusedIdx(
          (prev) => (prev - 1 + optionsData.length) % optionsData.length,
        );
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (focusedIdx >= 0 && focusedIdx < optionsData.length) {
          toggleOption(optionsData[focusedIdx].id);
        }
        break;
      case "Escape":
      case "Tab":
        setIsOpen(false);
        setFocusedIdx(-1);
        buttonRef.current?.focus();
        if (e.key === "Escape") e.preventDefault();
        break;
      default:
        break;
    }
  };

  // Keep focused option scrolled into visible viewport area
  useEffect(() => {
    if (focusedIdx >= 0 && listboxRef.current) {
      const activeEl = listboxRef.current.children[focusedIdx];
      activeEl?.scrollIntoView({ block: "nearest" });
    }
  }, [focusedIdx]);

  // useEffect(() => {
  //   if (!invoices) return;
  //   const filteredOptions = optionsData.filter((option) => {
  //     return selectedIds.includes(option.id);
  //   });

  //   const filteredOptionsList = filteredOptions.map((option) => option.label);

  //   // onFilter(filteredInvoices.length > 0 ? filteredInvoices : invoices);
  //   onFilter(filteredOptionsList);
  //   console.log(selectedIds, filteredOptions, filteredOptionsList);
  //   // console.log(filteredInvoices);
  // }, [selectedIds, onFilter, invoices]);
  // const buttonLabel = "Filter by status";

  return (
    <div className="dropdown-container" ref={containerRef}>
      <button
        ref={buttonRef}
        type="button"
        id="dropdown-btn"
        className="dropdown-button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby="dropdown-btn"
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
      >
        <span className="dropdown-button-label">
          Filter <span className="mobile-hidden">by status</span>
        </span>
        <span aria-hidden="true">
          <img
            src={isOpen ? arrowUpIcon : arrowDownIcon}
            alt={isOpen ? "Arrow up" : "Arrow down"}
          />
        </span>
      </button>

      {isOpen && (
        <ul
          ref={listboxRef}
          role="listbox"
          className="dropdown-menu"
          aria-multiselectable="true"
          aria-labelledby="dropdown-label"
          tabIndex={-1}
        >
          {optionsData.map((option, idx) => {
            const isChecked = selectedIds.includes(option.id);

            return (
              <li
                key={option.id}
                role="option"
                aria-selected={isChecked}
                className={`dropdown-option ${focusedIdx === idx ? "focused" : ""}`}
                onClick={() => {
                  toggleOption(option.id);
                  setFocusedIdx(idx);
                }}
                onMouseEnter={() => setFocusedIdx(idx)}
              >
                {/* Visual Checkbox Indicator */}
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => {}} // Controlled via li click handler
                  tabIndex={-1} // Avoid broken internal native keyboard loops
                  aria-hidden="true"
                  id={`checkbox-${option.id}`}
                />
                <label
                  htmlFor={`checkbox-${option.id}`}
                >{`${option.label.charAt(0).toUpperCase()}${option.label.slice(1)}`}</label>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
