const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Course = require('./models/Course');
const User = require('./models/User');

dotenv.config();

connectDB();

const courses = [
    {
        title: 'Full Stack Development',
        description: 'Master MERN stack from scratch.',
        instructor: 'John Doe',
        notes: '1. Introduction to MERN Stack and setting up the environment. \n2. Building the Backend with Node.js and Express. \n3. Designing the Database with MongoDB and Mongoose. \n4. Creating the Frontend with React and Vite. \n5. Combining Frontend and Backend into a full application.',
        color: '#6366f1',
    },
    {
        title: 'Data Science Fundamentals',
        description: 'Learn Python, Pandas, and Machine Learning.',
        instructor: 'Jane Smith',
        notes: '1. Introduction to Data Science and Python programming. \n2. Data Manipulation with Pandas and NumPy. \n3. Data Visualization with Matplotlib and Seaborn. \n4. Introduction to Machine Learning algorithms. \n5. Real-world Data Science projects and case studies.',
        color: '#a855f7',
    },
    {
        title: 'UI/UX Design Mastery',
        description: 'Design beautiful interfaces with Figma.',
        instructor: 'Mike Johnson',
        notes: '1. Principles of User Interface and User Experience Design. \n2. Wireframing and Prototyping with Figma. \n3. Color Theory and Typography in Design. \n4. Designing for Mobile and Web applications. \n5. Building a Design System and Handoff to Developers.',
        color: '#14b8a6',
    },
    {
        title: 'Digital Marketing 101',
        description: 'Grow your business with SEO and Ads.',
        instructor: 'Sarah Lee',
        notes: '1. Introduction to Digital Marketing and SEO. \n2. Content Marketing and Social Media Strategy. \n3. Paid Advertising with Google Ads and Facebook Ads. \n4. Email Marketing campaigns and automation. \n5. Analytics and measuring success.',
        color: '#f43f5e',
    },
    {
        title: 'Machine Learning A-Z',
        description: 'Hands-on Python & R In Data Science.',
        instructor: 'Kirill Eremenko',
        notes: '1. Data Preprocessing and handling missing data. \n2. Regression models: Linear, Multiple, and Polynomial. \n3. Classification algorithms: Logistic Regression, K-NN, SVM. \n4. Clustering and Association Rule Learning. \n5. Deep Learning and Neural Networks.',
        color: '#3b82f6',
    },
    {
        title: 'Cybersecurity Basics',
        description: 'Learn ethical hacking and security.',
        instructor: 'Nathan House',
        notes: '1. Overview of Cyber Threats and Attack Vectors. \n2. Network Security and Firewalls. \n3. Cryptography and Encryption standards. \n4. Ethical Hacking methodologies and tools. \n5. Securing Web Applications and Best Practices.',
        color: '#ef4444',
    },
];

const importData = async () => {
    try {
        await Course.deleteMany();

        await Course.insertMany(courses);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
