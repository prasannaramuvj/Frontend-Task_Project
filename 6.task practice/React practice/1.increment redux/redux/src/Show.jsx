
import { useSelector, } from 'react-redux'

function Show(){

  const count = useSelector(state => state.counter.value)




  return(
    <>
     <p>{count}</p>
    </>
  )
}

export default Show