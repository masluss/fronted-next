"use client";

import { cn } from "@/app/helpers/classnames";
import { cartContext } from "@/context/CartContext";
import { Book } from "@/interfaces/book";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useContext } from "react";

interface Props {
  book: Book;
}

const PageCardStore = ({ book }: Props) => {
  const { addCartProducts } = useContext(cartContext);
  const { id, title, description, price, image, stock } = book;
  const { url, width, height } = image.formats.medium;
  const router = useRouter();

  const handleClickAddToCart = () => {
    addCartProducts({ id, title, price: parseFloat(price) });
    router.push("/cart");
  };

  return (
    <div className="border border-gray-200 bg-white shadow dark:border-gray-700 dark:bg-gray-800">
      <Image
        className="w-full rounded-t-lg"
        src={url}
        alt={`imagen de ${title}`}
        width={width}
        height={height}
      ></Image>
      <div className="p-5">
        <h5 className="MB-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          {title}
        </h5>
        <p className="mb-2 text-lg text-gray-500">{price}</p>
        <p className="mb-2 text-lg text-gray-500">{stock}</p>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400"></p>
        <button
          className={cn(
            "inline-flex items-center rounded-lg bg-blue-700 px-3 py-2 text-center text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800",
            stock === 0 && "pointer-events-none opacity-50",
          )}
          onClick={handleClickAddToCart}
        >
          {stock === 0 ? "Sin stock" : "Comprar"}
          <svg
            aria-hidden="true"
            className="-mr-1 ml-2 h-4 w-4"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default PageCardStore;
