import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Pagination = ({ total, cardsPerPage }) => {
  const { currentPage, setCurrentPage } = useContext(AppContext);
  const totalPages = Math.ceil(total / cardsPerPage);

  return (
    <div className="pagination">
      <button onClick={() => setCurrentPage(p => Math.max(p-1,0))}>Prev</button>
      {[...Array(totalPages)].map((_, i) => (
        <button
          key={i}
          className={i === currentPage ? 'active' : ''}
          onClick={() => setCurrentPage(i)}
        >
          {i+1}
        </button>
      ))}
      <button onClick={() => setCurrentPage(p => Math.min(p+1,totalPages-1))}>Next</button>
    </div>
  );
};

export default Pagination;
