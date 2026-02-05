import React from 'react'

const DarkModeContext = React.createContext({
  darkMode: false,
  changeTheme: () => {},
  savedVideosList: [],
  addVideo: () => {},
  removeVideo: () => {},
})

export default DarkModeContext
