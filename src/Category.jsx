import { useState } from "react";
import ToggleSwitch from './ToggleSwitch';



function Category({ showGrid, setShowGrid }) {
    const [resetKey, setResetKey] = useState(0);
    const [clickedTile, setClickedTile] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 5;
    const [isFilterVisible, setIsFilterVisible] = useState(false);
    const [activeCategory, setActiveCategory] = useState("");
    const [selectedItem, setSelectedItem] = useState(null); // New state for selected item
    const [isPopupVisible, setIsPopupVisible] = useState(false); // New state for popup visibility

    const categoryItems = {
        "Electronic Items": [
            { title: "Smart Phone", img: "icons/cat/3.png", description: "A stylish wooden chair for your home." },
            { title: "JBL Headset", img: "icons/cat/1.png", description: "High-quality sound with JBL headset." },
            { title: "Apple Tablet", img: "icons/cat/5.png", description: "Perfect tent for your next camping trip." },
            { title: "Smartphone", img: "icons/cat/6.png", description: "Stay connected with the latest smartphone." },
            { title: "Laptop", img: "icons/cat/7.png", description: "Portable laptop with powerful features." },
            { title: "Camera", img: "icons/cat/8.png", description: "Capture memories with this high-end camera." },
            { title: "Headphones", img: "icons/cat/9.png", description: "Experience immersive audio with these headphones." },
            { title: "Speaker", img: "icons/cat/10.png", description: "Portable speaker for music on the go." },
            { title: "Watch", img: "icons/cat/11.png", description: "Elegant watch for any occasion." },
        ],
        "Sports Items": [
            { title: "Football", img: "icons/cat/12.png", description: "Perfect football for outdoor games." },
            { title: "Tennis Racket", img: "icons/cat/13.png", description: "A lightweight racket for professional play." },
            { title: "Basketball", img: "icons/cat/14.png", description: "High-quality basketball for all levels." },
            { title: "Baseball Bat", img: "icons/cat/13a.png", description: "Durable baseball bat for your game." },
            { title: "Soccer Shoes", img: "icons/cat/15.png", description: "Comfortable soccer shoes for peak performance." },
            { title: "Yoga Mat", img: "icons/cat/16.png", description: "Non-slip yoga mat for your fitness routine." },
            { title: "Dumbbells", img: "icons/cat/17.png", description: "Pair of dumbbells for strength training." },
            { title: "Jump Rope", img: "icons/cat/18.png", description: "A high-quality jump rope for cardio workouts." },
            { title: "Gym Bag", img: "icons/cat/19.png", description: "Spacious gym bag for your essentials." },
        ],
       "Furniture": [
            { title: "Sofa", img: "icons/cat/20.png", description: "Comfortable sofa for your living room." },
            { title: "Table", img: "icons/cat/21.png", description: "Stylish table for your dining space." },
            { title: "Chair", img: "icons/cat/22.png", description: "Ergonomic chair for comfort and style." },
            { title: "Bookshelf", img: "icons/cat/23.png", description: "Sleek bookshelf to organize your books." },
            { title: "Wardrobe", img: "icons/cat/24.png", description: "Spacious wardrobe for your clothes." },
            { title: "Lamp", img: "icons/cat/25.png", description: "Ambient lamp to brighten your room." },
            { title: "Couch", img: "icons/cat/26.png", description: "Cozy couch for relaxation." },
            { title: "Desk", img: "icons/cat/27.png", description: "Modern desk for your workspace." },
            { title: "Mirror", img: "icons/cat/28.png", description: "Stylish mirror for your home." }
        ],
        "Outdoor & Travel": [
            { title: "Tent", img: "icons/cat/29.png", description: "Durable tent for outdoor adventures." },
            { title: "Backpack", img: "icons/cat/30.png", description: "Spacious backpack for your travels." },
            { title: "Sleeping Bag", img: "icons/cat/31.png", description: "Comfortable sleeping bag for camping." },
            { title: "Camping Stove", img: "icons/cat/32.png", description: "Compact camping stove for cooking outdoors." },
            { title: "Water Bottle", img: "icons/cat/33.png", description: "Portable water bottle for hydration on the go." },
            { title: "Hiking Shoes", img: "icons/cat/34.png", description: "Durable hiking shoes for all terrains." },
            { title: "Travel Pillow", img: "icons/cat/35.png", description: "Comfortable travel pillow for long journeys." },
            { title: "Camping Chair", img: "icons/cat/36.png", description: "Portable camping chair for outdoor relaxation." },
            { title: "Flashlight", img: "icons/cat/37.png", description: "Bright flashlight for your night-time adventures." }
        ]

    };

    const handleClick = (tileId) => {
        setShowGrid(true);
        setClickedTile(tileId);
        setResetKey(prevKey => prevKey + 1);

        switch (tileId) {
            case 1:
                setActiveCategory("Electronic Items");
                break;
            case 2:
                setActiveCategory("Sports Items");
                break;
            case 3:
                setActiveCategory("Furniture");
                break;
            case 4:
                setActiveCategory("Outdoor & Travel");
                break;
            default:
                setActiveCategory("");
        }
    };

    const handleGoBack = () => {
        setShowGrid(false);
        setClickedTile(null);
        setActiveCategory("");
    };

    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(prev => prev - 1);
        }
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(prev => prev + 1);
        }
    };

    const handleFilterClick = () => {
        setIsFilterVisible(!isFilterVisible);
    };

    const handleViewItem = (item) => {
        setSelectedItem(item); // Set the selected item
        setIsPopupVisible(true); // Show the popup
    };

    const closePopup = () => {
        setIsPopupVisible(false); // Hide the popup
    };

    const renderCards = () => {
        const items = categoryItems[activeCategory] || [];
        return items.map((item, index) => (
            <div key={index} className="item-card">
                <div className="card" style={{ width: '100%', height: '300px' }}>
                    <img className="card-img-top" src={item.img} alt="Card image cap" />
                    <div className="card-body">
                        <h5 className="card-title">{item.title}</h5>
                        <p className="card-text">{item.description}</p>
                        <button className="btn btn-primary" onClick={() => handleViewItem(item)}>View Item</button>
                        <img src="icons/save.png" className="cardicon" alt="Sample" />
                        <img src="icons/share.png" className="cardicon" alt="Sample" />
                        
                    </div>
                </div>
            </div>
        ));
    };

    return (
        <div className="container">
            <div className={`topTiles ${showGrid ? "shrink" : ""}`}>
                <div className="smallTile" onClick={() => handleClick(1)}>
                    {clickedTile !== 1 ? (
                        <>
                            <img src="icons/cat1.png" alt="Tile 1" className="tile-image" />
                            <span className="tile-text">Electronics</span>
                        </>
                    ) : (
                        <img src="icons/electronics.png" alt="Tile 1 Clicked" className="tile-image" />
                    )}
                </div>
                <div className="smallTile" onClick={() => handleClick(2)}>
                    {clickedTile !== 2 ? (
                        <>
                            <img src="icons/cat2.png" alt="Tile 2" className="tile-image" />
                            <span className="tile-text">Sports</span>
                        </>
                    ) : (
                        <img src="icons/sport.png" alt="Tile 2 Clicked" className="tile-image" />
                    )}
                </div>
                <div className="smallTile" onClick={() => handleClick(3)}>
                    {clickedTile !== 3 ? (
                        <>
                            <img src="icons/cat3.png" alt="Tile 3" className="tile-image" />
                            <span className="tile-text">Furniture</span>
                        </>
                    ) : (
                        <img src="icons/furniture.png" alt="Tile 3 Clicked" className="tile-image" />
                    )}
                </div>
                <div className="smallTile" onClick={() => handleClick(4)}>
                    {clickedTile !== 4 ? (
                        <>
                            <img src="icons/cat4.png" alt="Tile 4" className="tile-image" />
                            <span className="tile-text">Outdoor & Travel</span>
                        </>
                    ) : (
                        <img src="icons/travel.png" alt="Tile 4 Clicked" className="tile-image" />
                    )}
                </div>
            </div>

            {showGrid && (
                <div key={resetKey} className="category">
                    <div className="buttonContainer">
                        <h3>{activeCategory}</h3>
                        <button className="goBackBtn" onClick={handleGoBack}>Back Home</button>
                        <button className="filtersBtn" onClick={handleFilterClick}>Filters</button>
                    </div>

                    <div className={`filterinfo ${isFilterVisible ? 'visible' : ''}`}>
                        <div className="Frow">
                            <div><h1> Smart Listing <span> - Enable Smart Listing and get enhanced experience</span> </h1></div>
                            <div className="togbtn"><ToggleSwitch id="filterToggle" onChange={(state) => console.log("Switch is", state ? "ON" : "OFF")} /> </div>
                        </div>
                        <div className="Srow">
                            <h2> </h2>
                        </div>
                    </div>

                    <div className="horizgrid">
                        {renderCards()}
                    </div>

                    <div className="pagination-buttons">
                        <button className="pagination-btn" style={{ marginRight: '10px' }} onClick={handlePrevPage}>&lt;</button>
                        <span className="page-counter">Page {currentPage} of {totalPages}</span>
                        <button className="pagination-btn" onClick={handleNextPage}>&gt;</button>
                    </div>
                </div>
            )}

            {/* Popup for View Item */}
            {isPopupVisible && (
                <div className="popup-overlay">
                    <div className="popup-content">
                        <button className="close-btn" onClick={closePopup}>×</button>
                        <img src={selectedItem.img} alt={selectedItem.title} className="popup-image" />
                        <h2>{selectedItem.title}</h2>
                        <p>{selectedItem.description}</p>
                        <div className="viwpopcontbtn">
                            <div> 
                                <button className="viewLocationBtn">View Location</button>
                            </div>
                            <div>
                                {/* Bootstrap Dropdown */}
                                    <div className="btn-group">
                                        <button className="btn btn-secondary btn-lg dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        Propose Trade 
                                        </button>
                                        <ul className="dropdown-menu">
                                            <li><a className="dropdown-item" href="#">Your Item 1</a></li>
                                            <li><a className="dropdown-item" href="#">Your Item 2</a></li>
                                            <li><a className="dropdown-item" href="#">Your Item 3</a></li>
                                        </ul>
                                    </div>

                            </div>
                            <div> 
                                    <button className="confirmtrdBtn">Confirm Trade</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Category;