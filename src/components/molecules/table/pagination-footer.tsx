import React from "react";

type Props = {
  page: number;
  totalPages: number;
  onPageChange(e: number): void;
};

const PaginationFooter = ({ page, totalPages, onPageChange }: Props) => {
  return (
    <footer className="w-full flex justify-end items-center mt-4 gap-10">
      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className="px-3 py-1 border rounded disabled:opacity-40 active:scale-98 cursor-pointer"
      >
        Previous
      </button>

      <div className="text-sm">
        Page {page} of {totalPages}
      </div>

      <button
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className="px-3 py-1 border rounded disabled:opacity-40 active:scale-98 cursor-pointer"
      >
        Next
      </button>
    </footer>
  );
};

export default PaginationFooter;
