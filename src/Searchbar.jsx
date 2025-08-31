import React, { useState, useEffect } from 'react';

function Searchbar({ onPostAdOpen }) {
    const [query, setQuery] = useState('');
    const [isSticky, setIsSticky] = useState(false);

    const handleSearch = () => {
        alert(`Searching for: ${query}`);
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className={`srch ${isSticky ? 'sticky' : ''}`}>
            {isSticky && (
                <img src="icons/logohome.png" alt="Logo" className="sticky-logo" />
            )}
            <div className="searchbar">
                <input 
                    type="text" 
                    placeholder="What are you looking for..." 
                    value={query} 
                    onChange={(e) => setQuery(e.target.value)}
                />
                <button onClick={handleSearch}>
                    <img src="icons/search.png" alt="Search Icon" className="search-icon" />
                </button>
            </div>
            {isSticky && <h1 class="pstadd2"><a href ="#" onClick={onPostAdOpen}>  POST YOUR AD </a></h1>}
        </div>
    );
}

export default Searchbar;
