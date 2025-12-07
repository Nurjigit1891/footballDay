import React from 'react'
import { Routes, Route } from 'react-router-dom'
import CreatePlayer from '../admin/createPlayer/CreatePLayer.jsx'
import CreateMatch from '../admin/createMatch/CreateMatch.jsx'
import CreateGame from '../admin/createGame/CreateGame.jsx'
import CreateEvent from '../admin/createEvent/CreateEvent.jsx'
import TopScorers from '../public_pages/top_scorers/TopScorers.jsx'
import TopAssists from '../public_pages/top_assists/TopAssists.jsx'
import Home from '../public_pages/home/Home.jsx'
import News from '../public_pages/news/News.jsx'
import Clubs from '../public_pages/clubs/Clubs.jsx'
import Stats from '../public_pages/stats/Stats.jsx'

const Layout = () => {
  return (
    <div>
      <Routes>
        <Route path='/home' element={<Home />} />
        <Route path='/news' element={<News />} />
        <Route path='/clubs' element={<Clubs />} />
        <Route path='/stats' element={<Stats />} />
        <Route path='/createPlayer' element={<CreatePlayer />} />
        <Route path='/topScorers' element={<TopScorers />} />
        <Route path='/topAssists' element={<TopAssists />} />
        <Route path='/createMatch' element={<CreateMatch />} />
        <Route path='/createMatch/createGame/:matchId' element={<CreateGame />} />
        <Route path='/createMatch/createGame/:matchId/createEvent/:gameId' element={<CreateEvent />} />
      </Routes>
    </div>
  )
}

export default Layout