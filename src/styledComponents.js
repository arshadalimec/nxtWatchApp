import styled from 'styled-components'

export const LoginBgContainer = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${props => (props.darkMode ? '#212121' : '#ffffff')};
`

export const Form = styled.form`
  background-color: ${props => (props.darkMode ? '#000000' : '#ffffff')};
  width: 30%;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: flex-start;
  height: 65vh;
  padding: 30px;
  box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
`
export const Label = styled.label`
  color: ${props => (props.darkMode ? '#ffffff' : '#475569')};
  font-size: 14px;
  margin-bottom: 10px;
  font-weight: 600;
`
export const InputEl = styled.input`
  border-width: 1px;
  border-color: #b6c5ff;
  border-radius: 3px;
  width: 100%;
  height: 30px;
  background-color: transparent;
  margin-top: 5px;
  padding-left: 5px;
  color: ${props => (props.darkMode ? '#ffffff' : '#000000')};
`
export const CheckboxLabel = styled.label`
  color: ${props => (props.darkMode ? '#ffffff' : '#000000')};
  font-size: 14px;
  font-weight: 600;
`

export const NavBar = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 15vh;
  padding-left: 20px;
  padding-right: 20px;
  background-color: ${props => (props.darkMode ? '#212121' : '#ffffff')};
`

export const LogoutBtn = styled.button`
  background-color: transparent;
  color: ${props => (props.darkMode ? '#ffffff' : '#3b82f6')};
  border-width: 1px;
  border-color: ${props => (props.darkMode ? '#ffffff' : '#3b82f6')};
  height: 30px;
  width: 110px;
  cursor: pointer;
`
export const PopupContent = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${props => (props.darkMode ? '#1e293b' : ' #f9f9f9')};
  border-width: 0px;
  border-radius: 10px;
  color: ${props => (props.darkMode ? '#ffffff' : '#616e7c')};
  padding: 20px;
  justify-content: center;
  align-items: center;
  font-weight: 600;
`

export const HomeContainer = styled.div`
  height: 85vh;
  width: 100%;
  display: flex;
  font-family: 'Roboto';
`
export const SideContainer = styled.div`
  background-color: ${props => (props.darkMode ? '#212121' : '#ffffff')};
  width: 20%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  font-size: 15px;
  color: ${props => (props.darkMode ? '#ffffff' : '#000000')};
`
export const MainContainer = styled.div`
  width: 80%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  background-color: ${props => (props.darkMode ? '#181818' : '#f1f5f9')};
  overflow-y: auto;
  flex-grow: 1;
  padding: 15px;
`
export const LoadFailContainer = styled(MainContainer)`
  align-items: center;
  justify-content: center;
  padding: auto;
  text-align: center;
  background-color: transparent;
  margin-top: 20px;
  width: 100%;
  color: ${props => (props.darkMode ? '#ffffff' : '#212121')};
`

export const PremiumContainer = styled.div`
  width: 100%;
  display: ${props => (props.showPremium ? 'flex' : 'none')};
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  justify-content: space-between;
  align-items: center;
  height: 35vh;
  background-size: cover;
  padding: 15px;
`
export const SearchContainer = styled.div`
  width: 50%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: transparent;
  border-width: 1px;
  border-style: solid;
  margin-top: 15px;
  border-color: ${props => (props.darkMode ? '#ffffff' : '#7e858e')};
  border-style: solid;
`
export const SearchInputEl = styled.input`
  border-color: transparent;
  outline: none;
  width: 100%;
  height: 30px;
  background-color: transparent;
  padding-left: 10px;
  paddding: 5px;
  color: ${props => (props.darkMode ? '#ffffff' : '#000000')};
`

export const SearchBtn = styled.button`
  flex-grow: 1;
  margin: 0px;
  background-color: ${props => (props.darkMode ? '#606060' : '#e2e8f0')};
  width: 10%;
  height: 30px;
  border-width: 0px;
  border-left-width: 1px;
  cursor: pointer;
  border-left-color: ${props => (props.darkMode ? '#ffffff' : '#7e858e')};
  border-left-style: solid;
`
export const Title = styled.p`
  font-family: 'Roboto';
  color: ${props => (props.darkMode ? '#ffffff' : '#000000')};
`
export const TrendTitle = styled(Title)`
  font-size: 20px;
`

export const BannerContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  background-color: ${props => (props.darkMode ? '#231f20' : '#f1f5f9')};
  color: ${props => (props.darkMode ? '#ffffff' : '#000000')};
  padding: 15px;
`
export const BannerLogo = styled.div`
  padding: 15px;
  border-width: 0px;
  border-radius: 55px;
  background-color: ${props => (props.darkMode ? '#000000' : '#ffffff')};
  color: ${props => (props.darkMode ? '#ffffff' : '#000000')};
  margin-right: 25px;
`
export const SideTabLabel = styled.p`
  color: ${props => (props.darkMode ? '#ffffff' : '#000000')};
  font-weight: ${props => (props.isActive ? '500' : 'normal')};
`
export const TabItem = styled.li`
  background-color: ${props => {
    switch (true) {
      case props.darkMode && !props.isActive:
        return 'transparent'
      case props.darkMode && props.isActive:
        return '#383838'
      case !props.darkMode && props.isActive:
        return '#f1f5f9'
      case !props.darkMode && !props.isActive:
        return 'transparent'
      default:
        return null
    }
  }};
  display: flex;
  justify-content: flex-start;
  align-items: center;
  font-weight: normal;
  border-width: 0px;
  border-radius: 3px;
  cursor: pointer;
`
export const RetryBtn = styled.button`
  background-color: #4f46e5;
  color: #ffffff;
  padding: 10px;
  border-width: 0px;
  border-radius: 8px;
  width: 120px;
  cursor: pointer;
`
