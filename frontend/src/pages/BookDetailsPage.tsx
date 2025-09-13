import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Typography, Container, CircularProgress, Card, CardContent, Button } from '@mui/material';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';

interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  isbn: string;
  available: number;
}

const BookDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await api.get(`/books/${id}`);
        setBook(response.data.data);
      } catch (error) {
        console.error('Failed to fetch book', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleBorrow = async () => {
      try {
          await api.post('/borrowings/request', { bookId: id });
          alert('Borrow request sent!');
      } catch (error) {
          console.error('Failed to borrow book', error);
          alert('Failed to send borrow request.');
      }
  }

  if (loading) {
    return <CircularProgress />;
  }

  if (!book) {
    return <Typography>Book not found</Typography>;
  }

  return (
    <Container>
      <Card>
        <CardContent>
          <Typography variant="h4">{book.title}</Typography>
          <Typography variant="h6">by {book.author}</Typography>
          <Typography>Genre: {book.genre}</Typography>
          <Typography>ISBN: {book.isbn}</Typography>
          <Typography>Available copies: {book.available}</Typography>
          {user && user.role === 'member' && book.available > 0 && (
              <Button variant="contained" color="primary" onClick={handleBorrow} sx={{ mt: 2 }}>
                  Borrow
              </Button>
          )}
        </CardContent>
      </Card>
    </Container>
  );
};

export default BookDetailsPage;
