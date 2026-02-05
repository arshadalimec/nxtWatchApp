import Header from '../Header'
import SideBar from '../SideBar'
import HomeMainWindow from '../HomeMainWindow'

import {HomeContainer} from '../../styledComponents'

const HomeRoute = () => (
  <>
    <Header />
    <HomeContainer>
      <SideBar />
      <HomeMainWindow />
    </HomeContainer>
  </>
)

export default HomeRoute
