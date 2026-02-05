import {Component} from 'react'
import {MdPlaylistAdd} from 'react-icons/md'

import DarkModeContext from '../../context/DarkModeContext'
import TrendingSavedVideoCard from '../TrendingSavedVideoCard'
import {
  MainContainer,
  BannerContainer,
  BannerLogo,
  LoadFailContainer,
} from '../../styledComponents'
import './index.css'

class SavedMainWindow extends Component {
  state = {}

  render() {
    return (
      <DarkModeContext.Consumer>
        {value => {
          const {darkMode, savedVideosList} = value

          const renderNoSavedVideos = () => {
            const noSavedVideosUrl =
              'https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png'
            return (
              <LoadFailContainer darkMode={darkMode}>
                <img
                  alt="no saved videos"
                  src={noSavedVideosUrl}
                  className="error-view-image"
                />
                <h1 className="failure-heading">No saved videos found</h1>
                <p className="failure-para">
                  You can save your videos while watching them
                </p>
              </LoadFailContainer>
            )
          }

          return (
            <MainContainer darkMode={darkMode}>
              <BannerContainer darkMode={darkMode}>
                <BannerLogo darkMode={darkMode}>
                  <MdPlaylistAdd className="banner-logo" />
                </BannerLogo>
                <h1>Saved Videos</h1>
              </BannerContainer>
              {savedVideosList.length === 0 ? (
                renderNoSavedVideos()
              ) : (
                <ul className="trending-videos-ul-container">
                  {savedVideosList.map(eachVideo => (
                    <TrendingSavedVideoCard
                      key={eachVideo.id}
                      videoDetails={eachVideo}
                    />
                  ))}
                </ul>
              )}
            </MainContainer>
          )
        }}
      </DarkModeContext.Consumer>
    )
  }
}

export default SavedMainWindow
