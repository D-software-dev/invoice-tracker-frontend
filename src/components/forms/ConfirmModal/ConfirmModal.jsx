import { useRef, useEffect } from "react";
import "./ConfirmModal.css";

function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  existingInvoice,
  discard = false,
}) {
  const dialogRef = useRef(null);
  const formRef = useRef(null);
  useEffect(() => {
    if (isOpen) {
      console.log(dialogRef.current);
      dialogRef.current?.showModal();
      console.log("Dialog opened");
    } else {
      dialogRef.current?.close();
    }
  }, [isOpen]);
  const handleConfirm = () => {
    // Handle the confirmation action here
    // console.log("Action confirmed");
    onConfirm(); // Call the onConfirm callback passed from the parent
  };

  const handleCancel = () => {
    // Handle the cancellation action here
    onClose(); // Call the onClose callback passed from the parent
  };

  function handleClick(event) {
    console.log("Click event fired");
    // const dialog = dialogRef.current;
    const form = formRef.current;
    const formRect = form.getBoundingClientRect();

    const clickedOutside =
      event.clientX > formRect.right ||
      event.clientX < formRect.left ||
      event.clientY < formRect.top ||
      event.clientY > formRect.bottom;

    if (clickedOutside) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal-wrapper"
      onClick={handleClick}
      arialabelledby="confirm-modal-title"
      aria-describedby="confirm-modal-description"
    >
      <form method="dialog" className="actual-modal" ref={formRef}>
        <h2 id="confirm-modal-title">
          {discard ? "Discard Changes" : "Confirm Deletion"}
        </h2>
        <p id="confirm-modal-description">
          {discard
            ? "Are you sure you want to discard all changes?"
            : `Are you sure you want to delete invoice ${existingInvoice?.invoiceId}?
          This action cannot be undone.`}
        </p>
        <div className="confirm-modal-buttons">
          <button onClick={handleConfirm} className="confirm-btn">
            Confirm
          </button>
          <button onClick={handleCancel} className="cancel-btn">
            Cancel
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default ConfirmModal;
