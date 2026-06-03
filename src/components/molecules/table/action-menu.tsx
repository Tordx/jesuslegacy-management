"use client";

import React, { useState, useRef, useEffect } from "react";
import MoreIcon from "@/components/icons/more-icon";
import { Ministries } from "@/services/ministries";

export type Action = {
  label: string;
  onClick: () => void;
};

type Props = {
  actions: Action[];
  selected: Ministries | null;
  setSelected: (data: Ministries | null) => void;
  data: Ministries;
};


const ActionsMenu = ({ actions, selected, setSelected, data }: Props) => {
  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;

      setOpenUp(spaceBelow < 150);
      if(selected?.id === data.id) {
        setSelected(null);
        setOpen(false);
      } else {
        setSelected(data);
        setOpen(true);
      }
    }
  }, [data, open, selected?.id, setSelected]);

  return (
    <td className="relative w-10 p-0 overflow-visible">
      <button
        ref={buttonRef}
        onClick={(e) => {
          e.stopPropagation();
          if(data.id === selected?.id) return setSelected(null);
          setSelected(data);


        }}
        className="w-full flex justify-center items-center py-2 cursor-pointer"
      >
        <MoreIcon />
      </button>

      {selected && selected.id === data.id && (
        <div
          className={`absolute right-10 w-35 bg-white border rounded shadow z-50
            ${openUp ? "bottom-full mb-1" : "top-full mt-1"}
          `}
        >
          {actions.map((action, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                setOpen(false);
                action.onClick();
              }}
              className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </td>
  );
};

export default ActionsMenu;