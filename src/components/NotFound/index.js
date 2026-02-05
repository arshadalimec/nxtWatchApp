import Header from '../Header'
import SideBar from '../SideBar'

import DarkModeContext from '../../context/DarkModeContext'
import {
  HomeContainer,
  LoadFailContainer,
  MainContainer,
} from '../../styledComponents'

const NotFound = () => (
  <DarkModeContext.Consumer>
    {value => {
      const {darkMode} = value

      const renderNotFound = () => {
        const notFoundUrl = darkMode
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
        return (
          <MainContainer darkMode={darkMode}>
            <LoadFailContainer darkMode={darkMode}>
              <img
                alt="not found"
                src={notFoundUrl}
                className="error-view-image"
              />
              <h1 className="failure-heading">Page Not Found</h1>
              <p className="failure-para">
                We are sorry, the page you requested could not be found.
              </p>
            </LoadFailContainer>
          </MainContainer>
        )
      }
      return (
        <>
          <Header />
          <HomeContainer darkMode={darkMode}>
            <SideBar />
            {renderNotFound()}
          </HomeContainer>
        </>
      )
    }}
  </DarkModeContext.Consumer>
)

export default NotFound
