import { useState, useRef, useEffect } from "react";
import "./CustomSelect.css";
import arrowDown from "../../../assets/arrow_down.svg";

export default function CustomSelect({
  value,
  onChange,
  onBlur,
  options,
  placeholder = "Select an option...",
}) {
  const [isOpen, setIsOpen] = useState(false);
  // const [selectedValue, setSelectedValue] = useState(defaultValue || 30);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  // Find currently selected option object to display its label
  const currentOption = options.find((opt) => opt.value === value);

  // Close dropdown cleanly if user clicks anywhere outside of it
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle option selection
  const handleSelect = (option) => {
    console.log(option.value);
    triggerRef.current?.focus();
    console.log(onChange);
    onChange(option.value);
    setIsOpen(false);
  };

  // Open menu and reset keyboard indexing highlights
  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      const currentIndex = options.findIndex((opt) => opt.value === value);
      setHighlightedIndex(currentIndex >= 0 ? currentIndex : 0);
    }
  };

  // Keyboard navigation logic matching native select fields
  const handleKeyDown = (e) => {
    if (!isOpen) {
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowUp" ||
        e.key === " " ||
        e.key === "Enter"
      ) {
        e.preventDefault();
        handleToggle();
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev + 1 < options.length ? prev + 1 : 0,
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev - 1 >= 0 ? prev - 1 : options.length - 1,
        );
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        console.log("Highlighted index before condition:", highlightedIndex);
        if (highlightedIndex >= 0 && highlightedIndex < options.length) {
          console.log(highlightedIndex, options[highlightedIndex]);
          handleSelect(options[highlightedIndex]);
        }
        break;
      case "Escape":
      case "Tab":
        setIsOpen(false);
        triggerRef.current?.focus();
        break;
      default:
        break;
    }
  };

  return (
    <div
      className="select-container"
      ref={containerRef}
      onKeyDown={handleKeyDown}
    >
      {/* Trigger button acting as the display face */}
      <button
        type="button"
        ref={triggerRef}
        className={`select-trigger ${isOpen ? "active" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={handleToggle}
        onBlur={onBlur}
      >
        <span className={!currentOption ? "placeholder-text" : ""}>
          {currentOption ? currentOption.label : placeholder}
        </span>
        {/* <span className={`select-arrow ${isOpen ? "up" : "down"}`}></span> */}
        <img src={arrowDown} className={`select-arrow ${isOpen ? "up" : ""}`} />
      </button>

      {/* Floating option menu panel */}
      {isOpen && (
        <ul className="select-menu" role="listbox">
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isHighlighted = index === highlightedIndex;

            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                className={`select-option ${isSelected ? "selected" : ""} ${isHighlighted ? "highlighted" : ""}`}
                onClick={() => handleSelect(option)}
                onMouseEnter={() => setHighlightedIndex(index)}
              >
                {option.label}
              </li>
            );
          })}
        </ul>
      )}

      {/* Hidden input field ensuring form integration compatibility
      <input
        type="hidden"
        name={inputName}
        value={selectedValue}
        {...register(name, {
          required: "- All fields must be added.",
        })}
      /> */}
    </div>
  );
}
