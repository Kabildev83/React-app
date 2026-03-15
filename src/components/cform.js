import CTextFormField from "./ctextformfield";
import CCheckbox from "./ccheckbox";

const CForm = ({
  model,
  modelName,     
  values,       
  onChange,    
  onSubmit,
  loading,
  message,
}) => {

  const getValue = (fieldName, type) => {
    if (!values) {
      return type === "checkbox" ? false : "";
    }
    return type === "checkbox"
      ? values[fieldName] || false
      : values[fieldName] || "";
  };

  const renderField = (field) => {
    if (field.type === "checkbox") {
      return (
        <CCheckbox
          key={field.name}
          id={field.name}
          label={field.label}
          checked={getValue(field.name, field.type)}
          onChange={(e) =>
            onChange(modelName, field.name, e.target.checked)
          }
        />
      );
    }

    return (
      <CTextFormField
        key={field.name}
        id={field.name}
        label={field.label}
        type={field.type}
        required={field.required}
        placeholder={field.placeholder}
        value={getValue(field.name, field.type)}
        onChange={(e) =>
          onChange(modelName, field.name, e.target.value)
        }
      />
    );
  };

  return (
    <form onSubmit={onSubmit}>
      {model.fields.map(renderField)}

      <button className="btn btn-primary w-100" disabled={loading}>
        {loading ? "Processing..." : model.submitText}
      </button>

      {message && (
        <div
          className={`alert mt-3 text-center p-2 ${
            message.toLowerCase().includes("success")
              ? "alert-success"
              : "alert-danger"
          }`}
        >
          {message}
        </div>
      )}
    </form>
  );
};

export default CForm;
