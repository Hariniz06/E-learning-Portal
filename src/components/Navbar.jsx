import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('userInfo'));

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    return (
        <nav style={styles.nav}>
            <div className="container" style={styles.container}>
                <Link to="/" style={styles.logo}>
                    Learn<span style={{ color: '#a855f7' }}>Hub</span>
                </Link>
                <ul style={styles.menu}>
                    {user ? (
                        <>
                            <li>
                                <Link to="/dashboard" style={styles.link}>Dashboard</Link>
                            </li>
                            <li>
                                <Link to="/courses" style={styles.link}>Courses</Link>
                            </li>
                            <li>
                                <button onClick={handleLogout} className="btn" style={{ marginLeft: '10px' }}>
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li>
                                <Link to="/login" style={styles.link}>Login</Link>
                            </li>
                            <li>
                                <Link to="/signup" className="btn" style={{ marginLeft: '10px' }}>
                                    Sign Up
                                </Link>
                            </li>
                        </>
                    )}
                </ul>
            </div>
        </nav>
    );
};

const styles = {
    nav: {
        background: '#ffffff',
        padding: '1rem 0',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '2rem',
    },
    container: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logo: {
        fontSize: '1.5rem',
        fontWeight: 'bold',
        color: '#6366f1',
        textDecoration: 'none',
    },
    menu: {
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
    },
    link: {
        textDecoration: 'none',
        color: '#1f2937',
        fontWeight: '500',
    },
};

export default Navbar;
