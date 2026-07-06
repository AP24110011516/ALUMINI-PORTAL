import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import { TextField, Container, Box, Typography, Button, IconButton, Grid } from '@mui/material';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import useAuthStore from '../store/AuthStore.js';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Logo from '../assets/logo.png';
import Campus from '../assets/campus.png';

function Signup() {
  const [passwordVisible, setPasswordVisible] = useState(false);

  const { setUser } = useAuthStore();

  const togglePasswordVisibility = () => {
    setPasswordVisible(prevVisible => !prevVisible);
  };

  const formik = useFormik({
    initialValues: {
      username: '',
      password: ''
    },
    onSubmit: async (values) => {
      try {
        const response = await fetch('http://localhost:4000/api/auth/signup', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({
            username: values.username,
            password: values.password,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data);
          console.log(data);
          toast.success('Signup Successful');
          window.location.href = '/members';
        } else {
          const error = await response.json();
          console.error(error.error);
          toast.error(error.error);
        }
      } catch (error) {
        console.error(error);
      }
    },
  });

  return (
    <>
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          backgroundColor: '#fff',
          color: 'white'
        }}
      >
        <Grid container sx={{ width: '100%' }}>
          <Grid
            item
            xs={12} sm={6}
            sx={{
              display: 'flex',
              border: { xs: 'none', sm: '8px solid #fff' }, // Adjust border based on screen size
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Box
              sx={{
                width: '100%',
                height: '100%',
                border: '2px solid',
                borderRadius: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden',
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '100%' }}>
                <img src={Campus} alt="Campus" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
            </Box>
          </Grid>

          <Grid
            item
            xs={12} sm={6}
            sx={{
              display: 'flex',
              border: { xs: 'none', sm: '8px solid #fff' }, // Adjust border based on screen size
              flexDirection: 'column',
              justifyContent: 'space-evenly',
              alignItems: 'center',
              padding: { xs: 2, sm: 4 }, // Adjust padding for smaller screens
            }}
          >
            <Box>
              <Link to="/" style={{ display: 'flex', justifyContent: 'center' }}>
                <img src={Logo} alt="Logo" style={{ maxWidth: '50%' }} />
              </Link>
            </Box>

            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <Typography variant="h4" component="h1" fontWeight="bold">
                Signup
              </Typography>

              <Container maxWidth="sm">
                <form onSubmit={formik.handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <TextField
                    label="Username"
                    id="username"
                    name="username"
                    placeholder="Enter your username"
                    required
                    fullWidth
                    variant="outlined"
                    onChange={formik.handleChange}
                    value={formik.values.username}
                    InputProps={{
                      style: {
                        color: '#29384d',
                        backgroundColor: '#f0f4fa',
                        borderRadius: '8px',
                      }
                    }}                  
                  />


                  <Box sx={{ position: 'relative', width: '100%' }}>
                    <TextField
                      label="Password"
                      id="password"
                      name="password"
                      placeholder="Enter your password"
                      required
                      fullWidth
                      type={passwordVisible ? 'text' : 'password'}
                      variant="outlined"
                      onChange={formik.handleChange}
                      value={formik.values.password}
                      InputProps={{
                        style: {
                          color: '#29384d',
                          backgroundColor: '#f0f4fa',
                          borderRadius: '8px',
                        }
                      }}
                    />
                    <IconButton
                      onClick={togglePasswordVisibility}
                      sx={{
                        position: 'absolute',
                        right: '0',
                        top: '0',
                        height: '100%',
                        color: '#8a9ebf',
                      }}
                    >
                      {passwordVisible ? <FaEyeSlash /> : <FaEye />}
                    </IconButton>
                  </Box>

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    sx={{
                      backgroundColor: '#494623',
                      color: 'white',
                      fontWeight: 'bold',
                      borderRadius: '8px',
                      '&:hover': {
                        backgroundColor: '#494623',
                        boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.3)',
                      }
                    }}
                  >
                    Signup
                  </Button>

                  <Typography variant="body1" sx={{color: 'black'}}>
                    Have an Account?{' '}
                    <Link to="/login" style={{ color: 'blue', textDecoration: 'underline' }}>
                      Login
                    </Link>
                  </Typography>
                </form>
              </Container>
            </Box>
          </Grid>
        </Grid>
      </Box>
      <ToastContainer />
    </>
  );
}

export default Signup;
