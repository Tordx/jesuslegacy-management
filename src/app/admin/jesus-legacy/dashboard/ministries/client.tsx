"use client";
import AddTwoIcon from "@/components/icons/add-two-icon";
import DashboardHeader from "@/components/layouts/dashboard-header";
import Button from "@/components/molecules/buttons";
import {
  Ministries,
  MinistriesProps,
  MinistriesService,
} from "@/services/ministries";
import MinistriesList from "./contents/sections/ministries-list";
import React from "react";
import MinistriesPreview from "./contents/components/ministries-preview";
import MinistriesCreate from "./contents/components/ministries-new";

const MinistriesClient = ({ item }: { item: MinistriesProps }) => {
  const [fetchdata, setFetchData] = React.useState<MinistriesProps>(item);
  const [selectedData, setSelectedData] = React.useState<Ministries>(
    MinistriesService.productMock,
  );
  const [openCreate, setOpenCreate] = React.useState<boolean>(false);
  const [openPreview, setOpenPreview] = React.useState<boolean>(false);
  const [selectedAction, setSelectedAction] = React.useState<Ministries | null>(null);
  const [page, setPage] = React.useState(1);
  const [sortState, setSortState] = React.useState<{
    column: string;
    direction: "asc" | "desc";
  }>({ column: "", direction: "asc" });

  const handleOpenAdd = () => {
    setOpenCreate(true);
  };

  const handleChangePage = async (e: number) => {
    setPage(e);
    console.log(e)
    await MinistriesService.getPaginated(e).then((item) => {
      setFetchData(item);
      console.log(item)
    });
  };

  const handleOpenPreview = (data: Ministries) => {
    setOpenPreview(true);
    setSelectedData(data);
    setSelectedAction(null);
  };

  const handleClosePreview = async () => {
    setOpenPreview(false);
    setSelectedData(MinistriesService.productMock);
    setSelectedAction(null);
  };
  return (
    <div className="w-full flex flex-col">
      <div className="flex flex-row items-center justify-center">
        <DashboardHeader title={"Ministries"} />
        <Button onClick={() => handleOpenAdd()}>
          <AddTwoIcon />
        </Button>
      </div>
      <MinistriesList
        onSort={(column) => {
          setSortState((prev) => ({
            column,
            direction:
              prev.column === column && prev.direction === "asc"
                ? "desc"
                : "asc",
          }));
        }}
        sortState={sortState}
        data={fetchdata.data}
        page={page}
        totalPages={fetchdata.meta.totalPages}
        onClick={handleOpenPreview}
        onPageChange={handleChangePage}
        selected={selectedAction}
        setSelected={setSelectedAction}
        
      />
      <MinistriesPreview
        data={selectedData}
        onClose={handleClosePreview}
        open={openPreview}
        onSave={() => {}}
        onFileSelect={() => {}}
      />
      <MinistriesCreate 
        onClose={() => setOpenCreate(false)}
        open={openCreate}
        onCreate={() => {}}
        onFileSelect={() => {}}
      />
    </div>
  );
};

export default MinistriesClient;
