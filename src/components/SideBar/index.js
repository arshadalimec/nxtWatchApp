import {Link, withRouter} from 'react-router-dom'
import {AiFillHome} from 'react-icons/ai'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'
import {MdPlaylistAdd} from 'react-icons/md'

import {SideContainer, SideTabLabel, TabItem} from '../../styledComponents'
import DarkModeContext from '../../context/DarkModeContext'

import './index.css'

const sidebarItems = [
  {
    id: 'HOME',
    label: 'Home',
    icon: AiFillHome,
    path: '/',
  },
  {
    id: 'TRENDING',
    label: 'Trending',
    icon: HiFire,
    path: '/trending',
  },
  {
    id: 'GAMING',
    label: 'Gaming',
    icon: SiYoutubegaming,
    path: '/gaming',
  },
  {
    id: 'SAVED',
    label: 'Saved Videos',
    icon: MdPlaylistAdd,
    path: '/saved-videos',
  },
]

const pathTabMap = {
  '/': 'HOME',
  '/trending': 'TRENDING',
  '/gaming': 'GAMING',
  '/saved-videos': 'SAVED',
}

const SideBar = props => (
  <DarkModeContext.Consumer>
    {value => {
      const {darkMode} = value
      const {location} = props

      const currentTab = pathTabMap[location.pathname]

      const renderSideItems = () =>
        sidebarItems.map(item => {
          const Icon = item.icon
          const isActive = currentTab === item.id

          return (
            <Link to={item.path} key={item.id}>
              <TabItem darkMode={darkMode} isActive={isActive}>
                <Icon className={isActive ? 'active-icon' : 'inactive-icon'} />
                <SideTabLabel darkMode={darkMode} isActive={isActive}>
                  {item.label}
                </SideTabLabel>
              </TabItem>
            </Link>
          )
        })

      return (
        <SideContainer darkMode={darkMode}>
          <ul className="side-bar-ul-container">{renderSideItems()}</ul>

          <div className="media-container">
            <p className="contact-us">CONTACT US</p>
            <div className="media-imgs-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                alt="facebook logo"
                className="media-img"
              />
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                alt="twitter logo"
                className="media-img"
              />
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                alt="linked in logo"
                className="media-img"
              />
            </div>
            <p>Enjoy! Now to see your channels and recommendations!</p>
          </div>
        </SideContainer>
      )
    }}
  </DarkModeContext.Consumer>
)

export default withRouter(SideBar)
