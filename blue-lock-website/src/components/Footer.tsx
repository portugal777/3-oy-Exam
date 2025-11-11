import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer style={{ textAlign: 'center', padding: '1rem', background: '#282c34', color: 'white' }}>
            <p>&copy; {new Date().getFullYear()} Blue Lock Anime. All rights reserved.</p>
            <nav>
                <a href="/home" style={{ margin: '0 1rem', color: 'white' }}>Home</a>
                <a href="/characters" style={{ margin: '0 1rem', color: 'white' }}>Characters</a>
                <a href="/episodes" style={{ margin: '0 1rem', color: 'white' }}>Episodes</a>
            </nav>
        </footer>
    );
};

export default Footer;