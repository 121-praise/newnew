import React from "react";
import Image from "next/image";
import ForwardIcon from "../../assets/icons/forward-icon.svg";
import BackwardIcon from "../../assets/icons/backward-icon.svg";
import { DOTS, usePagination } from "./paginationHook";

type PaginationProps = {
  itemsPerPage: number;
  totalContent: number;
  currentPage: number;
  // setCurrentPage: (page: number) => void;
  // setItemsPerPage?: (perPage: number) => void;
  setItems: (items: unknown[]) => void;
  setToPage: (page: number) => void;
  showNextPage: () => void;
  showPreviousPage: () => void;
  siblingCount?: number;
};

const Pagination: React.FC<PaginationProps> = ({
  itemsPerPage,
  totalContent,
  showNextPage,
  siblingCount = 1,
  showPreviousPage,
  currentPage,
  setToPage,
  // setItemsPerPage,
  // setCurrentPage,
  setItems,
}) => {
  const paginationRange = usePagination({
    currentPage,
    totalCount: totalContent,
    siblingCount,
    pageSize: itemsPerPage,
  });

  function handlePageNumberClick(pageNumber: number) {
    setItems([]);
    setToPage(pageNumber);
  }

  return (
    <div className="py-2 flex justify-between">
      <div>
        <p className="text-sm text-type-disabled">
          Showing
          <span className="font-medium mx-1">
            {currentPage * itemsPerPage - itemsPerPage + 1}
          </span>
          to
          <span className="font-medium mx-1">
            {totalContent < currentPage * itemsPerPage
              ? totalContent
              : currentPage * itemsPerPage}
          </span>
          of <span className="font-medium mx-1">{totalContent}</span> items
        </p>
      </div>

      <div>
        <nav
          className="flex justify-end items-center gap-2 rounded-[100px]"
          aria-label="pagination"
        >
          {currentPage > 1 && (
            <div
              onClick={showPreviousPage}
              className="border border-[#54555B] h-[36px] w-[48px] rounded-[15px] flex justify-center items-center cursor-pointer"
            >
              <Image
                src={BackwardIcon}
                height={200}
                width={200}
                className="h-[20px] w-[20px]"
                alt="Previous"
              />
            </div>
          )}

          {paginationRange?.map((pageNumber, index) => {
            if (pageNumber === DOTS) {
              return (
                <div key={index} className="pagination-item dots">
                  &#8230;
                </div>
              );
            }

            return (
              <div
                key={pageNumber}
                onClick={() => handlePageNumberClick(Number(pageNumber))}
                className="cursor-pointer"
              >
                {pageNumber === currentPage ? (
                  <div className="border border-brand-300 h-[36px] w-[48px] rounded-[15px] bg-[#1DB07B] flex justify-center items-center">
                    <div className="font-medium text-base text-white">
                      {pageNumber}
                    </div>
                  </div>
                ) : (
                  <div className="border h-[36px] w-[48px] border-[#54555B] rounded-[15px] flex justify-center items-center">
                    <div className="font-medium text-base text-gray-300">
                      {pageNumber}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {currentPage < totalContent / itemsPerPage && (
            <div
              onClick={showNextPage}
              className="border border-[#54555B] h-[36px] w-[48px] rounded-[15px] flex justify-center items-center cursor-pointer"
            >
              <Image
                src={ForwardIcon}
                height={200}
                width={200}
                className="h-[20px] w-[20px]"
                alt="Next"
              />
            </div>
          )}
        </nav>
      </div>
    </div>
  );
};

export default Pagination;
