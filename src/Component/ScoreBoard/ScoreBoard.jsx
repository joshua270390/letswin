import React from 'react'
import ColorTabs from '../InnerScoreBoard/InnerScoreBoard'
import './ScoreBoard.css'

const ScoreBoard = ({liveData,cricketApiSocket,cricketSocket}) => {
  return (
    <div>
      <ColorTabs liveData={liveData} cricketSocket={cricketSocket} cricketApiSocket={cricketApiSocket}/>
    </div>
  )
}

export default ScoreBoard
