import { Container, Nav, Navbar } from "react-bootstrap";
import { Link, NavLink } from "react-router";
import { useSelector } from "react-redux";

const TopBar = () => {
  const favouritesCount = useSelector(
    (state) => state.favourites.content.length,
  );

  return (
    <Navbar bg="dark" data-bs-theme="dark" className="mb-4">
      <Container>
        <Navbar.Brand as={Link} to="/">
          Remote jobs
        </Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={NavLink} to="/" end>
            Cerca
          </Nav.Link>
          <Nav.Link as={NavLink} to="/preferiti">
            Preferiti ({favouritesCount})
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default TopBar