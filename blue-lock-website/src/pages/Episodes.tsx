import React from 'react';

const Episodes: React.FC = () => {
    const episodes = [
        { number: 1, title: "The First Selection" },
        { number: 2, title: "The Second Selection" },
        { number: 3, title: "The Third Selection" },
        // Add more episodes as needed
    ];

    return (
        <div>
            <h1>Blue Lock Episodes</h1>
            <ul>
                {episodes.map(episode => (
                    <li key={episode.number}>
                        Episode {episode.number}: {episode.title}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Episodes;