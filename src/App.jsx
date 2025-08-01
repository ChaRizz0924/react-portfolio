function App() {
    return (
        <div className="profile">
            <nav className="navbar">
                <img src="/yes.jpg" alt="Logo" className="logo" />
                <ul>
                    <li><a href="https://www.facebook.com/shades.of.ghey">Facebook</a></li>
                    <li><a href="https://www.instagram.com/ghen_ius/">Instagram</a></li>
                    <li><a href="https://github.com/ChaRizz0924">GitHub</a></li>
                </ul>
            </nav>
            <div className="profile-content">
                <div className="box">
                    <img src="/yes.jpg" alt="Ghenaissa J. Mundia" className="profile-image" />
                    
                </div>
                <div className="box2">
                    <h3>Konnichiwa, mina! I'm</h3>
                    <h1><b>Ghenaissa J. Mundia</b></h1>
                    <p>I am a <b className="b">Web Developer</b> based in Philippines.</p>
                    <h3>About Me</h3>
                    <p>I am a passionate tech-savvy in his 20s and trying to figure out what his thing is. He want to achieve his dreams but don't know where to start because after all, he doesn't know what's his dream besides being rich and stable.</p>
                    <h4>Skills</h4>
                    <ul>
                        <li>HTML</li>
                        <li>CSS</li>
                        <li>JavaScript</li>
                        <li>React</li>
                        <li>Node.js</li>
                        <li>Express.js</li>
                        <li>Git</li>
                    </ul>    
                </div>
            </div>

            <footer className="footer">
                <p>&copy; 2025 Gheanisssa Mundia. All rights reserved.</p>
            </footer>
        </div>
    );

}
export default App;