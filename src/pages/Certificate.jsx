import { useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Certificate = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const course = state?.course;
    const user = JSON.parse(localStorage.getItem('userInfo'));

    if (!course || !user) {
        return (
            <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h2>Certificate data missing</h2>
                <button onClick={() => navigate('/dashboard')} className="btn">
                    Go to Dashboard
                </button>
            </div>
        );
    }

    const handlePrint = () => {
        window.print();
    };

    return (
        <div style={{ textAlign: 'center', padding: '50px 20px' }}>
            <div
                style={{
                    border: '10px double #6366f1',
                    padding: '40px',
                    maxWidth: '800px',
                    margin: '0 auto',
                    backgroundColor: '#fff',
                    color: '#333'
                }}
            >
                <h1 style={{ color: '#6366f1', fontSize: '3rem', marginBottom: '10px' }}>Certificate of Completion</h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>This is to certify that</p>
                <h2 style={{ fontSize: '2.5rem', borderBottom: '2px solid #333', display: 'inline-block', paddingBottom: '10px', marginBottom: '30px' }}>
                    {user.name}
                </h2>
                <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>has successfully completed the course</p>
                <h3 style={{ fontSize: '2rem', color: '#1f2937', marginBottom: '40px' }}>{course.title}</h3>
                <p style={{ fontSize: '1rem', color: '#6b7280' }}>
                    Instructor: {course.instructor}
                </p>
                <p style={{ fontSize: '0.9rem', color: '#9ca3af', marginTop: '40px' }}>
                    Date: {new Date().toLocaleDateString()}
                </p>
            </div>

            <div style={{ marginTop: '30px', display: 'flex', gap: '20px', justifyContent: 'center' }}>
                <button onClick={() => navigate('/dashboard')} className="btn-outline">
                    Back to Dashboard
                </button>
                <button onClick={handlePrint} className="btn">
                    Print Certificate
                </button>
            </div>
        </div>
    );
};

export default Certificate;
