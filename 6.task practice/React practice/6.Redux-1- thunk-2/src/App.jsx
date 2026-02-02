import Navbar from './components/Navbar'
import './App.css'
import Addtask from './components/Addtask'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Tablelist from './components/Tablelist';


function App() {

  return (
    <>
    <Container>
       <Navbar/>
       <Row className='justify-content-md-center my-5'>
        <Col lg="6">
            <Addtask/>
        </Col>
       </Row>
       <Tablelist/>
   

    </Container>
      
    </>
  )
}

export default App
