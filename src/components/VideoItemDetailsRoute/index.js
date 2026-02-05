import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import {formatDistanceToNow} from 'date-fns'

import ReactPlayer from 'react-player'

import {BiLike, BiDislike} from 'react-icons/bi'
import {MdPlaylistAdd} from 'react-icons/md'

import Header from '../Header'
import SideBar from '../SideBar'
import {
  HomeContainer,
  MainContainer,
  Title,
  LoadFailContainer,
  RetryBtn,
} from '../../styledComponents'
import DarkModeContext from '../../context/DarkModeContext'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class VideoDetailsRoute extends Component {
  state = {
    videoDetails: {},
    isLiked: false,
    isDisliked: false,
    isVideoSaved: false,
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getVideoDetails()
  }

  getFormattedVideoDetail = data => ({
    id: data.id,
    title: data.title,

    videoUrl: data.video_url,
    thumbnailUrl: data.thumbnail_url,
    channel: {
      name: data.channel.name,
      profileImageUrl: data.channel.profile_image_url,
      subscriberCount: data.channel.subscriber_count,
    },
    viewCount: data.view_count,
    publishedAt: data.published_at,
    description: data.description,
  })

  getVideoDetails = async () => {
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })

    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {params} = match
    const {id} = params
    const apiUrl = `https://apis.ccbp.in/videos/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const videoDetailFetched = fetchedData.video_details

      const updatedVideoDetail = this.getFormattedVideoDetail(
        videoDetailFetched,
      )

      this.setState({
        videoDetails: updatedVideoDetail,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({
        apiStatus: apiStatusConstants.failure,
      })
    }
  }

  onClickLike = () => {
    this.setState(prevState => ({
      isLiked: !prevState.isLiked,
      isDisliked: false,
    }))
  }

  onClickDislike = () => {
    this.setState(prevState => ({
      isDisliked: !prevState.isDisliked,
      isLiked: false,
    }))
  }

  render() {
    return (
      <DarkModeContext.Consumer>
        {value => {
          const {darkMode, savedVideosList, addVideo, removeVideo} = value
          const {videoDetails, isLiked, isDisliked, isVideoSaved} = this.state
          const {
            title,
            videoUrl,
            channel,
            viewCount,
            publishedAt,
            description,
          } = videoDetails

          const onClickSave = () => {
            if (savedVideosList.some(v => v.id === videoDetails.id)) {
              // already saved, remove
              removeVideo(videoDetails.id)
              this.setState({isVideoSaved: false})
            } else {
              // not saved, add
              addVideo(videoDetails)
              this.setState({isVideoSaved: true})
            }
          }
          console.log(savedVideosList)

          const likeClass = isLiked ? 'active-logo' : 'inactive-logo'
          const disLikeClass = isDisliked ? 'active-logo' : 'inactive-logo'
          const saveVideoClass = isVideoSaved ? 'active-logo' : 'inactive-logo'

          const renderLoadingView = () => (
            <LoadFailContainer data-testid="loader">
              <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
            </LoadFailContainer>
          )

          const renderFailureView = () => {
            const failureUrl = darkMode
              ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
              : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
            return (
              <LoadFailContainer>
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
                <RetryBtn type="button" onClick={() => this.getVideoDetails()}>
                  Retry
                </RetryBtn>
              </LoadFailContainer>
            )
          }

          const renderSuccessView = () => {
            const timeDistance = formatDistanceToNow(new Date(publishedAt), {
              addSuffix: true,
            }).split(' ')
            const formatTimeDistance = timeDistance.slice(1).join(' ')
            const saveBtnTxt = isVideoSaved ? 'Saved' : 'Save'
            return (
              <MainContainer darkMode={darkMode}>
                <div className="video-container">
                  <ReactPlayer url={videoUrl} controls width="100%" />
                </div>
                <Title darkMode={darkMode}>{title}</Title>
                <div className="views-save-container">
                  <ul className="views-published-container">
                    <li className="views-li">
                      <p>{`${viewCount} views `}</p>
                    </li>
                    <li className="published-li">
                      <p>{formatTimeDistance}</p>
                    </li>
                  </ul>
                  <ul className="like-save-container">
                    <li>
                      <button
                        type="button"
                        className={likeClass}
                        onClick={this.onClickLike}
                      >
                        <BiLike /> Like
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        className={disLikeClass}
                        onClick={this.onClickDislike}
                      >
                        <BiDislike /> Dislike
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={onClickSave}
                        className={saveVideoClass}
                      >
                        <MdPlaylistAdd /> {saveBtnTxt}
                      </button>
                    </li>
                  </ul>
                </div>
                <hr />

                <div className="video-details-container">
                  <img
                    src={channel.profileImageUrl}
                    alt="channel logo"
                    className="channel-logo"
                  />
                  <div className="video-details">
                    <Title darkMode={darkMode}>{channel.name}</Title>
                    <p>{channel.subscriberCount} subscribers</p>
                    <Title darkMode={darkMode}>{description}</Title>
                  </div>
                </div>
              </MainContainer>
            )
          }

          const renderVideoItemDetails = () => {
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
            <>
              <Header />
              <HomeContainer darkMode={darkMode}>
                <SideBar />
                {renderVideoItemDetails()}
              </HomeContainer>
            </>
          )
        }}
      </DarkModeContext.Consumer>
    )
  }
}

export default VideoDetailsRoute
