import React from 'react';


const Pagination = ({ currentPage, totalPages, onPageChange, maxPagesToShow = 7 }) => {
  if (!totalPages || totalPages <= 1) return null;

  const half = Math.floor(maxPagesToShow / 2);
  let start = Math.max(1, currentPage - half);
  let end = Math.min(totalPages, start + maxPagesToShow - 1);
  if (end - start + 1 < maxPagesToShow) {
    start = Math.max(1, end - maxPagesToShow + 1);
  }

  const pages = [];
  for (let i = start; i <= end; i++) pages.push(i);

  const btn = (p, label = null) => (
    <button
      key={label ?? p}
      onClick={() => onPageChange(p)}
      disabled={p === currentPage}
      className={p === currentPage ? 'pagination-btn active' : 'pagination-btn'}
      aria-current={p === currentPage ? 'page' : undefined}
    >
      {label ?? p}
    </button>
  );

  return (
    <div className="pagination" aria-label="Пагинация">
      <button
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        className="pagination-btn"
      >
        «First
      </button>

      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="pagination-btn"
      >
        ‹Prev
      </button>

      {start > 1 && (
        <button onClick={() => onPageChange(start - 1)} className="pagination-btn">...</button>
      )}

      {pages.map(p => btn(p))}

      {end < totalPages && (
        <button onClick={() => onPageChange(end + 1)} className="pagination-btn">...</button>
      )}

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="pagination-btn"
      >
        Next›
      </button>

      <button
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
        className="pagination-btn"
      >
        Last»
      </button>
    </div>
  );
};

export default Pagination;

