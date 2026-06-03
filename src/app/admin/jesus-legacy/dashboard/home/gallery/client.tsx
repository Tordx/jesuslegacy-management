"use client";
import HomeServices, { HomeProps, Home } from "@/services/home";
import React from "react";
import DashboardHeader from "@/components/layouts/dashboard-header";
import AddTwoIcon from "@/components/icons/add-two-icon";
import GalleryList from "./contents/sections/gallery-list";
import ImagePreview from "./contents/components/image-preview";


const AdminHomeClient = ({item}: {item: HomeProps} ) => {
  const [fetchdata, setFetchData] = React.useState<HomeProps>(item);
  const [selectedData, setSelectedData] = React.useState<Home>(
    HomeServices.HomeMock,
  );
  const [openAction, setOpenAction] = React.useState<boolean>(false);
  const [page, setPage] = React.useState(1);

  const handleOpenActions = (e: Home) => {
      setSelectedData(e);
      console.log('i am open')
      setOpenAction(true)
  }

  const handleChangePage = async (e: number) => {
    setPage(e)

  console.log(fetchdata.meta.totalPages)
     await HomeServices.getPaginated(e).then((item) => {
      setFetchData(item);
    });
  }

  const openAddModal = () => {
    setSelectedData(HomeServices.HomeMock);
  }
  return (
    <div className="w-full flex flex-col">
      <div>
      <div className="flex flex-row items-center justify-center pb-4">
        <DashboardHeader title={"Gallery"} />

        <button className="bg-linear-to-r from-amber-500 to-yellow-600 text-black hover:opacity-90 cursor-pointer" onClick={openAddModal}>
          <AddTwoIcon />
        </button>
      </div>
      <GalleryList
        onClick={handleOpenActions}
        data={fetchdata.data}
        page={page}
        totalPages={fetchdata.meta.totalPages}
        onPageChange={handleChangePage}
      />
      <ImagePreview
        data={selectedData}
        open={openAction}
        onClose={() => setOpenAction(false)}
        onDelete={() => {}}
      />
    </div>
    </div>
  );
};

export default AdminHomeClient;
