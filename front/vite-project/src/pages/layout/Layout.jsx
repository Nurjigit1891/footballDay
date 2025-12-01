import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../home/Home.jsx'
import CreateMatch from '../createMatch/CreateMatch.jsx'
import CreateGame from '../createGame/CreateGame.jsx'
import CreateEvent from '../createEvent/CreateEvent.jsx'

const Layout = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/createMatch' element={<CreateMatch />} />
        <Route path='/createMatch/createGame/:matchId' element={<CreateGame />} />
        <Route path='/createMatch/createGame/:matchId/createEvent/:gameId' element={<CreateEvent />} />
      </Routes>
    </div>
  )
}

export default Layout