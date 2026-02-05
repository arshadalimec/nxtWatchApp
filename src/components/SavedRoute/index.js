import Header from '../Header'
import SideBar from '../SideBar'
import SavedMainWindow from '../SavedMainWindow'

import {HomeContainer} from '../../styledComponents'

const SavedRoute = () => (
  <>
    <Header />
    <HomeContainer>
      <SideBar />
      <SavedMainWindow />
    </HomeContainer>
  </>
)

export default SavedRoute
