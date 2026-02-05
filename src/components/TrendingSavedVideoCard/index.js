import {Link, withRouter} from 'react-router-dom'
import {formatDistanceToNow} from 'date-fns'

import DarkModeContext from '../../context/DarkModeContext'
import {TrendTitle} from '../../styledComponents'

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
      const {name} = channel
      const timeDistance = formatDistanceToNow(new Date(publishedAt), {
        addSuffix: true,
      }).split(' ')
      const formatTimeDistance = timeDistance.slice(1).join(' ')
      return (
        <li>
          <Link to={`/videos/${id}`} className="trending-card-container">
            <img
              src={thumbnailUrl}
              alt="video thumbnail"
              className="trend-video-thumbnail"
            />

            <div className="trend-video-details-container">
              <TrendTitle darkMode={darkMode}>{title}</TrendTitle>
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
          </Link>
        </li>
      )
    }}
  </DarkModeContext.Consumer>
)

export default withRouter(HomeVideoCard)
