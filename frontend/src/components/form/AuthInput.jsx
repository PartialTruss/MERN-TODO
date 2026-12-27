import { useState } from "react";

const AuthInput = ({
  label,
  placeholdertext,
  input_type,
  icon,
  value,
  onChange,
  onBlur,
  error,
  name,
}) => {
  const [passwordVisibility, setPasswordVisibility] = useState(true);

  const toggleVisibility = () => {
    setPasswordVisibility((prev) => !prev);
  };

  const inputBorderClass = error
    ? "border-red-500 focus-within:ring-red-400"
    : value
    ? "border-[#81B29A] focus-within:ring-[#81B29A]"
    : "border-gray-300 focus-within:ring-[#777ab6]";

  return (
    <>
      <label
        className={`relative block rounded-md border ${inputBorderClass} focus-within:ring-1 w-full transition-shadow duration-200 hover:shadow-sm`}
      >
        {icon && (
          <img
            src={icon}
            alt=""
            className="absolute left-2 top-1/2 transform -translate-y-1/2 w-5 h-5 opacity-80"
          />
        )}

        <input
          name={name}
          type={
            passwordVisibility && input_type === "password"
              ? "password"
              : "text"
          }
          className="peer border-none bg-transparent focus:border-transparent focus:outline-none focus:ring-0 placeholder:text-sm placeholder:font-thin px-10 h-[46px] w-full text-[#3D405B]"
          placeholder={placeholdertext}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
        />

        <span className="pointer-events-none absolute start-[1.9rem] top-0 -translate-y-[65%] bg-white p-0.5 text-gray-700 transition-all text-sm font-semibold">
          {label}
        </span>

        {input_type === "password" && (
          <button
            type="button"
            onClick={toggleVisibility}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-70 hover:opacity-100"
            aria-label="Toggle password visibility"
          >
            <img
              src={passwordVisibility ? "eye.svg" : "eye-off.svg"}
              alt=""
              className="w-5 h-5"
            />
          </button>
        )}
      </label>
      {error && (
        <div className="text-red-600 text-sm font-semibold -mt-5">{error}</div>
      )}
    </>
  );
};

export default AuthInput;
