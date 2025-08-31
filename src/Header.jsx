

function Header({ onOpen, onChatOpen,onPostAdOpen,onMyListOpen }){

    return(

        <header>
           <top class="top">
                <h1 class="logo">
                    <img src="icons/logohome.png" alt="My Website Logo"></img>
                </h1>

                        <nav class ="navcls"> 

                                <li><img src="icons/home.png" class="icons"></img>
                                <a href ="#">  Home</a></li>

                                <li><img src="icons/chat.png" class="icons"></img>
                                <a href ="#" onClick={onChatOpen}>  Chat</a></li>

                                {/*
                                <li><img src="icons/log.png" class="icons"></img>
                                <a href ="#" onClick={onOpen} >  Login</a></li>
                                */}
                
                        </nav>
                        <h1 class="mylist"><a href ="#" onClick={onMyListOpen}>  View My Listing </a></h1>
                        <h1 class="pstadd"><a href ="#" onClick={onPostAdOpen}>  POST YOUR AD </a></h1>
                        <h1 className="Loginbutton2">
                            <a href ="#" onClick={onOpen}>
                                User
                                <img src="icons/user.png" alt="Profile" className="profile-icon2" />
                                
                            </a>
                        </h1>

           </top> 
           


        </header>
    );

}

export default Header
