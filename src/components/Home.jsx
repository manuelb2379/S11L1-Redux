import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Container, Form, Spinner } from "react-bootstrap";
import Job from "./Job";
import { searchJobs } from "../redux/jobsSlice";
import { useGetJobsByCompanyQuery } from "../redux/jobsApi";

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const company = searchParams.get("company") || "";
  const hasQuery = search !== "" || company !== "";

  const [query, setQuery] = useState(search);

  const dispatch = useDispatch();

  /* ricerca libera: thunk, risultati nella slice jobs */
  const searchState = useSelector((state) => state.jobs);

  /* annunci di un'azienda: rtk query, parte solo se nell'indirizzo c'è company */
  const companyQuery = useGetJobsByCompanyQuery(company, {
    skip: company === "",
  });

  /* la ricerca col thunk riparte quando cambia l'indirizzo, quella vecchia viene annullata */
  useEffect(() => {
    if (search === "" || company !== "") return; // niente da cercare col thunk

    const promise = dispatch(searchJobs(search));
    return () => promise.abort(); // ricerca cambiata o pagina lasciata, annullo la fetch
  }, [search, company, dispatch]);

  /* in base all'indirizzo scelgo da dove prendere i dati */
  const jobs = company ? companyQuery.data || [] : searchState.items;
  const isLoading = company ? companyQuery.isFetching : searchState.isLoading;
  const failed = company ? companyQuery.isError : searchState.errore !== null;
  const error = failed
    ? "Impossibile caricare gli annunci, riprova più tardi"
    : "";

  /* con invio la ricerca finisce nell'indirizzo e parte la fetch */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== "") setSearchParams({ search: query.trim() });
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
        <p className="text-muted">
          Cerca un'azienda o una posizione lavorativa per trovare le posizioni
          in offerta
        </p>
      )}

      {hasQuery && company && <h2 className="h5 mb-3">Annunci di {company}</h2>}

      {hasQuery && isLoading && (
        <div className="text-center my-4">
          <Spinner animation="border" />
        </div>
      )}

      {hasQuery && error && <Alert variant="danger">{error}</Alert>}

      {hasQuery && !isLoading && !error && jobs.length === 0 && (
        <p>Nessun annuncio trovato</p>
      )}

      {hasQuery &&
        !isLoading &&
        jobs.map((job) => <Job key={job._id} job={job} />)}
    </Container>
  );
};

export default Home;
