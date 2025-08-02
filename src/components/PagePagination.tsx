import { cn } from "@/app/helpers/classnames";
import Link from "next/link";

interface Props {
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}

const PagePagination = ({ pagination }: Props) => {
  const { page, pageSize, pageCount, total } = pagination;
  const classNumber =
    "flex h-8 items-center justify-center border border-gray-300 bg-white px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white";
  const classNumberActive =
    "flex h-8 items-center justify-center border border-gray-300 bg-blue-50 px-3 text-blue-600 hover:bg-blue-100 hover:text-blue-700 dark:border-gray-700 dark:bg-gray-700 dark:text-white";
  const classPrevious =
    "ms-0 flex h-8 items-center justify-center rounded-s-lg border border-e-0 border-gray-300 bg-white px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white";
  const classNext =
    "flex h-8 items-center justify-center rounded-e-lg border border-gray-300 bg-white px-3 leading-tight text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white";
  return (
    <>
      <nav className="text-center" aria-label="Page navigation example">
        <ul className="inline-flex -space-x-px text-sm">
          <li>
            <Link
              href={
                page === 1 ? `/blog?page=${page}}` : `/blog?page=${page - 1}`
              }
              /*className={`${classPrevious} ${page === 1 ? "pointer-events-none opacity-50" : ""}`}*/
              //Forma usando classnames.ts que usa tailwing-merge y clsx
              //pos no entendi : (
              className={cn(classPrevious, {
                "pointer-events-none opacity-50": page === 1,
              })}
            >
              Previous
            </Link>
          </li>
          {Array.from({ length: pageCount }).map((_, index) => (
            <li key={index}>
              <Link
                href={`/blog?page=${index + 1}`}
                className={`${index + 1 === page ? classNumberActive : classNumber}`}
              >
                {index + 1}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={
                page === pageCount
                  ? `/blog?page=${page}}`
                  : `/blog?page=${page + 1}`
              }
              className={`${classPrevious} ${page === 1 ? "pointer-events-none opacity-50" : ""}`}
            >
              Next
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default PagePagination;
