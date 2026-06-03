"use client";

import PaginationFooter from "@/components/molecules/table/pagination-footer";
import TableHeader from "@/components/molecules/table/table-header";
import { Articles } from "@/services/articles";
import { dateFormat } from "@/utils/date-format";

type ArticleListProp = {
  data: Articles[];
  page: number;
  totalPages: number;
  onPageChange(page: number): void;
  onClick(data: Articles): void;
};

const ArticleList = ({
  data,
  page,
  totalPages,
  onPageChange,
  onClick,
}: ArticleListProp) => {
  return (
    <div className="py-4">
      {/* TABLE */}
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full table-fixed">
          <TableHeader
            titles={["title", "html", "created by", "updated by", "updated at"]}
            onSort={() => []}
          />

          <tbody>
            {data.map((item, index) => {
              const date = dateFormat(item.updated_at ?? item.created_at);

              return (
                <tr
                  key={item.id ?? index}
                  onClick={() => onClick(item)}
                  className="border-t hover:bg-gray-100 cursor-pointer"
                >
                  <td className="p-3 truncate" title={item.title}>
                    {item.title}
                  </td>
                  <td className="p-3 truncate " title={item.html}>
                    {item.html}
                  </td>
                  <td className="p-3 truncate " title={item.created_by}>
                    {item.created_by}
                  </td>
                  <td className="p-3 truncate " title={item.updated_by}>
                    {item.updated_by}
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

export default ArticleList;
