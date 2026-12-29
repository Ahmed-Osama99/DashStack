import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faRotateRight } from "@fortawesome/free-solid-svg-icons";
import { useClickOutside } from "../../../hooks/useClickOutside";
import { useFilters } from "../hooks/useFilters";
import OrderDateFilter from "./OrderDateFilter";
import OrderTypeFilter from "./OrderTypeFilter";
import OrderStatusFilter from "./OrderStatusFilter";
import { useRef } from "react";
const FiltersContainer = () => {
  const filterGroupRef = useRef(null);
  const { resetAllFilters, toggleFilter, setOpenFilter } = useFilters();

  useClickOutside(filterGroupRef, () => {
    setOpenFilter(null);
  });

  return (
    <div
      ref={filterGroupRef}
      className="filters-container relative flex my-4 max-w-full bg-table-head w-fit divide-x divide-border rounded-xl"
    >
      <div className="md:relative">
        <button
          id="date"
          onClick={toggleFilter}
          className="px-2 py-4 sm:px-4 flex items-center gap-1 sm:gap-2 text-sm cursor-pointer hover:bg-table-hover transition-colors rounded-l-xl"
        >
          Date <FontAwesomeIcon icon={faAngleDown} />
        </button>
        <OrderDateFilter />
      </div>
      <div className="md:relative">
        <button
          id="type"
          className="px-2 py-4 sm:px-4 flex items-center gap-1 sm:gap-2 text-sm cursor-pointer hover:bg-table-hover transition-colors"
          onClick={toggleFilter}
        >
          Order Type <FontAwesomeIcon icon={faAngleDown} />
        </button>
        <OrderTypeFilter />
      </div>
      <div className="md:relative">
        <button
          id="status"
          onClick={toggleFilter}
          className="px-2 py-4 sm:px-4 flex items-center gap-1 sm:gap-2 text-sm cursor-pointer hover:bg-table-hover transition-colors"
        >
          Order Status <FontAwesomeIcon icon={faAngleDown} />
        </button>
        <OrderStatusFilter />
      </div>
      <button
        id="reset"
        onClick={resetAllFilters}
        className="px-2 py-4 sm:px-4 flex items-center gap-1 sm:gap-2 text-sm cursor-pointer hover:bg-table-hover transition-colors rounded-r-xl text-[#FF8743]"
      >
        <FontAwesomeIcon icon={faRotateRight} /> Reset All
      </button>
    </div>
  );
};
export default FiltersContainer;
