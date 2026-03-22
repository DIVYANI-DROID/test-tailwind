import { InputHTMLAttributes, FC } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export const Input: FC<InputProps> = (props) => (
  <input
    className="border rounded-xl px-3 py-2 w-full focus:outline-none focus:ring"
    {...props}
  />
);