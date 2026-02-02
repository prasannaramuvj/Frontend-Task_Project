import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import MyVerticallyCenteredModal from './UpdateTask'
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux'
import { setSelectedTask,removeTaskfromList } from '../slices/taskSlice';


const Tablelist = () => {

  const {taskList} = useSelector((state)=>state.task);

  const dispatch = useDispatch()


  const updateTask = (task)=>{
    console.log("update");
    setModalShow(true);
    dispatch(setSelectedTask(task))

  }

  const deleteTask = (task)=>{
    console.log("delete");
    dispatch(removeTaskfromList(task))
  }
  
    const [modalShow,setModalShow] = useState(false);
  return (

    <>
     <Table striped bordered hover>
      <thead>
        <tr className='text-center'>
          <th>#</th>
          <th>Title</th>
          <th>Description</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {taskList && taskList.map((task,index)=>{
          return(
           <tr className='text-center' key={index}>
          <td>{index+1}</td>
          <td>{task.title}</td>
          <td>{task.description}</td>
          <td>
            <Button variant="success" className='mx-3' onClick={()=>updateTask(task)}><i className="bi bi-pencil-square"></i></Button>
            <Button variant="danger" onClick={()=>deleteTask(task)}><i className="bi bi-x-lg"></i></Button>
          </td>
        </tr>
          )
        })}
        </tbody>
       
    </Table>
    <MyVerticallyCenteredModal
        show={modalShow}
        onHide={() => setModalShow(false)}
      />
    </>
  )
}

export default Tablelist