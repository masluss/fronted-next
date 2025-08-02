import { fecthApi } from "@/app/helpers/fetch-api";
import PageHeader from "@/components/PageHeader";
import { Post } from "@/interfaces/post";
import Image from "next/image";
import { notFound } from "next/navigation";
import React from "react";

const getData = async (slug = "") => {
  const path = "/posts";
  const urlParamsObjetc = {
    populate: "image",
    filters: {
      slug: slug,
    },
  };

  const { data } = await fecthApi(path, urlParamsObjetc);
  return data[0];
};

interface Props {
  params: {
    slug: string;
  };
}

const Slug = async ({ params }: Props) => {
  const { slug } = await params;

  const post: Post = await getData(slug);

  if (!post) {
    notFound();
  }

  const { title, description, body, createdAt, image } = post;

  const { url, width, height } = image?.formats?.medium || {
    url: "./file.svg",
    width: 200,
    height: 200,
  };

  return (
    <div className="space-y-8">
      <PageHeader text={title}></PageHeader>
      <p className="text-gray-500">{createdAt}</p>
      <Image
        className="h-auto rounded-t-lg"
        src={url}
        alt={`image ${title}`}
        width={width}
        height={height}
      />
      <p className="mb-3 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        {description}
      </p>
      <div className="prose">
        {body.map((block, index) => (
          <p
            key={index}
            className="mb-3 text-2xl font-bold tracking-tight text-gray-900 dark:text-white"
          >
            {block.children.map((child) => child.text).join("")}
          </p>
        ))}
      </div>
    </div>
  );
};

export default Slug;
