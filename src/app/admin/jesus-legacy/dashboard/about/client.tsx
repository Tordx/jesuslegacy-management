"use client";
import ArticleServices, { ArticleProps, Articles } from "@/services/articles";
import React from "react";
import Button from "@/components/molecules/buttons";
import ArticleEditor from "./contents/sections/article-editor";
import DashboardHeader from "@/components/layouts/dashboard-header";
import AddTwoIcon from "@/components/icons/add-two-icon";
import ArticleList from "./contents/sections/article-list";
import { notify } from "@/lib/notify";
import ArticlePreview from "./contents/components/article-preview";


const AdminArticleClient = ({item}: {item: ArticleProps} ) => {
  const [fetchdata, setFetchData] = React.useState<ArticleProps>(item);
  const [selectedData, setSelectedData] = React.useState<Articles>(
    ArticleServices.ArticleMock,
  );
  const [referenced, setReferenced] = React.useState<Articles>(
    ArticleServices.ArticleMock,
  );
  const [openEditor, setOpenEditor] = React.useState<
    "update" | "add" | undefined
  >(undefined);
  const [openPreview, setOpenPreview] = React.useState<boolean>(false);
  const [page, setPage] = React.useState(1);
  const handleSetHTML = (e: Articles) => {
    setSelectedData(e);
  };

  const handleSubmit = async (type: string) => {
    if (!type) return;
    if (type === "add") {
      const res = await ArticleServices.add(selectedData);
      if (res.status) {
        setReferenced(ArticleServices.ArticleMock);
        setSelectedData(ArticleServices.ArticleMock);
        setOpenEditor(undefined);
        notify.success("Success", res.message);
      }
    } else if (type === "update" || type == "delete") {
      const res = await ArticleServices.update(selectedData, type);
      if (res.status) {
        notify.success("success", res.message);
        if (type === "delete") {
          setOpenEditor(undefined);
        } else {
          setReferenced(selectedData);
        }
      } else {
        notify.error("something went wrong", res.message);
      }
    } else {
      handlePreview();
    }
  };

  const handleOpenEditor = (e: "update" | "add") => {
    setOpenEditor(e);

    setReferenced(ArticleServices.ArticleMock);
    setSelectedData(ArticleServices.ArticleMock);
  };

  const handleOpenArticle = (data: Articles) => {
    handleOpenEditor("update");
    setSelectedData(data);
    setReferenced(data);
  };

  const handleCloseEditor = async () => {
    setOpenEditor(undefined);

    await ArticleServices.getPaginated(page).then((res) => {
      setFetchData(res);
    });
  };

  const handlePreview = async () => {
    setOpenPreview(!openPreview);
  };

  const handleChangePage = async (e: number) => {
    setPage(e)
    console.log(fetchdata)

  console.log(fetchdata.meta.totalPages)
     await ArticleServices.getPaginated(e).then((item) => {
      setFetchData(item);
    });
  }
  return (
    <div className="w-full flex flex-col">
      <div className="flex flex-row items-center justify-center">
        <DashboardHeader title={"article"} />
        <Button onClick={() => handleOpenEditor("add")}>
          <AddTwoIcon />
        </Button>
      </div>
      <ArticleList
        onClick={handleOpenArticle}
        data={fetchdata.data}
        page={page}
        totalPages={fetchdata.meta.totalPages}
        onPageChange={handleChangePage}
      />
      <ArticleEditor
        onClose={handleCloseEditor}
        open={Boolean(openEditor)}
        reference={
          referenced.html === selectedData.html &&
          referenced.title === selectedData.title
        }
        isAdd={openEditor ?? ""}
        onSubmit={handleSubmit}
        data={selectedData}
        setData={handleSetHTML}
      />
      <ArticlePreview
        data={selectedData}
        onClose={handlePreview}
        open={openPreview}
      />
    </div>
  );
};

export default AdminArticleClient;
