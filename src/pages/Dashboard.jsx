import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [completedCourses, setCompletedCourses] = useState([]);
    const [activeTab, setActiveTab] = useState('inProgress'); // 'inProgress' or 'completed'
    const navigate = useNavigate();

    useEffect(() => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        if (!userInfo) {
            navigate('/login');
        } else {
            setUser(userInfo);
            axios.get(`http://localhost:5000/api/courses/mycourses/${userInfo._id}`)
                .then(({ data }) => {
                    setEnrolledCourses(data.enrolled || []);
                    setCompletedCourses(data.completed || []);
                })
                .catch((err) => console.error(err));
        }
    }, [navigate]);

    if (!user) return null;

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 style={{ fontSize: '2.5rem', color: '#1f2937' }}>Welcome back, <span style={{ color: '#6366f1' }}>{user.name}</span>!</h1>
                <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>Track your progress and achievements.</p>
            </div>

            <div className="grid">
                <div className="card" onClick={() => setActiveTab('inProgress')} style={{ cursor: 'pointer', border: activeTab === 'inProgress' ? '2px solid #6366f1' : 'none' }}>
                    <h3 style={{ color: '#a855f7' }}>In Progress</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{enrolledCourses.length}</p>
                    <p style={{ color: '#6b7280' }}>Courses</p>
                </div>
                <div className="card" onClick={() => setActiveTab('completed')} style={{ cursor: 'pointer', border: activeTab === 'completed' ? '2px solid #14b8a6' : 'none' }}>
                    <h3 style={{ color: '#14b8a6' }}>Completed</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{completedCourses.length}</p>
                    <p style={{ color: '#6b7280' }}>Courses</p>
                </div>
                <div className="card" onClick={() => setActiveTab('certificates')} style={{ cursor: 'pointer', border: activeTab === 'certificates' ? '2px solid #6366f1' : 'none' }}>
                    <h3 style={{ color: '#6366f1' }}>Certificates</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{completedCourses.length}</p>
                    <p style={{ color: '#6b7280' }}>Earned</p>
                </div>
            </div>

            <div style={{ marginTop: '40px', marginBottom: '20px', borderBottom: '2px solid #eee' }}>
                <button
                    onClick={() => setActiveTab('inProgress')}
                    style={{
                        padding: '10px 20px',
                        marginRight: '10px',
                        border: 'none',
                        background: 'transparent',
                        borderBottom: activeTab === 'inProgress' ? '2px solid #6366f1' : 'none',
                        color: activeTab === 'inProgress' ? '#6366f1' : '#6b7280',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}>
                    In Progress
                </button>
                <button
                    onClick={() => setActiveTab('completed')}
                    style={{
                        padding: '10px 20px',
                        marginRight: '10px',
                        border: 'none',
                        background: 'transparent',
                        borderBottom: activeTab === 'completed' ? '2px solid #14b8a6' : 'none',
                        color: activeTab === 'completed' ? '#14b8a6' : '#6b7280',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}>
                    Completed
                </button>
                <button
                    onClick={() => setActiveTab('certificates')}
                    style={{
                        padding: '10px 20px',
                        border: 'none',
                        background: 'transparent',
                        borderBottom: activeTab === 'certificates' ? '2px solid #6366f1' : 'none',
                        color: activeTab === 'certificates' ? '#6366f1' : '#6b7280',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                    }}>
                    Certificates
                </button>
            </div>

            {activeTab === 'inProgress' ? (
                enrolledCourses.length === 0 ? (
                    <p>No active courses. <span style={{ color: '#6366f1', cursor: 'pointer' }} onClick={() => navigate('/courses')}>Browse Courses</span></p>
                ) : (
                    <div className="grid">
                        {enrolledCourses.map((course) => (
                            <div key={course._id} className="card">
                                <div style={{ height: '100px', backgroundColor: course.color, borderRadius: '5px', marginBottom: '15px' }}></div>
                                <h4>{course.title}</h4>
                                <button className="btn-outline" style={{ marginTop: '10px', width: '100%' }} onClick={() => navigate(`/course/${course._id}`, { state: { course } })}>
                                    Continue Learning
                                </button>
                            </div>
                        ))}
                    </div>
                )
            ) : activeTab === 'completed' ? (
                completedCourses.length === 0 ? (
                    <p>No completed courses yet. Keep learning!</p>
                ) : (
                    <div className="grid">
                        {completedCourses.map((course) => (
                            <div key={course._id} className="card">
                                <div style={{ height: '100px', backgroundColor: '#e5e7eb', borderRadius: '5px', marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280', fontWeight: 'bold' }}>DONE</div>
                                <h4>{course.title}</h4>
                                <p style={{ color: '#14b8a6', fontWeight: 'bold', marginTop: '10px' }}>Completed</p>
                            </div>
                        ))}
                    </div>
                )
            ) : (
                completedCourses.length === 0 ? (
                    <p>No certificates earned yet.</p>
                ) : (
                    <div className="grid">
                        {completedCourses.map((course) => (
                            <div key={course._id} className="card">
                                <div style={{ height: '100px', backgroundColor: '#6366f1', borderRadius: '5px', marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>CERTIFICATE</div>
                                <h4>{course.title}</h4>
                                <button className="btn" style={{ marginTop: '10px', width: '100%' }} onClick={() => navigate(`/certificate/${course._id}`, { state: { course } })}>
                                    View Certificate
                                </button>
                            </div>
                        ))}
                    </div>
                )
            )}
        </div>
    );
};

export default Dashboard;
