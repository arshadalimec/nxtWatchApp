import {Link} from 'react-router-dom'

import DarkModeContext from '../../context/DarkModeContext'
import {Title} from '../../styledComponents'
import './index.css'

const GamingVideoCard = props => (
  <DarkModeContext.Consumer>
    {value => {
      const {darkMode} = value
      const {videoDetails} = props
      const {id, title, viewCount, thumbnailUrl} = videoDetails

      return (
        <Link to={`/videos/${id}`} className="video-card-container">
          <img
            src={thumbnailUrl}
            alt="video thumbnail"
            className="video-thumbnail"
          />

          <div className="video-details-container">
            <img
              src={thumbnailUrl}
              alt="channel logo"
              className="channel-logo"
            />
            <div className="game-video-details">
              <Title darkMode={darkMode}>{title}</Title>
              <p className="views-li">{`${viewCount} Watching Worldwide`}</p>
            </div>
          </div>
        </Link>
      )
    }}
  </DarkModeContext.Consumer>
)

export default GamingVideoCard
