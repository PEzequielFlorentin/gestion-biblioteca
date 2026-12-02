import { useNavigate } from 'react-router-dom';

const BookCard = ({ book }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/libro', { state: { bookId: book._id } });
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{book.title}</h3>
      <p style={styles.text}>✍️ {book.author?.name}</p>
      <p style={styles.text}>🏷️ {book.genre?.name}</p>
      <p style={styles.text}>📦 Stock: {book.stock}</p>
      <button onClick={handleClick} style={styles.link}>
        Ver detalle
      </button>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '1rem',
    backgroundColor: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  title: { margin: '0 0 0.5rem 0', fontSize: '1.1rem' },
  text: { margin: '0.2rem 0', fontSize: '0.9rem', color: '#555' },
  link: {
    display: 'inline-block',
    marginTop: '0.5rem',
    color: '#2980b9',
    background: 'none',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '1rem',
    textDecoration: 'underline',
  },
};

export default BookCard;