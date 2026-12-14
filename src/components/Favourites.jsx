import { Container } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import Job from './Job';

const Favourites = () => {
    const favourites = useSelector((state) => state.favourites.content);

    return (
        <Container>
            <h1 className="mb-4">Preferiti</h1>

            {/* elenco degli annunci salvati */}
            {favourites.length === 0 ? (
                <p className="text-muted">Non hai ancora salvato nessun annuncio</p>
            ) : (
                favourites.map((job) => <Job key={job._id} job={job} inFavourites />)
            )}
        </Container>
    );
};

export default Favourites;