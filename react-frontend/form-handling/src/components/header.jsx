
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function Header() {
 
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container >
          <Navbar.Brand >Home</Navbar.Brand>
          <Nav className=" d-flex justify-content-end">
            <Nav.Link className='text-primary me-3 ' as={Link} to="/login" >Login</Nav.Link>
            <Nav.Link className='text-primary me-3' as={Link} to="/register" >Register</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
  
}

export default Header
