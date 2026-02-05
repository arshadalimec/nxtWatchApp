import Header from '../Header'
import SideBar from '../SideBar'
import TrendingMainWindow from '../TrendingMainWindow'

import {HomeContainer} from '../../styledComponents'

const TrendingRoute = () => (
  <>
    <Header />
    <HomeContainer>
      <SideBar />
      <TrendingMainWindow />
    </HomeContainer>
  </>
)

export default TrendingRoute
