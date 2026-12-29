import { useMemo, useState } from "react";

export const usePagination = (data, itemsPerPage = 9) => {
  const safeData = useMemo(() => (Array.isArray(data) ? data : []), [data]);
  const totalItems = safeData.length;
  const [currentPage, setCurrentPage] = useState(0);
  // the list can shrink (search, delete), so never point past the last page
  const lastPage = Math.max(0, Math.ceil(totalItems / itemsPerPage) - 1);
  const page = Math.min(currentPage, lastPage);
  const startIndex = page * itemsPerPage;
  const pageData = safeData.slice(startIndex, startIndex + itemsPerPage);
  const nextPage = () => {
    if (startIndex + itemsPerPage < totalItems)
      setCurrentPage(page + 1);
  };

  const prevPage = () => {
    if (startIndex > 0) setCurrentPage(page - 1);
  };
  const endOfPage = useMemo(() => {
    const range = startIndex + itemsPerPage;
    if (range > totalItems) {
      return totalItems;
    }
    return range;
  }, [startIndex, totalItems, itemsPerPage]);
  return {
    pageData,
    currentPage: page,
    startIndex,
    totalItems,
    setCurrentPage,
    nextPage,
    prevPage,
    endOfPage,
  };
};
