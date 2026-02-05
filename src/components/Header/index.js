import {withRouter, Link} from 'react-router-dom'
import {Component} from 'react'
import {FaMoon} from 'react-icons/fa'
import {IoSunnyOutline} from 'react-icons/io5'

import Popup from 'reactjs-popup'

import LogoutPopup from '../LogoutPopup'

import 'reactjs-popup/dist/index.css'

import DarkModeContext from '../../context/DarkModeContext'

import './index.css'
import {NavBar, LogoutBtn} from '../../styledComponents'

class Header extends Component {
  render() {
    return (
      <DarkModeContext.Consumer>
        {value => {
          const {darkMode, changeTheme} = value

          const onChangeTheme = () => {
            changeTheme()
          }
          const websiteLogoUrl = darkMode
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

          return (
            <NavBar darkMode={darkMode}>
              <Link to="/">
                <img
                  src={websiteLogoUrl}
                  alt="website logo"
                  className="website-logo-header"
                />
              </Link>
              <ul className="nav-ul-container">
                <li>
                  <button
                    type="button"
                    onClick={onChangeTheme}
                    data-testid="theme"
                    className="theme-btn"
                  >
                    {darkMode ? (
                      <IoSunnyOutline color="#ffffff" className="theme-img" />
                    ) : (
                      <FaMoon className="theme-img" />
                    )}
                  </button>
                </li>
                <li>
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                    alt="profile"
                    className="profile-img"
                  />
                </li>
                <li>
                  <>
                    <Popup
                      modal
                      trigger={
                        <LogoutBtn type="button" darkMode={darkMode}>
                          Logout
                        </LogoutBtn>
                      }
                      position="bottom center"
                    >
                      {close => <LogoutPopup close={close} />}
                    </Popup>
                  </>
                </li>
              </ul>
            </NavBar>
          )
        }}
      </DarkModeContext.Consumer>
    )
  }
}

export default withRouter(Header)
