import { useState } from 'react';
import { Container, Box, Typography, Button, CircularProgress, Alert } from '@mui/material';

const UploadPage = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
    setMessage('');
    setError('');
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a file first');
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      setUploading(true);
      const response = await fetch('http://localhost:4000/api/upload-csv', {
        method: 'POST',
        body: formData,
      });      

      const result = await response.json();

      if (response.ok) {
        setMessage(result.message);
        setError('');
      } else {
        setError(result.message || 'Something went wrong');
        setMessage('');
      }
    } catch (error) {
      setError('Something went wrong');
      setMessage('');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box mt={4} textAlign="center">
        <Typography variant="h4" gutterBottom>
          Upload CSV or XLSX File
        </Typography>
        <Typography variant="body2" color="textSecondary" gutterBottom>
          Supported formats: <b>.csv</b>, <b>.xlsx</b>
        </Typography>
        <input
          type="file"
          onChange={handleFileChange}
          accept=".csv,.xlsx"
          style={{ marginBottom: '16px' }}
        />
        <br />
        <Button
          variant="contained"
          color="primary"
          onClick={handleUpload}
          disabled={uploading || !selectedFile}
        >
          {uploading ? <CircularProgress size={24} /> : 'Upload'}
        </Button>

        {message && (
          <Alert severity="success" sx={{ mt: 2 }}>
            {message}
          </Alert>
        )}
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
      </Box>
    </Container>
  );
};

export default UploadPage;
