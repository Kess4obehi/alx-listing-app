import React from 'react';
import {CardProps} from '../../interfaces'

const Card: React.FC<CardProps> = ({ title, description, imageUrl}) => {
  return (
    <div>
      <img src={imageUrl} alt={title} />
      <h2>{title}</h2>
      <p>{description}</p>    </div>
  );
};

export default Card;