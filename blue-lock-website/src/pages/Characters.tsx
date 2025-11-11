import React from 'react';
import CharacterCard from '../components/CharacterCard';

const characters = [
    {
        id: 1,
        name: 'Isagi Yoichi',
        description: 'The main protagonist who strives to become the best striker.',
        image: '/assets/images/isagi.jpg'
    },
    {
        id: 2,
        name: 'Bachira Meguru',
        description: 'A talented dribbler with a unique playing style.',
        image: '/assets/images/bachira.jpg'
    },
    {
        id: 3,
        name: 'Chigiri Hyoma',
        description: 'A fast player known for his incredible speed.',
        image: '/assets/images/chigiri.jpg'
    }
];

const Characters: React.FC = () => {
    return (
        <div>
            <h1>Characters</h1>
            <div className="character-list">
                {characters.map(character => (
                    <CharacterCard key={character.id} character={character} />
                ))}
            </div>
        </div>
    );
};

export default Characters;