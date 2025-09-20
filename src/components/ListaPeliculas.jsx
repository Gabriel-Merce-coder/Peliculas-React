import { useState, useEffect } from "react";
import { Card, Row, Col, Form } from "react-bootstrap";

const ListaPeliculas = () => {
  const [buscar, setBuscar] = useState("");
  const [peliculas, setPeliculas] = useState([]);
  const [cargar, setCargar] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://ghibliapi.vercel.app/films")
      .then((res) => res.json())
      .then((data) => {
        setPeliculas(data);
        setCargar(false);
      })
      .catch(() => {
        setError("Error al cargar");
        setCargar(false);
      });
  }, []);

  if (cargar) return <p className="text-center mt-4">Cargando películas...</p>;
  if (error) return <p className="text-center text-danger">{error}</p>;

  const peliculasFiltradas = peliculas.filter((p) =>
    p.title.toLowerCase().includes(buscar.toLowerCase())
  );

  return (
    <div className="p-4">
      <Form.Control
        type="text"
        placeholder="Buscar película..."
        value={buscar}
        onChange={(e) => setBuscar(e.target.value)}
        className="mb-4"
      />

      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {peliculasFiltradas.map((p) => (
          <Col key={p.id}>
            <Card className="h-100">
              <Card.Img
                variant="top"
                src={p.image}
                alt={p.title}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>{p.title}</Card.Title>
                <Card.Text>{p.description.slice(0, 120)}...</Card.Text>
                <Card.Text>
                  <strong>Director:</strong> {p.director}
                </Card.Text>
                <Card.Text>
                  <strong>Productor:</strong> {p.producer}
                </Card.Text>
                <Card.Text>
                  <strong>Año:</strong> {p.release_date}
                </Card.Text>
                <Card.Text>
                  <strong>Duración:</strong> {p.running_time} min
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ListaPeliculas;
