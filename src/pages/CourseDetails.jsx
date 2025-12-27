import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const CourseDetails = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const course = state?.course;
    const user = JSON.parse(localStorage.getItem('userInfo'));
    const [completed, setCompleted] = useState(false);

    if (!course) {
        return (
            <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h2>Course not found</h2>
                <button onClick={() => navigate('/dashboard')} className="btn">
                    Go to Dashboard
                </button>
            </div>
        );
    }

    const handleComplete = async () => {
        try {
            await axios.post('http://localhost:5000/api/courses/complete', {
                userId: user._id,
                courseId: course._id
            });
            setCompleted(true);
            alert('Course Completed! Certificate Generated.');
        } catch (error) {
            alert(error.response?.data?.message || 'Error marking complete');
        }
    };

    return (
        <div>
            <button onClick={() => navigate('/dashboard')} className="btn-outline" style={{ marginBottom: '20px' }}>
                &larr; Back to Dashboard
            </button>
            <div style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h1 style={{ color: course.color, marginBottom: '10px' }}>{course.title}</h1>
                <p style={{ color: '#6b7280', marginBottom: '20px' }}>Instructor: {course.instructor}</p>
                <hr style={{ border: '0', borderTop: '1px solid #eee', marginBottom: '20px' }} />
                <h3>Course Notes</h3>
                <div style={{ marginTop: '15px', lineHeight: '1.8', color: '#374151', whiteSpace: 'pre-wrap' }}>
                    {course.notes}
                </div>

                <div style={{ marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
                    {completed ? (
                        <button
                            className="btn"
                            style={{ backgroundColor: '#14b8a6' }}
                            onClick={() => navigate(`/certificate/${course._id}`, { state: { course } })}
                        >
                            View Certificate
                        </button>
                    ) : (
                        <button className="btn" onClick={handleComplete}>
                            Mark as Complete
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CourseDetails;
