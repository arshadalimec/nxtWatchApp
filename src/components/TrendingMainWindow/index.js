import {Component} from 'react'

import Cookies from 'js-cookie'
import {HiFire} from 'react-icons/hi'
import Loader from 'react-loader-spinner'

import TrendingSavedVideoCard from '../TrendingSavedVideoCard'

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

class TrendingMainWindow extends Component {
  state = {
    trendingVideosList: [],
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
    const apiUrl = `https://apis.ccbp.in/videos/trending`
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
        channel: {
          name: video.channel.name,
          profileImageUrl: video.channel.profile_image_url,
        },
      }))
      this.setState({
        trendingVideosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  render() {
    const {trendingVideosList} = this.state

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
            <ul className="trending-videos-ul-container">
              {trendingVideosList.map(eachVideo => (
                <TrendingSavedVideoCard
                  key={eachVideo.id}
                  videoDetails={eachVideo}
                />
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
                  <HiFire className="banner-logo" />
                </BannerLogo>
                <h1>Trending</h1>
              </BannerContainer>
              {renderVideos()}
            </MainContainer>
          )
        }}
      </DarkModeContext.Consumer>
    )
  }
}

export default TrendingMainWindow
