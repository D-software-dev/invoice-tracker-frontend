import "./NewInvoiceModal.css";
import { useEffect, useRef, useState } from "react";
// import trash from "../../../assets/trash.svg";
// import { useLiveQuery } from "dexie-react-hooks";
import db from "../../../db";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import CustomSelect from "../CustomSelect/CustomSelect";
import generateInvoiceId from "../../../utils/invoice_id_generator";
import arrow_left_icon from "../../../assets/arrow_left.svg";
import ConfirmModal from "../ConfirmModal/ConfirmModal";
// import { useLocation, useOutletContext } from "react-router-dom";
// import { useNavigate, useParams } from "react-router-dom";

// const PaymentOptions = [
//   { value: "net-1", label: "Net 1 Day" },
//   { value: "net-7", label: "Net 7 Days" },
//   { value: "net-14", label: "Net 14 Days" },
//   { value: "net-30", label: "Net 30 Days" },
// ];

const PaymentOptions = [
  { value: 1, label: "Net 1 Day" },
  { value: 7, label: "Net 7 Days" },
  { value: 14, label: "Net 14 Days" },
  { value: 30, label: "Net 30 Days" },
];

const existingInvoiceIds = new Set([
  "#RT3080",
  "#XM9141",
  "#RG0314",
  "#RT2080",
  "#AA1449",
  "#TY9141",
  "#FV2353",
  "#KP4821",
  "#BL7609",
  "#MN5194",
  "#QW8432",
  "#ZX6710",
  "#CD3958",
  "#HG1276",
  "#VP9503",
]);

const initialFormState = {
  invoiceId: "",
  companyStreetAddress: "",
  companyCity: "",
  companyPostCode: "",
  companyCountry: "",
  clientName: "",
  clientEmail: "",
  clientStreetAddress: "",
  clientCity: "",
  clientPostCode: "",
  clientCountry: "",
  invoiceDate: new Date().toISOString().split("T")[0], // Format as YYYY-MM-DD
  invoiceStatus: "draft",
  paymentTerms: 30,
  projectDescription: "",
  items: [{ name: "", quantity: 0, price: 0 }],
  invoiceTotal: 0,
};

