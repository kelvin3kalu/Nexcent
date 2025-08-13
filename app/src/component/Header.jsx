import './Header.css'
import logo from '../logolo.svg'
function Header (){
//   function toggleMenu() {
//     const menu = document.getElementById("mobileMenu");

//     if (menu.classList.contains("active")) {
//         menu.classList.remove("active"); // Slide sidebar out
//     } else {
//         menu.classList.add("active"); // Slide sidebar in
//     }
//     console.log(menu);
// }
    return(
        <>
          <div className='nav'>
            <div className="logo">
              <div className="nex"><img src={logo} alt="" /></div>
              <div className="logoead"><h1>Nexcent</h1></div>
            </div>
            <nav className="navbar">
              <div className="logo">MyWebsite</div>
                <ul className="nav-links">
                  <li><a href="#">Home</a></li>
                  <li><a href="#">About</a></li>
                  <li><a href="#">Feauters</a></li>
                  <li><a href="#">Products</a></li>
                </ul>
              {/* <div className="hamburger" onClick={toggleMenu()}>☰</div> */}
            </nav>
            <div className="mobile-menu" id="mobileMenu">
              <ul>
               <li><a href="#">Home</a></li>
               <li><a href="#">About</a></li>
               <li><a href="#">Services</a></li>
               <li><a href="#">Contact</a></li>
              </ul>
            </div>

              <div className="butt">
                <div className="log">
                 <button>Log in</button>
                </div>
                <div className="Sign">
                 <button>Sign up</button>
                </div>
              </div>
          </div>
        </>
    )
}
export default Header