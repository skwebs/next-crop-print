'use client'
import { twMerge } from "tailwind-merge";

const ButtonIcon = ({ children, onClick, className = "", ...props }: { children: React.ReactNode, onClick?: () => void, className?: string, [key: string]: any }) => {
  return (
    <button
      {...props}
      className={twMerge(
        `w-10 h-10 flex justify-center items-center bg-white border border-gray-200 rounded-md 
         hover:bg-gray-50 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 
         transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed`,
        className
      )}
      onClick={onClick}>
      {children}
    </button>
  );
};

export default ButtonIcon;
