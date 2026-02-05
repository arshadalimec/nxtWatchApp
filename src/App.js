import {Route, Switch, Redirect} from 'react-router-dom'
import {Component} from 'react'

import Login from './components/Login'
import HomeRoute from './components/HomeRoute'
import TrendingRoute from './components/TrendingRoute'
import GamingRoute from './components/GamingRoute'
import SavedRoute from './components/SavedRoute'
import VideoItemDetailsRoute from './components/VideoItemDetailsRoute'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'

import DarkModeContext from './context/DarkModeContext'

import './App.css'

class App extends Component {
  state = {darkMode: false, savedVideosList: []}

  changeTheme = () => {
    const {darkMode} = this.state
    this.setState({darkMode: !darkMode})
  }

  addVideo = video => {
    this.setState(prevState => ({
      savedVideosList: [...prevState.savedVideosList, video],
    }))
  }

  removeVideo = id => {
    this.setState(prevState => ({
      savedVideosList: prevState.savedVideosList.filter(
        eachVideo => eachVideo.id !== id,
      ),
    }))
  }

  render() {
    const {darkMode, savedVideosList} = this.state

    return (
      <DarkModeContext.Provider
        value={{
          darkMode,
          changeTheme: this.changeTheme,
          savedVideosList,
          addVideo: this.addVideo,
          removeVideo: this.removeVideo,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={HomeRoute} />
          <ProtectedRoute exact path="/trending" component={TrendingRoute} />
          <ProtectedRoute exact path="/gaming" component={GamingRoute} />
          <ProtectedRoute exact path="/saved-videos" component={SavedRoute} />
          <ProtectedRoute
            exact
            path="/videos/:id"
            component={VideoItemDetailsRoute}
          />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="not-found" />
        </Switch>
      </DarkModeContext.Provider>
    )
  }
}

export default App