const NewInvoiceModal = ({ existingInvoice = null, isOpen, onClose }) => {
  const [openConfirmModal, setOpenConfirmModal] = useState(false);
  // const context = useOutletContext();
  // const location = useLocation();

  // const isEditRoute = /\/[^/]+\/edit\/?$/.test(location.pathname);

  // const isOpen = isEditRoute ? context?.isOpen : propIsOpen;

  // const onClose = isEditRoute ? context?.onClose : propOnClose;

  // const { id } = useParams(); // Extracts the ':id' from '/todos/:id/edit'
  // const navigate = useNavigate();

  // Convert URL string parameter to a number for IndexedDB lookup
  // const existingInvoiceId = id ? parseInt(id, 10) : null;
  // const formFieldErrorRef = useRef(null);
  const dialogRef = useRef(null);
  const formRef = useRef(null);

  const {
    register,
    control,
    getValues,
    setError,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: existingInvoice || initialFormState,
  });
  useEffect(() => {
    if (isOpen) {
      // dialogRef.current?.showModal();
      dialogRef.current?.showPopover();
      reset(existingInvoice || initialFormState); // Reset form values when existingInvoice changes
    } else {
      dialogRef.current?.hidePopover();
      reset(initialFormState);
    }
  }, [isOpen, existingInvoice, reset]);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // useEffect(() => {
  //   if (existingInvoice) {
  //     reset(existingInvoice); // Reset form values when existingInvoice changes
  //   } else {
  //     reset(initialFormState); // Reset to initial state if no existing invoice
  //   }
  // }, [existingInvoice, reset]);
  // reset(existingInvoice || initialFormState); // Reset form values when existingInvoice changes
  // console.log(existingInvoice);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const watchedItems = useWatch({
    control,
    name: "items",
  });

  const grandTotal = watchedItems.reduce((total, item) => {
    const itemTotal = item.quantity * item.price;
    return total + itemTotal;
  }, 0);

  // const invoices = useLiveQuery(() => db.invoices.toArray(), [], {
  //   onError: (error) => {
  //     console.error("Error fetching invoices:", error);
  //   },
  // });
  // console.log(invoices);

  function handleDiscard() {
    const currentFormValues = getValues(); // Get the current form values
    console.log(currentFormValues);
    const isFormDirty = Object.keys(currentFormValues).some((key) => {
      if (key === "items") {
        // Check if any item has been modified
        if (!existingInvoice) {
          return currentFormValues.items.some((item, index) => {
            const initialItem = initialFormState.items[index] || {};
            return (
              item.name !== initialItem.name ||
              item.quantity !== initialItem.quantity ||
              item.price !== initialItem.price
            );
          });
        }
        return currentFormValues.items.some((item, index) => {
          const existingItem = existingInvoice.items[index] || {};
          return (
            item.name !== existingItem.name ||
            item.quantity !== existingItem.quantity ||
            item.price !== existingItem.price
          );
        });
      }
      if (!existingInvoice) {
        return currentFormValues[key] !== initialFormState[key];
      }
      return currentFormValues[key] !== existingInvoice[key];
    });

    if (isFormDirty) {
      console.log("Inside is form dirty");
      setOpenConfirmModal(true);
    } else {
      onClose();
      console.log("Inside is form not dirty");
    }
    // const areOtherFormFieldsDirty = Object.keys(currentFormValues).some(
    //   (key) => {
    //     if (key !== "items") {
    //       return currentFormValues[key] !== initialFormState[key];
    //     }
    //     return false;
    //   },
    // );
    // if (isFormDirty || areOtherFormFieldsDirty) {
    //   setOpenConfirmModal(true);
    // } else {
    //   onClose();
    // }
  }

  function handleClick(event) {
    console.log("Click event fired");
    // const dialog = dialogRef.current;
    const form = formRef.current;
    const formRect = form.getBoundingClientRect();

    const clickedOutside = event.clientX > formRect.right;
    console.log("Clicked outside = " + clickedOutside);
    if (clickedOutside) {
      handleDiscard();
    }
  }

  const submithandler = async (data) => {
    // Add the final grand total to the submitted payload
    // const finalInvoiceData = { ...data, grandTotal };
    if (!existingInvoice) {
      const newId = generateInvoiceId(existingInvoiceIds);
      data.invoiceId = `#${newId}`;
      existingInvoiceIds.add(newId);
    }

    data.invoiceTotal = grandTotal;
    data.invoiceStatus = "pending"; // Set the status to "pending" when submitting
    try {
      const formattedData = {
        ...data,
        // invoiceDate: new Date(data.invoiceDate).toISOString(),
        items: data.items.map((item) => ({
          ...item,
          quantity: Number(item.quantity),
          price: Number(item.price),
        })),
      };
      if (existingInvoice) {
        formattedData.invoiceId = existingInvoice.invoiceId; // Preserve the existing invoice ID
        // Update the existing invoice in IndexedDB
        await db.invoices.update(existingInvoice.id, formattedData);
        reset(initialFormState); // Reset the form after successful submission
        // alert("Invoice updated successfully!");
        console.log("Invoice updated in IndexedDB:", formattedData);
        // return;
      } else {
        await db.invoices.add(formattedData);
        reset(initialFormState); // Reset the form after successful submission
        // alert("Invoice submitted successfully!");
        console.log("Invoice added to IndexedDB:", formattedData);
      }
    } catch (error) {
      console.error("Error adding invoice to IndexedDB:", error);
    }
    // console.log("Invoice Submitted Successfully:", data);
    onClose(); // Close the modal after submission
  };

  const drafthandler = async () => {
    // Add the final grand total to the submitted payload
    // const finalInvoiceData = { ...data, grandTotal };
    const data = getValues(); // Get the current form values
    console.log("Draft handler data:", data);
    if (data.clientEmail === "" || data.clientName === "") {
      setError("clientEmail", {
        type: "manual",
        message: "- You must at least provide a Client Email to save a draft.",
      });
      setError("clientName", {
        type: "manual",
        message: "- You must at least provide a Client Name to save a draft",
      });
      return; // Prevent saving as draft if client email is empty
    }

    if (!existingInvoice) {
      const newId = generateInvoiceId(existingInvoiceIds);
      data.invoiceId = `#${newId}`;
      existingInvoiceIds.add(newId);
    }
    data.invoiceTotal = grandTotal;
    data.invoiceStatus = "draft"; // Set the status to "draft" when saving as draft
    try {
      const formattedData = {
        ...data,
        // invoiceDate: new Date(data.invoiceDate).toISOString(),
        items: data.items.map((item) => ({
          ...item,
          quantity: Number(item.quantity),
          price: Number(item.price),
        })),
      };

      if (existingInvoice) {
        // Update the existing invoice in IndexedDB
        await db.invoices.update(existingInvoice.id, formattedData);
        reset(initialFormState); // Reset the form after successful submission
        // alert("Invoice updated as draft successfully!");
        console.log("Invoice updated in IndexedDB:", formattedData);
        // return;
      } else {
        await db.invoices.add(formattedData);
        reset(initialFormState); // Reset the form after successful submission
        // alert("Invoice saved as draft successfully!");
        console.log("Invoice added to IndexedDB:", formattedData);
      }
    } catch (error) {
      console.error("Error adding invoice to IndexedDB:", error);
    }

    // console.log("Invoice Saved as Draft:", data);
    onClose(); // Close the modal after saving as draft
  };

  // const handleDropdownChange = (value) => {
  //   console.log("Selected term:", value);
  // };
  return (
    <>
      <dialog
        ref={dialogRef}
        className="new-invoice-dialog"
        aria-labelledby="dialog-title"
        onClick={handleClick}
        id="invoice-form-dialog"
        popover="manual"
      >
        <form
          // method="dialog"
          ref={formRef}
          onSubmit={handleSubmit(submithandler, (errors) => {
            console.log("Form validation errors:", errors);
          })}
        >
          <header>
            <button onClick={onClose}>
              <img src={arrow_left_icon} />{" "}
              <span style={{ marginLeft: "8px" }}>Go back</span>
            </button>
            <h2 id="dialog-title">
              {existingInvoice ? "Edit " : "New Invoice"}{" "}
              <span>{existingInvoice ? "#" : ""}</span>
              {existingInvoice && existingInvoice.invoiceId.slice(1)}
            </h2>
          </header>

          <div className="scroll-wrapper">
            <div className="padding-wrapper">
              <div className="bill-from">
                <h3 className="form-section-title">Bill From</h3>
                <div className="input-group">
                  <label htmlFor="street-address">Street Address</label>
                  <input
                    type="text"
                    id="street-address"
                    name="street-address"
                    {...register("companyStreetAddress", {
                      required: "- All fields must be added.",
                    })}
                  />
                </div>
                <div className="location">
                  <div className="input-group city">
                    <label htmlFor="city">City</label>
                    <input
                      type="text"
                      name="city"
                      id="city"
                      {...register("companyCity", {
                        required: "- All fields must be added.",
                      })}
                    />
                  </div>
                  <div className="input-group post-code">
                    <label htmlFor="post-code">Post Code</label>
                    <input
                      type="text"
                      name="post-code"
                      id="post-code"
                      {...register("companyPostCode", {
                        required: "- All fields must be added.",
                      })}
                    />
                  </div>
                  <div className="input-group country">
                    <label htmlFor="country">Country</label>
                    <input
                      type="text"
                      name="country"
                      id="country"
                      {...register("companyCountry", {
                        required: "- All fields must be added.",
                      })}
                    />
                  </div>
                </div>
              </div>
              <div className="bill-to">
                <h3 className="form-section-title">Bill To</h3>
                <div className="input-group">
                  <label htmlFor="client-name">Client Name</label>
                  <input
                    type="text"
                    name="client-name"
                    id="client-name"
                    {...register("clientName", {
                      required: "- All fields must be added.",
                    })}
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="client-email">Client Email</label>
                  <input
                    type="email"
                    id="client-email"
                    name="client-email"
                    {...register("clientEmail", {
                      required: "- All fields must be added.",
                    })}
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="client-address">Street Address</label>
                  <input
                    type="text"
                    id="client-address"
                    name="client-address"
                    {...register("clientStreetAddress", {
                      required: "- All fields must be added.",
                    })}
                  />
                </div>
                <div className="location">
                  <div className="input-group city">
                    <label htmlFor="client-city">City</label>
                    <input
                      type="text"
                      id="client-city"
                      name="client-city"
                      {...register("clientCity", {
                        required: "- All fields must be added.",
                      })}
                    />
                  </div>
                  <div className="input-group post-code">
                    <label htmlFor="client-post-code">Post Code</label>
                    <input
                      type="text"
                      id="client-post-code"
                      name="client-post-code"
                      {...register("clientPostCode", {
                        required: "- All fields must be added.",
                      })}
                    />
                  </div>
                  <div className="input-group country">
                    <label htmlFor="client-country">Country</label>
                    <input
                      type="text"
                      id="client-country"
                      name="client-country"
                      {...register("clientCountry", {
                        required: "- All fields must be added.",
                      })}
                    />
                  </div>
                </div>
              </div>
              <div className="invoice-details">
                <div className="input-group id">
                  <label htmlFor="invoice-date">Invoice Date</label>
                  <input
                    type="date"
                    // value="2026-06-15"
                    name="invoice-date"
                    id="invoice-date"
                    {...register("invoiceDate", {
                      required: "- All fields must be added.",
                    })}
                  />
                </div>
                <div className="input-group pt">
                  <label htmlFor="payment-terms">Payment Terms</label>
                  {/* <select name="payment-terms" id="payment-terms" required>
              <option value="net-1">Net 1 Day</option>
              <option value="net-7">Net 7 Days</option>
              <option value="net-14">Net 14 Days</option>
              <option value="net-30">Net 30 Days</option>
            </select> */}
                  <Controller
                    name="paymentTerms"
                    control={control}
                    rules={{ required: "Payment terms are required" }}
                    render={({ field, fieldState }) => (
                      <>
                        <CustomSelect
                          options={PaymentOptions}
                          placeholder="Choose a term..."
                          {...field}
                        />
                        {fieldState.error && (
                          <p className="error-message">
                            {fieldState.error.message}
                          </p>
                        )}
                      </>
                    )}
                  />

                  {/* )} */}

                  {/* /> */}
                </div>
                <div className="input-group pd">
                  <label htmlFor="project-description">
                    Project Description
                  </label>
                  <textarea
                    id="project-description"
                    name="project-description"
                    placeholder="e.g. Graphic Design Service"
                    {...register("projectDescription", {
                      required: "- All fields must be added.",
                    })}
                  />
                </div>
              </div>
              <div className="invoice-items">
                <h3>Item List</h3>
                <div className="items">
                  <h4 className="item-label">Item Name</h4>
                  <h4 className="item-qty">Qty.</h4>
                  <h4 className="item-price">Price</h4>
                  <h4 className="item-total">Total</h4>
                  <div className="trash"></div>
                  {fields.map((field, index) => {
                    const currentQty = watchedItems[index]?.quantity || 0;
                    const currentPrice = watchedItems[index]?.price || 0;
                    const itemTotal = currentQty * currentPrice;

                    return (
                      <div key={field.id} className="item">
                        <div className="item-name">
                          <label htmlFor="item-name">Item Name</label>
                          <input
                            type="text"
                            id="item-name"
                            name="item-name"
                            {...register(`items.${index}.name`, {
                              required: "- All fields must be added.",
                            })}
                          />
                        </div>
                        <div className="item-qty">
                          <label htmlFor="item-qty">Qty.</label>
                          <input
                            type="number"
                            min="1"
                            id="item-qty"
                            name="item-qty"
                            {...register(`items.${index}.quantity`, {
                              min: {
                                value: 1,
                                message: "- Quantity must be at least 1.",
                              },
                              required: "- All fields must be added.",
                              valueAsNumber: true,
                            })}
                          />
                        </div>
                        <div className="item-price">
                          <label htmlFor="item-price">Price</label>
                          <input
                            type="number"
                            min="0"
                            id="item-price"
                            name="item-price"
                            step="0.01"
                            {...register(`items.${index}.price`, {
                              min: {
                                value: 0,
                                message: "- Price must be at least 0.",
                              },
                              required: "- All fields must be added.",
                              valueAsNumber: true,
                            })}
                          />
                        </div>
                        <div className="item-total">
                          <p className="label">Total</p>
                          <p>£{itemTotal.toFixed(2)}</p>
                        </div>
                        <button
                          className="trash-btn"
                          onClick={() => remove(index)}
                          type="button"
                        >
                          <svg
                            width="13"
                            height="16"
                            viewBox="0 0 13 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M8.44442 0L9.33333 0.888875H12.4444V2.66667H0V0.888875H3.11108L4 0H8.44442ZM2.66667 16C1.68442 16 0.888875 15.2045 0.888875 14.2222V3.55554H11.5555V14.2222C11.5555 15.2045 10.76 16 9.77779 16H2.66667Z"
                              fill="#888EB0"
                            />
                          </svg>
                        </button>
                      </div>
                    );
                  })}
                </div>
                <button
                  className="add-item-btn"
                  onClick={() => append({ name: "", qty: 1, price: 0 })}
                  type="button"
                >
                  + Add New Item
                </button>
              </div>
              {errors && Object.keys(errors).length > 0 && (
                <div className="error-message">
                  {(errors.companyStreetAddress ||
                    errors.clientEmail ||
                    errors ||
                    errors.items?.some((item) => !!item?.name) ||
                    errors.items?.some((item) => !!item?.quantity) ||
                    errors.items?.some((item) => !!item?.price)) && (
                    <p>All fields must be added.</p>
                  )}

                  {(errors.clientEmail || errors.clientName) && (
                    <p>Client name and email must be provided.</p>
                  )}

                  {errors.items?.some((item) => item?.quantity < 1) && (
                    <p>
                      {
                        errors.items.find((item) => item?.quantity < 1)
                          ?.quantity?.message
                      }
                    </p>
                  )}
                  {errors.items?.some((item) => item?.price < 0) && (
                    <p>
                      {
                        errors.items.find((item) => item?.price < 0)?.price
                          ?.message
                      }
                    </p>
                  )}
                </div>
              )}
              {/* {errors.companyPostCode && (<p>{errors.companyPostCode.message}</p>)}
                {errors.companyCountry && (<p>{errors.companyCountry.message}</p>)} */}
              {/* </div>
            )} */}
              <div className="form-actions">
                <button
                  className="discard-btn"
                  type="button"
                  onClick={handleDiscard}
                  style={{ display: `${existingInvoice ? "none" : "block"}` }}
                >
                  Discard
                </button>
                <div className="push-end" style={{ marginLeft: "auto" }}>
                  <button
                    className="save-draft"
                    onClick={existingInvoice ? onClose : drafthandler}
                    type="button"
                  >
                    {existingInvoice ? "Cancel" : "Save as Draft"}
                  </button>
                  <button
                    className="save-send"
                    type={existingInvoice ? "button" : "submit"}
                    onClick={existingInvoice ? drafthandler : null}
                  >
                    {existingInvoice ? "Save Changes" : "Save & Send"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </dialog>
      <ConfirmModal
        isOpen={openConfirmModal}
        onClose={() => {
          setOpenConfirmModal(false);
        }}
        onConfirm={() => onClose()}
        existingInvoice={existingInvoice}
        discard={true}
      />
    </>
  );
};

export default NewInvoiceModal;
