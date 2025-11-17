import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const PostCard = ({ post }) => {
  const { removeCard, viewType } = useContext(AppContext);
  const randomImage = `https://picsum.photos/200?random=${post.id}`;

  return (
    <div className={`post-card ${viewType}`}>
      <img src={randomImage} alt="post" className="post-card-img" />
      
      <div className="post-card-content">
        <h4 className="post-card-title">{post.title}</h4>
        <p className="post-card-body">{post.body.substring(0, 100)}...</p>
      </div>

      <button className="remove-btn" onClick={() => removeCard(post.id)}>❌</button>
    </div>
  );
};

export default PostCard;
