// src/components/courses/CoursesList.jsx (Reusable Component)
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CircularProgress,
  Alert,
  Container,
} from '@mui/material';

const CoursesList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('http://localhost:3000/api/courses');
      
      if (response.data.courses && response.data.courses.length > 0) {
        setCourses(response.data.courses);
      } else {
        setCourses([]);
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <>
      {error ? (
        <Alert severity="error" sx={{ mb: 4, mx: 2 }}>
          ❌ {error}
          <br />
          <Typography variant="caption">Check if backend is running on port 5000</Typography>
        </Alert>
      ) : courses.length === 0 ? (
        <Box sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary" sx={{ fontStyle: 'italic' }}>
            No courses available. Create some using Postman!
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3} sx={{ px: 2 }}>
          {courses.map((course) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={course._id}>
              <Card 
                sx={{
                  height: '100%',
                  width: '273px',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={course.courseImage || 'https://via.placeholder.com/350x200/4A90E2/FFFFFF?text=No+Image'}
                  alt={course.courseName}
                />
                <CardContent sx={{ p: 3 }}>
                  <Typography gutterBottom variant="h5" component="h3" sx={{ mb: 2 }}>
                    {course.courseName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.5 }}>
                    {course.courseDescription}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Created: {new Date(course.createdAt).toLocaleDateString()}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </>
  );
};

export default CoursesList;
