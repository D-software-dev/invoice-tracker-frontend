import "./index.css";
const Badge = ({ invoiceStatus, inlineSpaceStyle }) => {
  return (
    <div
      style={inlineSpaceStyle}
      className={`badge ${invoiceStatus?.toLowerCase()}`}
    >
      <span className={`circle ${invoiceStatus}`}></span>
      <p>{invoiceStatus?.charAt(0).toUpperCase() + invoiceStatus?.slice(1)}</p>
    </div>
  );
};

export default Badge;
