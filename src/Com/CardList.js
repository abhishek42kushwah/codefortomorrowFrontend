import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import Card from './Card';
import Pagination from './Pagination';

const CardList = () => {
  const { allPosts, currentPage, isLoading, viewType } = useContext(AppContext);
  const cardsPerPage = 6;

  if (isLoading) return <h3>Loading...</h3>;

  const startIndex = currentPage * cardsPerPage;
  const currentCards = allPosts.slice(startIndex, startIndex + cardsPerPage);

  return (
    <div>
      <div className={`card-list ${viewType}`}>
        {currentCards.map(post => <Card key={post.id} post={post} />)}
      </div>
      <Pagination total={allPosts.length} cardsPerPage={cardsPerPage} />
    </div>
  );
};

export default CardList;
