import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();
export const AppProvider = ({ children }) => {
  const [allPosts, setAllPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [viewType, setViewType] = useState('list');
  const [feedbackOpen, setFeedbackOpen] = useState(false); // new

  useEffect(() => {
    setTimeout(async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts');
      const data = await res.json();
      setAllPosts(data);
      setIsLoading(false);
    }, 5000);
  }, []);

  const removeCard = (id) => setAllPosts(allPosts.filter(post => post.id !== id));

  return (
    <AppContext.Provider value={{
      allPosts,
      currentPage,
      setCurrentPage,
      isLoading,
      viewType,
      setViewType,
      removeCard,
      feedbackOpen,
      setFeedbackOpen // provide globally
    }}>
      {children}
    </AppContext.Provider>
  );
};
