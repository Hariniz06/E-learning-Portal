import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/courses');
                setCourses(data);
            } catch (error) {
                console.error('Error fetching courses:', error);
            }
        };

        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        setUser(userInfo);
        fetchCourses();
    }, []);

    const handleEnroll = async (courseId) => {
        if (!user) {
            alert('Please login to enroll!');
            navigate('/login');
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/courses/enroll', {
                userId: user._id,
                courseId,
            });
            alert('Enrolled successfully!');
            navigate('/dashboard');
        } catch (error) {
            alert(error.response?.data?.message || 'Enrollment failed');
        }
    };

    return (
        <div>
            <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Explore Courses</h1>
            <div className="grid">
                {courses.map((course) => (
                    <div key={course._id} className="card">
                        <div
                            style={{
                                height: '150px',
                                backgroundColor: course.color,
                                borderRadius: '5px',
                                marginBottom: '15px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                fontSize: '1.5rem',
                                fontWeight: 'bold',
                            }}
                        >
                            {course.title[0]}
                        </div>
                        <h3>{course.title}</h3>
                        <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '10px' }}>{course.description}</p>
                        <p style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Instructor: {course.instructor}</p>
                        <button
                            onClick={() => handleEnroll(course._id)}
                            className="btn"
                            style={{ marginTop: '15px', width: '100%' }}
                        >
                            Enroll Now
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Courses;
