const CTextFormField = ({
  label,
  type = "text",
  value,
  onChange,
  required = false,
  className = "",
  id,
  placeholder=""
}) => {
  return (
    <div className="mb-3">
      {label && (
        <label className="form-label" htmlFor={id}>
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        className={`form-control ${className}`}
        value={value}
        onChange={onChange}
        required={required}
         placeholder={placeholder}
      />
    </div>
  );
};

export default CTextFormField;
