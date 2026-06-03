"use client";
import AddTwoIcon from "@/components/icons/add-two-icon";
import DashboardHeader from "@/components/layouts/dashboard-header";
import Button from "@/components/molecules/buttons";
import {
  Activities,
  ActivitiesProps,
  ActivitiesService,
  ActivityImages,
} from "@/services/activities";
import ActivitiesList from "./contents/sections/activities-list";
import React from "react";
import ActivitiesCreate from "./contents/components/activities-create";
import ActivitiesPreview from "./contents/components/activities-preview";
import ActivityListPreview from "./contents/components/activities-list-preview";
import { notify } from "@/lib/notify";

const ActivitiesClient = ({ item }: { item: ActivitiesProps }) => {
  const [fetchdata, setFetchData] = React.useState<ActivitiesProps>(item);
  const [selectedData, setSelectedData] = React.useState<Activities>(
    ActivitiesService.productMock,
  );
  const [openCreate, setOpenCreate] = React.useState<boolean>(false);
  const [openPreview, setOpenPreview] = React.useState<boolean>(false);
  const [openListPreview, setOpenListPreview] = React.useState<boolean>(false);
  const [selectedAction, setSelectedAction] = React.useState<Activities | null>(
    null,
  );
  const [page, setPage] = React.useState(1);
  const [sortState, setSortState] = React.useState<{
    column: string;
    direction: "asc" | "desc";
  }>({ column: "", direction: "asc" });
  const [images, setImages] = React.useState<ActivityImages[]>([]);
  const [imagesUpload, setImagesUpload] = React.useState<File[] | null>(null)
  const [bannerUpload, setBannerUpload] = React.useState<File | null>(null)
  const [isImagesLoading, setIsImagesLoading] = React.useState<boolean>(false);
  const handleOpenAdd = () => {
    setOpenCreate(true);
  };

  const handleChangePage = async (e: number) => {
    setPage(e);
    await ActivitiesService.getPaginated(e).then((item) => {
      setFetchData(item);
    });
  };

  const handleOpenPreview = async (data: Activities) => {
    setSelectedData(data);
    setOpenPreview(true);
    setSelectedAction(null);
    setIsImagesLoading(true);
    await ActivitiesService.getImages(data.id)
      .then((res) => {
        setImages(res);
      })
      .finally(() => {
        setIsImagesLoading(false);
      });
  };

  const handleClosePreview = async () => {
    setOpenPreview(false);
    setSelectedData(ActivitiesService.productMock);
    setSelectedAction(null);
  };

  const handleDeleteImage = async (data: ActivityImages) => {
    await ActivitiesService.delete(data.id, "activity_images")
      .then(async (a) => {
        if (a.status) {
          notify.success("Image deleted successfully", a.message);
        }
      })
      .finally(async () => {
        await ActivitiesService.getImages(selectedData.id).then((res) => {
          setImages(res);
        });
      });
  };

  

  const handlePatchActivity = async (form: Activities) => {
    await ActivitiesService.patch(form.id , form, bannerUpload, imagesUpload)
      .then((a) => {
        if (a.status) {
          notify.success("Activity updated successfully", a.message);
        } else {
          notify.error('Oooops', a.message)
        }
      })
      .finally(async () => {
        await ActivitiesService.getPaginated(page).then((item) => {
          setFetchData(item);
        });
      });
  }
  return (
    <div className="w-full flex flex-col">
      <div className="flex flex-row items-center justify-center gap-4">
        <DashboardHeader title={"Activities"} />
        <Button
          variant="outline"
          className="w-75"
          onClick={() => setOpenListPreview(true)}
        >
          Open Preview
        </Button>
        <Button onClick={() => handleOpenAdd()}>
          <AddTwoIcon />
        </Button>
      </div>
      <ActivitiesList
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
      <ActivitiesPreview
        data={selectedData}
        onClose={handleClosePreview}
        open={openPreview}
        onSave={handlePatchActivity}
        onBannerSelect={setBannerUpload}
        onMultipleImageSelect={setImagesUpload}
        onDelete={handleDeleteImage}
        images={images}
        imagesLoading={isImagesLoading}
      />
      <ActivitiesCreate
        onClose={() => setOpenCreate(false)}
        open={openCreate}
        onCreate={() => {}}
        onFileSelect={() => {}}
      />
      <ActivityListPreview
        data={item.data}
        onClose={() => setOpenListPreview(false)}
        open={openListPreview}
      />
    </div>
  );
};

export default ActivitiesClient;
