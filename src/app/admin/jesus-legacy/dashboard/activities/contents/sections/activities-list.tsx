"use client";

import PaginationFooter from "@/components/molecules/table/pagination-footer";
import TableHeader from "@/components/molecules/table/table-header";
import { Activities } from "@/services/activities";
import { dateFormat } from "@/utils/date-format";

type ActivitiesListProp = {
  data: Activities[];
  page: number;
  totalPages: number;
  onPageChange(page: number): void;
  onClick(data: Activities): void;
  sortState: {
    column: string;
    direction: "asc" | "desc";
  };
  onSort: (column: string) => void;
  selected: Activities | null;
  setSelected: (data: Activities | null) => void;
};

const ActivitiesList = ({
  data,
  page,
  totalPages,
  onPageChange,
  onClick,
  sortState,
  onSort,
}: ActivitiesListProp) => {
  return (
    <div className="py-4">
      {/* TABLE */}
      <div className="border rounded-lg overflow-visible">
        <table className="w-full">
          <colgroup>
            <col />
            <col />
            <col />
            <col className="w-20" />
          </colgroup>
          <TableHeader
            sortState={sortState}
            onSort={onSort}
            titles={[
              "ministry name",
              "location",
              "activity date",
              "created",
            ]}
          />

          <tbody>
            {data.map((item, index) => {
              const date = dateFormat(item.created_at ?? item.created_at);
              const activity_date = dateFormat(item.activity_date ?? item.activity_date);

              return (
                <tr
                  key={item.id ?? index}
                  onClick={() => onClick(item)}
                  className="border-t hover:bg-gray-100 cursor-pointer"
                >
                  <td className="p-3 truncate" title={item.title}>
                    {item.title}
                  </td>
                  <td className="p-3 truncate" title={item.location}>
                    {item.location}
                  </td>
                  <td className="p-3 truncate" title={item.activity_date}>
                    {activity_date}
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

export default ActivitiesList;
