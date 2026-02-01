import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import '../App.css'

const ListaKomponens = ({ elemek }) => (
  <div className="row g-4">
    {elemek.map((elem) => (
      <div className="col-md-6 col-lg-4" key={elem.id}>
        <div className="card h-100">
          <div className="card-body">
            <h5 className="card-title">Név: {elem.name}</h5>
            <p className="card-text">
              <strong>Ár:</strong> {elem.price} Ft
            </p>
            <div className="btn-group" role="group">
              <NavLink 
                to={`/termekek/${elem.id}`} 
                className="btn btn-sm btn-outline-info"
                title="Részletek"
              >
                <i className="bi bi-eye"></i>
              </NavLink>
              <NavLink 
                to={`/updtermek/${elem.id}`} 
                className="btn btn-sm btn-outline-primary"
                title="Szerkesztés"
              >
                <i className="bi bi-pencil"></i>
              </NavLink>
              <NavLink 
                to={`/deltermek/${elem.id}`} 
                className="btn btn-sm btn-outline-danger"
                title="Törlés"
              >
                <i className="bi bi-trash"></i>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

export const Termekek = () => {
  const [adatok, setAdatok] = useState([]);

  useEffect(() => {
    fetch('https://localhost:7242/api/Products')
      .then((res) => (res.ok ? res.json() : []))
      .then((tartalom) => setAdatok(tartalom));
  }, []);

  return (
    <div className="container-fluid py-5">
      <div className="row justify-content-center">
        <div className="col-12">
          <h2 className="text-center mb-5">Termékek listája</h2>
          <ListaKomponens elemek={adatok} />
        </div>
      </div>
    </div>
  );
};
