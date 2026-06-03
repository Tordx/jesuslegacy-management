type Props = {
  titles: string[];
  onSort: (column: string) => void;
  sortState?: { column: string; direction: "asc" | "desc" };
};

const TableHeader = ({ titles, onSort, sortState }: Props) => {
  return (
    <thead className="bg-gray-200">
      <tr>
        {titles.map((title, index) => {
          const isLast = index === titles.length - 1;
          const isSorted = sortState?.column === title;
          const arrow = isSorted ? (sortState.direction === "asc" ? "▲" : "▼") : "";

          return (
            <th
              key={index}
              onClick={() => onSort(title)}
              className={`p-3 cursor-pointer select-none ${
                isLast ? "text-right!" : "text-left"
              }`}
            >
              <span className="flex items-center gap-1">
                {title} {arrow && <span>{arrow}</span>}
              </span>
            </th>
          );
        })}
      </tr>
    </thead>
  );
};

export default TableHeader;