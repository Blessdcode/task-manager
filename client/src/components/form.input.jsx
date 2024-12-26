const FormInput = ({
  label,
  type = "text",
  placeholder,
  name,
  value,
  onChange,
  className = "",
  required = false,
  ...props
}) => {
  return (
    <div className={`flex flex-col space-y-1 ${className}`}>
      {label && (
        <label htmlFor={name} className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
        {...props}
      />
    </div>
  );
};

export default FormInput;
