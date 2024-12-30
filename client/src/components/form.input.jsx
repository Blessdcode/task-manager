const FormInput = ({
  label,
  icon,
  type = "text",
  placeholder,
  name,
  value,
  onChange,
  className = "",
  required = false,
  component = "input", 
  options = [], 
  rows = 4, 
  ...props
}) => {
  return (
    <div className={`flex flex-col space-y-1 ${className} text-sm`}>
      {label && (
        <label htmlFor={name} className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      {component === "input" && (
        <input
          icon={icon}
          id={name}
          type={type}
          name={name}

          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className="px-4 py-2 border bg-white border-[#565454] rounded-md shadow-sm focus:outline-none focus:ring-[#565454] focus:border-[#565454] my-4"
          {...props}
        />
      )}

      {component === "textarea" && (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          rows={rows}
          className="px-4 py-2 border bg-white border-[#565454] rounded-md shadow-sm focus:outline-none focus:ring-[#565454] focus:border-[#565454] my-4"
          {...props}></textarea>
      )}

      {component === "select" && (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className="px-4 py-2 border bg-white border-[#565454] rounded-md shadow-sm focus:outline-none focus:ring-[#565454] focus:border-[#565454] my-4"
          {...props}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export default FormInput;
