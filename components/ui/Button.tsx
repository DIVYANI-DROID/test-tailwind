import { ButtonHTMLAttributes, FC } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const Button: FC<ButtonProps> = ({ children, ...props }) => (
  <button
    className="bg-black text-white px-4 py-2 rounded-xl hover:opacity-80"
    {...props}
  >
    {children}
  </button>
);