const Pagination = ({ startIndex, endOfPage, totalItems, prevPage, nextPage }) => {
  if (totalItems === 0) return null;
  return (
    <div className="flex items-center justify-between px-4 pt-5 md:px-8">
      <p className="text-sm text-muted tabular-nums">
        {startIndex + 1} to {endOfPage} of {totalItems}
      </p>
      <div className="flex gap-2">
        <button className="btn" onClick={prevPage} disabled={startIndex === 0}>
          Previous
        </button>
        <button
          className="btn"
          onClick={nextPage}
          disabled={endOfPage === totalItems}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
