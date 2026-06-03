import React from "react";

type Props = {
  children: React.ReactNode;
  onClose(): void;
};

const ModalPreview = ({ children, onClose }: Props) => {
  return (
    <div className="fixed inset-0 z-1 flex items-center justify-center w-screen h-screen">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-md backdrop-saturate-150"
        onClick={onClose}
      />
      {children}
    </div>
  );
};

export default ModalPreview;
