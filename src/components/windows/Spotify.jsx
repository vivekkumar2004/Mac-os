import React from 'react'
import MacWindows from './MacWindows'
import "./spotify.scss"

const Spotify = ({windowName, setWindow}) => {
  return (
    <MacWindows windowName = {windowName} setWindow = {setWindow} width='25vw' height='50vh'>
        <div className='spotify-window'>
           <iframe data-testid="embed-iframe" style={{borderRadius:"12px"}} src="https://open.spotify.com/embed/playlist/37i9dQZF1DX14CbVHtvHRB?utm_source=generator&theme=0" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
           </div>
    </MacWindows>
  )
}

export default Spotify