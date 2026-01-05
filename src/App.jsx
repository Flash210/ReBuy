
import { useState } from 'react';
import './App.css';

const initialCars = [
  { id: 1, make: 'Toyota', model: 'Corolla', year: 2020 },
  { id: 2, make: 'Honda', model: 'Civic', year: 2019 },
  { id: 3, make: 'Ford', model: 'Focus', year: 2018 },
  { id: 4, make: 'Tesla', model: 'Model 3', year: 2022 },
  { id: 5, make: 'BMW', model: '320i', year: 2021 },
];


function App() {
  const [cars, setCars] = useState(initialCars);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState({ make: '', model: '', year: '' });
  const [newCar, setNewCar] = useState({ make: '', model: '', year: '' });

  const filteredCars = cars.filter(car => {
    const matchesSearch =
      car.make.toLowerCase().includes(search.toLowerCase()) ||
      car.model.toLowerCase().includes(search.toLowerCase()) ||
      car.year.toString().includes(search);
    const matchesMake = filter.make ? car.make === filter.make : true;
    const matchesModel = filter.model ? car.model === filter.model : true;
    const matchesYear = filter.year ? car.year.toString() === filter.year : true;
    return matchesSearch && matchesMake && matchesModel && matchesYear;
  });

  const uniqueMakes = [...new Set(cars.map(car => car.make))];
  const uniqueModels = [...new Set(cars.map(car => car.model))];
  const uniqueYears = [...new Set(cars.map(car => car.year.toString()))];

  const handleAddCar = e => {
    e.preventDefault();
    if (!newCar.make || !newCar.model || !newCar.year) return;
    setCars(prev => [
      ...prev,
      { id: Date.now(), make: newCar.make, model: newCar.model, year: parseInt(newCar.year) }
    ]);
    setNewCar({ make: '', model: '', year: '' });
  };

  const handleDeleteCar = id => {
    setCars(prev => prev.filter(car => car.id !== id));
  };

  const handleResetFilters = () => {
    setSearch('');
    setFilter({ make: '', model: '', year: '' });
  };

  return (
    <div className="layout">
      <header className="header">
        <div className="header-title">🚗 Car Management System</div>
      </header>
      <aside className="sidebar">
        <nav>
          <ul>
            <li><a href="#cars">Cars</a></li>
            <li><a href="#add">Add Car</a></li>
            <li><a href="#about">About</a></li>
          </ul>
        </nav>
      </aside>
      <main className="main-content">
        <h1 className="main-title">Manage Your Cars</h1>
        <div className="card modern-card">
          <form className="add-car-form" onSubmit={handleAddCar}>
            <input
              type="text"
              placeholder="Make"
              value={newCar.make}
              onChange={e => setNewCar(c => ({ ...c, make: e.target.value }))}
            />
            <input
              type="text"
              placeholder="Model"
              value={newCar.model}
              onChange={e => setNewCar(c => ({ ...c, model: e.target.value }))}
            />
            <input
              type="number"
              placeholder="Year"
              value={newCar.year}
              onChange={e => setNewCar(c => ({ ...c, year: e.target.value }))}
              min="1900"
              max={new Date().getFullYear()}
            />
            <button type="submit" className="add-btn">Add Car</button>
          </form>
        </div>
        <div className="card modern-card filters">
          <input
            type="text"
            placeholder="Search by make, model, or year"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select value={filter.make} onChange={e => setFilter(f => ({ ...f, make: e.target.value }))}>
            <option value="">All Makes</option>
            {uniqueMakes.map(make => (
              <option key={make} value={make}>{make}</option>
            ))}
          </select>
          <select value={filter.model} onChange={e => setFilter(f => ({ ...f, model: e.target.value }))}>
            <option value="">All Models</option>
            {uniqueModels.map(model => (
              <option key={model} value={model}>{model}</option>
            ))}
          </select>
          <select value={filter.year} onChange={e => setFilter(f => ({ ...f, year: e.target.value }))}>
            <option value="">All Years</option>
            {uniqueYears.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
          <button className="reset-btn" onClick={handleResetFilters} type="button">Reset</button>
        </div>
        <div className="card modern-card">
          <table className="car-table">
            <thead>
              <tr>
                <th>Make</th>
                <th>Model</th>
                <th>Year</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCars.length === 0 ? (
                <tr><td colSpan="4">No cars found.</td></tr>
              ) : (
                filteredCars.map(car => (
                  <tr key={car.id}>
                    <td>{car.make}</td>
                    <td>{car.model}</td>
                    <td>{car.year}</td>
                    <td>
                      <button className="delete-btn" onClick={() => handleDeleteCar(car.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
      <footer className="footer">
        <span>© {new Date().getFullYear()} Car Management. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default App;
