import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../App.css';

export const UpdTermekek = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [termek, setTermek] = useState({ name: '', price: 0 });
    const [loading, setLoading] = useState(true);

    // Termék betöltése
    useEffect(() => {
        fetch(`https://localhost:7242/api/Products/${id}`)
            .then(res => {
                if (!res.ok) throw new Error('Termék nem található');
                return res.json();
            })
            .then(data => {
                setTermek({ name: data.name || '', price: data.price || 0 });
                setLoading(false);
            })
            .catch(() => navigate('/'));
    }, [id, navigate]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        
        try {
            const response = await fetch(`https://localhost:7242/api/Products/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    // ASP.NET Core esetén gyakran kell:
                    'Content-Length': JSON.stringify(termek).length.toString()
                },
                body: JSON.stringify({
                    id: parseInt(id),  // ID explicit megadása
                    name: event.target.name.value.trim(),
                    price: parseFloat(event.target.price.value) || 0
                })
            });

            if (!response.ok) {
                console.error('Hiba:', response.status, response.statusText);
                alert('Frissítés sikertelen!');
                return;
            }

            navigate('/');
        } catch (error) {
            console.error('Hiba:', error);
            alert('Hálózati hiba!');
        }
    };

    if (loading) return <div className="p-5 text-center">Betöltés...</div>;

    return (
        <div className="p-5 content bg-whitesmoke text-center">
            <h2>Termék szerkesztése (ID: {id})</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group row pb-3 justify-content-center">
                    <label className="col-sm-3 col-form-label">Név:</label>
                    <div className="col-sm-6">
                        <input 
                            type="text" 
                            className="form-control" 
                            name="name" 
                            defaultValue={termek.name}
                            required 
                        />
                    </div>
                </div>
                <div className="form-group row pb-3 justify-content-center">
                    <label className="col-sm-3 col-form-label">Ár:</label>
                    <div className="col-sm-6">
                        <input 
                            type="number" 
                            className="form-control" 
                            name="price" 
                            defaultValue={termek.price}
                            step="0.01"
                            min="0"
                            required 
                        />
                    </div>
                </div>
                <div className="row">
                    <div className="col text-center">
                        <button type="submit" className="btn btn-primary me-3">Frissítés</button>
                        <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
                            Vissza
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};
