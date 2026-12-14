import { Button, Col, Row } from "react-bootstrap";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { FaRegStar, FaStar, FaTrashAlt } from "react-icons/fa";
import {
  addToFavourites,
  removeFromFavourites,
} from "../redux/favouritesSlice";

/* azienda a sinistra e lavoro a destra */
const Job = ({ job, inFavourites }) => {
  const dispatch = useDispatch();
  const isFavourite = useSelector((state) =>
    state.favourites.content.some((fav) => fav._id === job._id),
  );


/* stella vuota aggiunge, stella piena toglie */
const handleStar = () => {
  if (isFavourite) {
    dispatch(removeFromFavourites(job._id));
  } else {
    dispatch(addToFavourites(job));
  }
};

return (
    <Row className="mx-0 mb-3 py-3 border rounded align-items-center">
            <Col xs={4} className="d-flex align-items-center gap-2">
                {inFavourites ? (
                    <Button variant="link" className="p-0 text-danger" aria-label="Rimuovi dai preferiti" onClick={() => dispatch(removeFromFavourites(job._id))}>
                        <FaTrashAlt />
                    </Button>
                ) : (
                    <Button variant="link" className="p-0 text-warning" aria-label="Aggiungi ai preferiti" onClick={handleStar}>
                        {isFavourite ? <FaStar /> : <FaRegStar />}
                    </Button>
                )}
                <Link to={`/?company=${encodeURIComponent(job.company_name)}`}>{job.company_name}</Link>
            </Col>
            <Col xs={8}>
                <a href={job.url} target="_blank" rel="noreferrer">{job.title}</a>
            </Col>
        </Row>
    );
};

export default Job;