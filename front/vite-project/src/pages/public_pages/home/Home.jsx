import React from 'react'
import Navbar from '../../../components/matchScore/publicComponents/navbar/Navbar'
import './Home.scss';
import news1 from '../../../assets/news1.jpg'

const Home = () => {
  return (
    <div className='home'>
      <Navbar />
      <div className="homeContainer">
        <div className="mainNews">
          <div className="imgBlock">
            <img className='newsImg' src={news1} alt="" />
          </div>
          <div className="textBlock">
            <div className="newsTitle">
              <h1>
                Большой футбол становиться все интереснее
              </h1>
            </div>
            <div className="newsDescription">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam dicta iste amet magnam error dolorum molestias inventore dolore veritatis natus?
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
