import React from 'react';

interface CharacterCardProps {
    name: string;
    image: string;
    description: string;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ name, image, description }) => {
    return (
        <div className="character-card">
            <img src={image} alt={name} className="character-image" />
            <h3 className="character-name">{name}</h3>
            <p className="character-description">{description}</p>
        </div>
    );
};

export default CharacterCard;