import { ReactNode } from "react";

type Props = {
  onClick(): void;
  isCurrentPath: boolean;
  name: string;
  children: ReactNode;
};

const NavbarButton = ({ onClick, isCurrentPath, name, children }: Props) => {
  return (
    <button
      onClick={onClick}
      className={`${isCurrentPath && "underline underline-offset-4 "} flex flex-row gap-4 py-2 text-white font-montserrat hover:underline hover:underline-offset-4 transition-all duration-300 group-hover:translate-x-5  translate-x-5  cursor-pointer`}
    >
      {children}
      <span className="text-sm opacity-0 translate-x-10 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
        {name}
      </span>
    </button>
  );
};

export default NavbarButton;
