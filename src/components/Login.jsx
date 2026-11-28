import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        await register(email, password);
      } else {
        await login(email, password);
      }
      navigate('/productos');
    } catch (err) {
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
        setError('Correo o contraseña incorrectos.');
      } else if (err.code === 'auth/email-already-in-use') {
        setError('Ese correo ya está registrado.');
      } else if (err.code === 'auth/weak-password') {
        setError('La contraseña debe tener al menos 6 caracteres.');
      } else {
        setError('Error al iniciar sesión. Verificá tus datos.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>{isRegister ? 'CREAR CUENTA' : 'INICIAR SESIÓN'}</h2>
      <p style={styles.subtitle}>
        {isRegister ? 'Registrate en BeatStore' : 'Ingresá con tu cuenta o como Administrador'}
      </p>

      {error && <div style={styles.errorBox}>{error}</div>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.field}>
          <label style={styles.label}>Correo electrónico</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@gmail.com"
            required
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            style={styles.input}
          />
        </div>

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? 'PROCESANDO...' : isRegister ? 'REGISTRARME →' : 'INGRESAR →'}
        </button>
      </form>

      <p style={styles.toggleText}>
        {isRegister ? '¿Ya tenés cuenta? ' : '¿No tenés cuenta? '}
        <button
          type="button"
          onClick={() => {
            setIsRegister(!isRegister);
            setError('');
          }}
          style={styles.toggleBtn}
        >
          {isRegister ? 'Iniciá sesión acá' : 'Registrate acá'}
        </button>
      </p>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '430px',
    margin: '3.5rem auto',
    padding: '2.5rem',
    backgroundColor: '#12121c',
    borderRadius: '12px',
    border: '1px solid #232338',
    color: '#fff',
    boxShadow: '0 0 25px rgba(216, 0, 255, 0.15)'
  },
  title: {
    color: '#00ffcc',
    fontSize: '1.8rem',
    fontFamily: "'Syne', sans-serif",
    marginBottom: '0.4rem',
    textAlign: 'center'
  },
  subtitle: {
    color: '#888',
    fontSize: '0.9rem',
    fontFamily: "'Space Grotesk', sans-serif",
    marginBottom: '1.8rem',
    textAlign: 'center'
  },
  errorBox: {
    backgroundColor: 'rgba(255, 51, 102, 0.12)',
    border: '1px solid #ff3366',
    color: '#ff6b8b',
    padding: '0.75rem',
    borderRadius: '6px',
    textAlign: 'center',
    marginBottom: '1.2rem',
    fontSize: '0.9rem',
    fontFamily: "'Space Grotesk', sans-serif"
  },
  form: { display: 'flex', flexDirection: 'column', gap: '1.2rem' },
  field: { display: 'flex', flexDirection: 'column', gap: '0.4rem' },
  label: { fontSize: '0.85rem', color: '#e0aaff', fontFamily: "'Space Grotesk', sans-serif", fontWeight: '600' },
  input: {
    backgroundColor: '#0a0a0f',
    border: '1px solid #232338',
    borderRadius: '6px',
    padding: '0.75rem',
    color: '#fff',
    fontSize: '0.95rem',
    fontFamily: "'Space Grotesk', sans-serif"
  },
  button: {
    backgroundColor: '#d800ff',
    color: '#fff',
    border: 'none',
    padding: '0.9rem',
    borderRadius: '6px',
    fontWeight: '700',
    fontSize: '0.95rem',
    fontFamily: "'Space Grotesk', sans-serif",
    cursor: 'pointer',
    marginTop: '0.5rem',
    boxShadow: '0 0 15px rgba(216, 0, 255, 0.4)'
  },
  toggleText: {
    marginTop: '1.5rem',
    textAlign: 'center',
    fontSize: '0.85rem',
    color: '#aaa',
    fontFamily: "'Space Grotesk', sans-serif"
  },
  toggleBtn: {
    background: 'none',
    border: 'none',
    color: '#00ffcc',
    fontWeight: '700',
    cursor: 'pointer',
    textDecoration: 'underline',
    fontFamily: "'Space Grotesk', sans-serif"
  }
};

export default Login;