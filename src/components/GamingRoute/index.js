import Header from '../Header'
import SideBar from '../SideBar'
import GamingMainWindow from '../GamingMainWindow'

import {HomeContainer} from '../../styledComponents'

const GamingRoute = () => (
  <>
    <Header />
    <HomeContainer>
      <SideBar />
      <GamingMainWindow />
    </HomeContainer>
  </>
)

export default GamingRoute
