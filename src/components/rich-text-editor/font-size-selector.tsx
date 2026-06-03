"use client";

import React from "react";


type DrawerOption = {
  label: string;
  value: string;
};

type Props = {
  options: DrawerOption[];
  onSelect: (value: string) => void;
};

export default function FontSizeSelector({ options, onSelect }: Props) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [selectedValue, setSelectedValue] = React.useState<string>('16px')
  const handleSelect = (value: string) => {
    onSelect(value);
    setIsOpen(false);
    setSelectedValue(value)
  };

  return (
    <div className="relative">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-8 w-14 bg-gray-100 rounded-md hover:bg-gray-200 transition"
      >
        {selectedValue}
      </button>

      {/* Drawer */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-40 bg-white border rounded shadow-lg z-50">
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleSelect(opt.value)}
              className="w-full text-left px-3 py-2 hover:bg-gray-100 transition"
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {/* Overlay to close drawer if clicked outside */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40"
        />
      )}
    </div>
  );
}