import './Footer.css'
import insta from '../logo/insta.svg'
import ball from '../logo/ball.svg'
import twitter from '../logo/twitter.svg'
import youtube from '../logo/youtube.svg'
import send from '../logo/send.svg'

function Footer () {
    return(
    <>
        <div className="container">
            <div className="firstfott">
                <h1>Nexcent</h1>
                <p>Copyrigth &copy; {new Date().getFullYear()} Nexcent ltd.</p>
                <p>All rights reserved</p>
                <div className="img">
                    <div className="insta">
                        <img src={insta} alt="" />
                    </div>
                    <div className="ball">
                        <img src={ball} alt="" />
                    </div>
                    <div className="twitter">
                        <img src={twitter} alt="" />
                    </div>
                    <div className="youtube">
                        <img src={youtube} alt="" />
                    </div>
                </div>
            </div><br /><br /><br /><br /><br /><br /><br /><br /><br />
            <div className="lastfoot">
                <div className="company">
                    <h1>Company</h1>
                    <ul>
                      <li>About us</li><br /><br />
                      <li>Blog</li><br /><br />
                      <li>Contact us</li><br /><br />
                      <li>Pricing</li><br /><br />
                      <li>Testimonials</li><br /> <br />
                    </ul>
                </div>
                <div className="support">
                    <h1>Support</h1>
                    <ul>
                     <li>Help center</li><br /><br />

                     <li>Terms of service</li><br /><br />

                     <li>Legal</li><br /><br />

                     <li>Privacy policy</li><br /><br />

                     <li>Status</li><br /><br />
                    </ul>
                </div>
                <div className="stay">
                    <h1>Stay up to date</h1>
                    <input type="email" placeholder='Input your email' /><img src={send} alt="" />
                </div>
            </div>
        </div>
    </>
    )

}
export default Footer