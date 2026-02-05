import {withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {PopupContent} from '../../styledComponents'
import DarkModeContext from '../../context/DarkModeContext'

import './index.css'

const LogoutPopup = props => {
  const {close} = props

  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <DarkModeContext.Consumer>
      {value => {
        const {darkMode} = value
        return (
          <PopupContent darkMode={darkMode}>
            <p>Are you sure, you want to logout?</p>
            <div className="buttons-container">
              <button type="button" className="cancel-button" onClick={close}>
                Cancel
              </button>
              <button
                type="button"
                onClick={onClickLogout}
                className="confirm-button"
              >
                Confirm
              </button>
            </div>
          </PopupContent>
        )
      }}
    </DarkModeContext.Consumer>
  )
}

export default withRouter(LogoutPopup)
