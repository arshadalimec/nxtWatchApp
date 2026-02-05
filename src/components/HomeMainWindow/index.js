import {Component} from 'react'
import {IoMdClose} from 'react-icons/io'
import {IoSearchOutline} from 'react-icons/io5'
import Loader from 'react-loader-spinner'

import Cookies from 'js-cookie'

import HomeVideoCard from '../HomeVideoCard'

import {
  MainContainer,
  PremiumContainer,
  LoadFailContainer,
  RetryBtn,
  SearchInputEl,
  SearchContainer,
  SearchBtn,
} from '../../styledComponents'
import './index.css'

import DarkModeContext from '../../context/DarkModeContext'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class HomeMainWindow extends Component {
  state = {
    showPremium: true,
    homeVideosList: [],
    search: '',
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getVideosList()
  }

  onChangeShowPremium = () => {
    const {showPremium} = this.state
    this.setState({showPremium: !showPremium})
  }

  getVideosList = async () => {
    const {search} = this.state
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/all?search=${search}`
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
        homeVideosList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  onChangeSearch = event => {
    this.setState({search: event.target.value})
  }

  render() {
    const {showPremium, homeVideosList} = this.state

    return (
      <DarkModeContext.Consumer>
        {value => {
          const {darkMode} = value
          const {search} = this.state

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
                  alt="failure view"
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

          const renderNoSearchResultsView = () => {
            const noSearchResultsUrl =
              'https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png'
            return (
              <LoadFailContainer darkMode={darkMode}>
                <img
                  alt="no videos"
                  src={noSearchResultsUrl}
                  className="error-view-image"
                />
                <h1 className="failure-heading">No Search results found</h1>
                <p className="failure-para">
                  Try different key words or remove search filter
                </p>
                <RetryBtn type="button" onClick={() => this.getVideosList()}>
                  Retry
                </RetryBtn>
              </LoadFailContainer>
            )
          }

          const renderSuccessView = () =>
            homeVideosList.length === 0 ? (
              renderNoSearchResultsView()
            ) : (
              <ul className="home-videos-ul-container">
                {homeVideosList.map(eachVideo => (
                  <HomeVideoCard key={eachVideo.id} videoDetails={eachVideo} />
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
            <MainContainer darkMode={darkMode} data-testid="home">
              {showPremium && (
                <PremiumContainer
                  showPremium={showPremium}
                  data-testid="banner"
                >
                  <div className="premium-logo-container">
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                      className="nxt-watch-logo"
                      alt="nxt watch logo"
                    />
                    <p>
                      Buy Nxt Watch Premium prepaid plans <br />
                      with UPI
                    </p>
                    <button className="get-it-now-btn" type="button">
                      GET IT NOW
                    </button>
                  </div>
                  <button
                    type="button"
                    className="close-btn"
                    onClick={this.onChangeShowPremium}
                    data-testid="close"
                  >
                    <IoMdClose size="18px" />
                  </button>
                </PremiumContainer>
              )}

              <SearchContainer>
                <SearchInputEl
                  type="search"
                  placeholder="Search"
                  darkMode={darkMode}
                  value={search}
                  onChange={this.onChangeSearch}
                />
                <SearchBtn
                  type="button"
                  data-testid="searchButton"
                  darkMode={darkMode}
                  onClick={() => this.getVideosList()}
                >
                  <IoSearchOutline size="15px" />
                </SearchBtn>
              </SearchContainer>
              {renderVideos()}
            </MainContainer>
          )
        }}
      </DarkModeContext.Consumer>
    )
  }
}

export default HomeMainWindow
