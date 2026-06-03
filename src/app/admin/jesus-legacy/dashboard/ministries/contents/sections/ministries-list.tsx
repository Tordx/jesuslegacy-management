"use client";

import PaginationFooter from "@/components/molecules/table/pagination-footer";
import TableHeader from "@/components/molecules/table/table-header";
import { Ministries } from "@/services/ministries";
import { dateFormat } from "@/utils/date-format";

type MinistriesListProp = {
  data: Ministries[];
  page: number;
  totalPages: number;
  onPageChange(page: number): void;
  onClick(data: Ministries): void;
  sortState: {
    column: string;
    direction: "asc" | "desc";
  };
  onSort: (column: string) => void;
  selected: Ministries | null;
  setSelected: (data: Ministries | null) => void;
};

const MinistriesList = ({
  data,
  page,
  totalPages,
  onPageChange,
  onClick,
  sortState,
  onSort,
}: MinistriesListProp) => {
  return (
    <div className="py-4">
      {/* TABLE */}
      <div className="border rounded-lg overflow-visible">
        <table className="w-full">
          <colgroup>
            <col />
            <col />
            <col className="w-20" />
          </colgroup>
          <TableHeader
            sortState={sortState}
            onSort={onSort}
            titles={[
              "ministry name",
              "url slug",
              "created",
            ]}
          />

          <tbody>
            {data.map((item, index) => {
              const date = dateFormat(item.created_at ?? item.created_at);

              return (
                <tr
                  key={item.id ?? index}
                  onClick={() => onClick(item)}
                  className="border-t hover:bg-gray-100 cursor-pointer"
                >
                  <td className="p-3 truncate" title={item.name}>
                    {item.name}
                  </td>
                  <td className="p-3 truncate" title={item.name}>
                    {item.slug}
                  </td>
                  <td className="p-3 truncate text-right!" title={date}>
                    {date}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <PaginationFooter
        page={page}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default MinistriesList;
