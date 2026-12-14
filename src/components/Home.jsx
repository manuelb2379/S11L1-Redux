import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Alert, Container, Form, Spinner } from 'react-bootstrap';
import Job from './Job';

const API_URL = 'https://strive-benchmark.herokuapp.com/api/jobs';

const Home = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const search = searchParams.get('search') || '';
    const company = searchParams.get('company') || '';
    const hasQuery = search !== '' || company !== '';

    const [query, setQuery] = useState(search);
    const [jobs, setJobs] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    /* nuova fetch ogni volta che cambiano ricerca o azienda nell'indirizzo */
    useEffect(() => {
        if (search === '' && company === '') return; // pagina iniziale, niente da cercare

        const getJobs = async () => {
            setIsLoading(true);
            setError('');
            try {
                const param = company
                    ? `company=${encodeURIComponent(company)}`
                    : `search=${encodeURIComponent(search)}&limit=20`;
                const response = await fetch(`${API_URL}?${param}`);
                if (!response.ok) throw new Error(`errore ${response.status}`);
                const result = await response.json();
                setJobs(result.data);
            } catch (err) {
                console.log(err);
                setError('Impossibile caricare gli annunci, riprova più tardi');
            } finally {
                setIsLoading(false);
            }
        };

        getJobs();
    }, [search, company]);

    /* con invio la ricerca finisce nell'indirizzo e parte la fetch */
    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim() !== '') setSearchParams({ search: query.trim() });
    };

    return (
        <Container>
            <h1 className="mb-3">Cerca un lavoro da remoto</h1>

            {/* barra di ricerca */}
            <Form onSubmit={handleSubmit} className="mb-4">
                <Form.Control
                    type="search"
                    placeholder="Azienda o posizione lavorativa"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </Form>

            {/* risultati */}
            {!hasQuery && (
                <p className="text-muted">Cerca un'azienda o una posizione lavorativa per trovare le posizioni in offerta</p>
            )}

            {hasQuery && company && <h2 className="h5 mb-3">Annunci di {company}</h2>}

            {hasQuery && isLoading && (
                <div className="text-center my-4">
                    <Spinner animation="border" />
                </div>
            )}

            {hasQuery && error && <Alert variant="danger">{error}</Alert>}

            {hasQuery && !isLoading && !error && jobs.length === 0 && <p>Nessun annuncio trovato</p>}

            {hasQuery && !isLoading && jobs.map((job) => <Job key={job._id} job={job} />)}
        </Container>
    );
};

export default Home;