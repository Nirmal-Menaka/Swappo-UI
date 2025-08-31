import React, { useState } from "react";

import Header from "./Header.jsx";
import Category from "./Category.jsx";
import Footer from "./Footer.jsx";
import Searchbar from "./Searchbar.jsx";
import LoginModel from "./LoginModel.jsx";
import ChatModel from "./ChatModel.jsx";
import PostAd from "./PostAd.jsx"; 
import MyList from "./MyList.jsx"; 
import WelcomeScreen from "./WelcomeScreen.jsx";  
import SlideShow from "./SlideShow.jsx";
import HomeContent from "./HomeContent";
import Gmap from './Gmap';

function App() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isChatPanelOpen, setIsChatPanelOpen] = useState(false);
  const [isPostAdOpen, setIsPostAdOpen] = useState(false);
  const [isMyListOpen, setIsMyListOpen] = useState(false);
  const [isWelcomeScreenVisible, setIsWelcomeScreenVisible] = useState(true);
  const [showGrid, setShowGrid] = useState(false); // Lifted state from Category
  const [isMapOpen, setIsMapOpen] = useState(false); // State for map visibility
  const toggleLoginModal = () => setIsLoginModalOpen((prev) => !prev);
  const toggleChatPanel = () => setIsChatPanelOpen((prev) => !prev);
  const togglePostAd = () => setIsPostAdOpen((prev) => !prev);
  const toggleMyList = () => setIsMyListOpen((prev) => !prev);
  const handleExploreClick = () => setIsWelcomeScreenVisible(false);

  const handleGetStartedClick = () => {
    setIsMapOpen(true); // Open map when "Get Started" button is clicked
  };

  const handleCloseMap = () => {
    setIsMapOpen(false); // Close map
  };

  return (
    <>
      {isWelcomeScreenVisible ? (
        <WelcomeScreen 
        onExploreClick={handleExploreClick}
        onLoginClick={toggleLoginModal}
        />
      ) : (
        <>
          <Header onOpen={toggleLoginModal} onChatOpen={toggleChatPanel} onPostAdOpen={togglePostAd} onMyListOpen={toggleMyList} />
          <Searchbar onPostAdOpen={togglePostAd}/>
          {!showGrid && <SlideShow />}  {/* Hide SlideShow when showGrid is true */}
          <Category showGrid={showGrid} setShowGrid={setShowGrid} />
          {isLoginModalOpen && <LoginModel onClose={toggleLoginModal} />}
          {isChatPanelOpen && <ChatModel onClose={toggleChatPanel} isOpen={isChatPanelOpen} />}
          {isPostAdOpen && <PostAd onClose={togglePostAd} />} 
          {isMyListOpen && <MyList onClose={toggleMyList} />} 
          {!showGrid && <HomeContent onGetStartedClick={handleGetStartedClick} />}
          {isMapOpen && <Gmap onClose={handleCloseMap} />} {/* Pass close handler to Gmap */}

          <Footer />
        </>
      )}
      {/* ✅ Always render login modal so it works on both WelcomeScreen and MainApp */}
    {isLoginModalOpen && <LoginModel onClose={toggleLoginModal} />}
    </>
  );
}

export default App;
