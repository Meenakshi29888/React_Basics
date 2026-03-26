import React from 'react'
import Typography from '@mui/material/Typography';
import { Button, TextField } from '@mui/material';
const Login = () => {
  return (
    <div>
      {/* <h1>Welcome to Login Page</h1>
      <br></br>
      <form action="">
        <input type="text" placeholder="Enter Email"/>
        <br></br>
        <input type="password" placeholder="Password"/>
        <br></br>
        <button>Sign In</button>
      </form> */}
      <br /><br /><br />
      <Typography variant="h3">
        Welcome to Login Page
      </Typography>
      <br />
      <TextField variant="filled" label="Username"/>
      <br />
      <TextField variant="filled" label="Email"/>
      <br />
      <TextField variant="filled" label="Password"/>
      <br /><br />
      <Button variant="contained">Sign In</Button>
    </div>
  )
}

export default Login
