import {Component} from 'react'

import Cookies from 'js-cookie'
import {SiYoutubegaming} from 'react-icons/si'
import Loader from 'react-loader-spinner'

import GamingVideoCard from '../GamingVideoCard'

import {
  MainContainer,
  BannerContainer,
  BannerLogo,
  LoadFailContainer,
  RetryBtn,
} from '../../styledComponents'
import './index.css'
import DarkModeContext from '../../context/DarkModeContext'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class GamingMainWindow extends Component {
  state = {
    gamingVideosList: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getVideosList()
  }

  getVideosList = async () => {
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/gaming`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = fetchedData.videos.map(video => ({
        id: video.id,
        title: video.title,
        viewCount: video.view_count,
        publishedAt: video.published_at,
        thumbnailUrl: video.thumbnail_url,
      }))
      this.setState({
        gamingVideosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  render() {
    const {gamingVideosList} = this.state

    return (
      <DarkModeContext.Consumer>
        {value => {
          const {darkMode} = value

          const renderLoadingView = () => (
            <LoadFailContainer data-testid="loader">
              <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
            </LoadFailContainer>
          )

          const renderFailureView = () => {
            console.log('failure')
            const failureUrl = darkMode
              ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
              : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
            return (
              <LoadFailContainer darkMode={darkMode}>
                <img
                  alt="error view"
                  src={failureUrl}
                  className="error-view-image"
                />
                <h1 className="failure-heading">Oops! Something Went Wrong</h1>
                <p className="failure-para">
                  We are having some trouble to complete your request.
                  <br /> Please try again.
                </p>
                <RetryBtn type="button" onClick={() => this.getVideosList()}>
                  Retry
                </RetryBtn>
              </LoadFailContainer>
            )
          }

          const renderSuccessView = () => (
            <ul className="home-videos-ul-container">
              {gamingVideosList.map(eachVideo => (
                <GamingVideoCard key={eachVideo.id} videoDetails={eachVideo} />
              ))}
            </ul>
          )

          const renderVideos = () => {
            const {apiStatus} = this.state

            switch (apiStatus) {
              case apiStatusConstants.success:
                return renderSuccessView()
              case apiStatusConstants.failure:
                return renderFailureView()
              case apiStatusConstants.inProgress:
                return renderLoadingView()
              default:
                return null
            }
          }

          return (
            <MainContainer darkMode={darkMode}>
              <BannerContainer darkMode={darkMode}>
                <BannerLogo darkMode={darkMode}>
                  <SiYoutubegaming className="banner-logo" />
                </BannerLogo>
                <h1>Gaming</h1>
              </BannerContainer>
              {renderVideos()}
            </MainContainer>
          )
        }}
      </DarkModeContext.Consumer>
    )
  }
}

export default GamingMainWindow
