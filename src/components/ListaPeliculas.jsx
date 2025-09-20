import { useState, useEffect } from "react";
import { Card, Form } from "react-bootstrap";

const ListaPeliculas = () => {
  const [buscar, setBuscar] = useState("");
  const [peliculas, setPeliculas] = useState([]);

  useEffect(() => {
    fetch("https://ghibliapi.vercel.app/films")
      .then((res) => res.json())
      .then((data) => setPeliculas(data))
      .catch(() => alert("Error al cargar películas"));
  }, []);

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

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "16px",
        }}
      >
        {peliculasFiltradas.map((p) => (
          <Card key={p.id} className="h-100">
            <Card.Img
              variant="top"
              src={p.image}
              alt={p.title}
              style={{ height: "250px", objectFit: "cover" }}
            />
            <Card.Body>
              <Card.Title>{p.title}</Card.Title>
              <Card.Text>{p.description.slice(0, 100)}...</Card.Text>
              <Card.Text>Director: {p.director}</Card.Text>
              <Card.Text>Año: {p.release_date}</Card.Text>
            </Card.Body>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ListaPeliculas;
