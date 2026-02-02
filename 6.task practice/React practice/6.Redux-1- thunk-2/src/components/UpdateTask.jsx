import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
// import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useSelector, useDispatch } from 'react-redux';
import { updateTaskfromserver } from '../slices/taskSlice'

const MyVerticallyCenteredModal = (props) => {


  const dispatch = useDispatch();
  const {selectedTask} = useSelector((state)=>state.task);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [id,setId] = useState(0);

   const updateTask = (e)=>{
    if (e && e.preventDefault) e.preventDefault();
    console.log('update', { title, description });
     props.onHide();
    dispatch(updateTaskfromserver({id,title,description}))
    
    setTitle('');
    setDescription('');
    
   }


   useEffect(()=>{

    if(Object.keys(selectedTask).length !== 0)
    {
    setTitle(selectedTask.title);
    setDescription(selectedTask.description);
    setId(selectedTask.id)
    }
   },[selectedTask])


  return (
     <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          Modal heading
        </Modal.Title>
      </Modal.Header>
        <Modal.Body>
          <Form onSubmit={updateTask}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Task Title</Form.Label>
        <Form.Control type="text" placeholder="Enter Task Title" value={title}
         onChange={(e) => setTitle(e.target.value)}/>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Task Description</Form.Label>
        <Form.Control type="text" placeholder="Enter Task Description" value={description}
        onChange={(e) => setDescription(e.target.value)}/>
      </Form.Group>
   
    </Form>
      </Modal.Body>
      <Modal.Footer>
           <div className="text-end">
        <Button variant="primary" type="submit" onClick={()=>updateTask()}>
          Update Task
        </Button>
      </div>
      </Modal.Footer>
    </Modal>
  )
}

export default MyVerticallyCenteredModal