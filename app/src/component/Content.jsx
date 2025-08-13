import firstImage from '../assets/Illustration1.svg';
import firstlogo from  '../logo/firstlogo.svg'
import secondlogo from '../logo/secondLogo .svg'
import thirdlogo from '../logo/thirdLogo .svg'
import fourthlogo from '../logo/fourthLogo.svg'
import fifthlogo from '../logo/fifthLogo.svg'
import sixthlogo from '../logo/sixthLogo.svg'
import seventhlogo from '../logo/seventhLogo.svg'
import people from '../logo/people.svg'
import building from '../logo/building.svg'
import team from '../logo/team.svg'
import fram from '../logo/Frame 35.svg'
import memeber from '../logo/member.svg'
import wallet from '../logo/wallet.svg'
import club from '../logo/club.png'
import event from '../logo/event.svg'
import pana from '../logo/pana.svg'
import earpod from '../logo/newear.png'
import firstmg from '../logo/1.png'
import secondmg from '../logo/2.png'
import thirdmg from '../logo/3.png'
import './Content.css'


function Content(){
  

   return(
  <>
      <div className="Container">
        <div className="first-cont">
         <div className="first-yarn">
            <h1>Lessons and insights <br /><span>from 8 years</span></h1>
            <p>Where to grow your business as a photographer: site or social media?</p>
            <button>Register</button>
         </div>
        <div className="first-image">
            <img src={firstImage}alt="" />
        </div>
        </div>
        <div className="our">
          <h1>Our Clients</h1>
          <p>We have been working with some Fortune 500+ clients</p>
        </div>
        <div className="logos">
          <div className="firstlogo">
            <img src= {firstlogo} alt="" />
          </div>
          <div className="secondlogo">
            <img src= {secondlogo} alt="" />
          </div>
          <div className="thirdlogo">
            <img src= {thirdlogo} alt="" />
          </div>
          <div className="fourthlogo">
            <img src= {fourthlogo} alt="" />
          </div>
          <div className="fifthlogo">
            <img src= {fifthlogo} alt="" />
          </div>
          <div className="sixthlogo">
            <img src= {sixthlogo} alt="" />
          </div>

          <div className="seventhlogo">
            <img src= {seventhlogo} alt="" />
          </div>
        </div>
        <div className="manage">
          <h1>Manage your entire community in a single system</h1>
          <p>Who is Nextcent suitable for?</p>
        </div>
        <div className="pbt">
          <div className="peop">
            <img src={people} alt="" />
            <h1>Membership Organisations</h1>
            <p>Our membership management software provides full automation of membership renewals and payments</p>
          </div>
          <div className="build">
            <img src={building} alt="" />
            <h1>National Associations</h1>
            <p>Our membership management software provides full automation of membership renewals and payments</p>
          </div>
          <div className="team">
            <img src={team} alt="" />
            <h1>Clubs And Groups</h1>
            <p>Our membership management software provides full automation of membership renewals and payments</p>
          </div>
        </div>
      </div>
      <div className="imlo">      
        <div className="image">
         <img src={fram} alt="" />
        </div>
        <div className="lo">
          <h1>The unseen of spending three years at Pixelgrade</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia quas provident nihil consequatur dolorem vitae facilis. Numquam deserunt est possimus, pariatur sint doloribus. Quam, laudantium aspernatur id asperiores eum voluptates!</p>
          <button>Learn More</button>  
        </div>
      </div>
      <div className="new">
        <div className="newcont">
        <div className="help">
           <h1>Helping a local <br /><span>business reinvent itself</span></h1>
           <p>We reached here with our hard work and dedication</p>
        </div>
        <div className='socks' > 
        <div className="we">
         <div className="people">
            <img src={memeber} alt="" />
            <h3>2,245,341</h3>
            <p>Members</p>
          </div>
          <div className="club" >
            <img src={club} alt="" />
            <h3>46,328</h3>
            <p>Clubs</p>
          </div>
        </div>
        <div className='ew'>
          <div className="event">
            <img src={event} alt="" />
            <h3>828,867</h3>
            <p>Event Bookings</p>
          </div>
          <div className="wallet">
            <img src={wallet} alt="" />
            <h3>1,926,436</h3>
            <p>Payments</p>
          </div>
        </div>
      </div> 
        </div>
      </div>
    <div className="panform">
      <div className="pana">
        <img src={pana} alt="" />
      </div>
      <div className="form">
        <form action="">
          <label htmlFor="Name">Name:</label>
          <input type="text" id='sepre'/><br />
          <label htmlFor="Age">Age:</label>
          <input type="number" id='sepre'/><br />
          <label htmlFor="Email">Email:</label>
          <input type="email" id='sepre'/><br />
          <label htmlFor="Tel">Tel:</label>
          <input type="number" maxLength={11} id='sepre'/><br />
          <input type="submit" id='submit'/>
        </form>
      </div>
    </div>
    <div className="earpod">
      <div className="podimg">
        <img src={earpod} alt="" />
      </div>
      <div className="earcont">
        <p>Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.</p>
        <h2>Tim Smith</h2>
        <p>British Dragon Boat Racing Association</p>
        <div className="podli">
          <div className="pic1">
            <img src={firstlogo} alt="" />
          </div>
          <div className="pic2">
            <img src={secondlogo} alt="" />
          </div>
          <div className="pic3">
            <img src={seventhlogo} alt="" />
          </div>
          <div className="pic4">
            <img src={fourthlogo} alt="" />
          </div>
          <div className="pic5">
            <img src={fifthlogo} alt="" />
          </div>
          <div className="pic6">
            <img src={sixthlogo} alt="" />
          </div>
        </div>
        <h2>Meet all customers</h2>
      </div>
    </div>
    <div className="lastdiv">
      <div className="lastconst">
        <h1>Caring is the new marketing</h1>
        <p>The Nexcent blog is the best place to read about the latest membership insights,<br /> trends and more. See who's joining the community, read about how our <br /> community are increasing their membership income and lot's more.</p>
      </div>
    </div>
    <div className="lstimg">
      <div className="firmg">
        <img src={firstmg} alt="" />
      </div>
      <div className="secondmg">
        <img src={secondmg} alt="" />
      </div>
      <div className="thirdmg">
        <img src={thirdmg} alt="" />
      </div>
    </div>
    <div className="perr">
      <h1>Pellentesque suscipit fringilla libero eu.</h1>
      <br /><br /><br />
      <button>Get a Demo</button>
    </div>
  </>
   ) 
}

export default Content;