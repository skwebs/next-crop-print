'use client'
import { twMerge } from "tailwind-merge";

const Select = ({ children, className = "", ...props }: { children: React.ReactNode, className?: string, [key: string]: any }) => {
  return (
    <select
      {...props}
      className={twMerge(
        "h-10 flex justify-center items-center rounded-md border-gray-200 bg-white pr-8 text-sm focus:border-primary-500 focus:ring-primary-500 shadow-sm transition-all",
        className
      )}>
      {children}
    </select>
  );
};

export default Select;
