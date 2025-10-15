import { useEffect, useState } from 'react';
import { UserController } from './controllers/UserController';
import { UserView } from './views/UserView';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const controller = new UserController();

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await controller.getUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  },[]);

  if (loading) return <p>Cargando usuarios...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className='contenido'>
      <h1>Modulo 6</h1>
      <p>Caso Práctico</p>
      <p>Solis Torres Mariana Nazaret</p>
      <h2>Lista de Usuarios</h2>
      <UserView users={users} />
    </div>
  );
}

export default App;
