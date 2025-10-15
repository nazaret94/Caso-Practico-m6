import '../styles/UserView.css';

export const UserView = ({ users }) => {
  return (
    <div className="usuario-lista">
      {users.length === 0 ? (
        <p>No hay usuarios disponibles.</p>
      ) : (
        users.map(user => (
          <div key={user.id} className="usuario-card">
            <h2>{user.name}</h2>
            <p><strong>Usuario:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Teléfono:</strong> {user.phone}</p>
            <p><strong>Compañía:</strong> {user.company.name}</p>
            <p><strong>Ciudad:</strong> {user.address.city}</p>
          </div>
        ))
      )}
    </div>
  );
};
