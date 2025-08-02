import PageHeader from "@/components/PageHeader";
import { getStrapiURL } from "../helpers/api-helper";
import { fecthApi } from "../helpers/fetch-api";
import PageCardImage from "@/components/PageCardImage";
import { Post } from "@/interfaces/post";
import PagePagination from "@/components/PagePagination";

const getData = async (page = 1, pageSize = 2) => {
  const path = "/posts";
  const urlParamsObjetc = {
    populate: "*",
    sort: {
      createdAt: "asc",
    },
    pagination: {
      page: page,
      pageSize: pageSize,
    },
  };

  const { data, meta } = await fecthApi(path, urlParamsObjetc);

  return { data, pagination: meta.pagination };
};

interface Props {
  searchParams: {
    page?: string;
  };
}

const Blog = async ({ searchParams }: Props) => {
  const { page } = searchParams;

  let pageNumber = page ? parseInt(page) : 1;

  if (isNaN(pageNumber) || pageNumber < 1) {
    pageNumber = 1;
  }
  const { data, pagination } = await getData(pageNumber);

  return (
    <div className="space-y-8 px-3">
      <PageHeader text="Latest Posts"></PageHeader>
      <PagePagination pagination={pagination}></PagePagination>
      <div className="grid gap-4">
        {data.map((post: Post) => (
          <PageCardImage key={post.id} post={post}></PageCardImage>
        ))}
      </div>
    </div>
  );
};

export default Blog;
