import {Link, withRouter} from 'react-router-dom'
import {formatDistanceToNow} from 'date-fns'

import DarkModeContext from '../../context/DarkModeContext'
import {Title} from '../../styledComponents'
import './index.css'

const HomeVideoCard = props => (
  <DarkModeContext.Consumer>
    {value => {
      const {darkMode} = value
      const {videoDetails} = props
      const {
        id,
        title,
        viewCount,
        publishedAt,
        thumbnailUrl,
        channel,
      } = videoDetails
      const {name, profileImageUrl} = channel
      const timeDistance = formatDistanceToNow(new Date(publishedAt), {
        addSuffix: true,
      }).split(' ')
      const formatTimeDistance = timeDistance.slice(1).join(' ')
      return (
        <li className="video-card-container">
          <Link to={`/videos/${id}`}>
            <img
              src={thumbnailUrl}
              alt="video thumbnail"
              className="video-thumbnail"
            />

            <div className="video-details-container">
              <img
                src={profileImageUrl}
                alt="channel logo"
                className="channel-logo"
              />
              <div className="video-details">
                <Title darkMode={darkMode}>{title}</Title>
                <p>{name}</p>
                <ul className="views-published-container">
                  <li className="views-li">
                    <p>{`${viewCount} views `}</p>
                  </li>
                  <li className="published-li">
                    <p>{formatTimeDistance}</p>
                  </li>
                </ul>
              </div>
            </div>
          </Link>
        </li>
      )
    }}
  </DarkModeContext.Consumer>
)

export default withRouter(HomeVideoCard)
