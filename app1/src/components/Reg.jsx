import { Button, TextField, Typography } from '@mui/material'
import React from 'react'

const Reg = () => {
  return (
    <div>
      <form action="">
        <Typography variant="h3">
            Registration Form
        </Typography>
        <br />
        <TextField  variant="outlined" label="Name"/>
        <br /><br />
        <TextField  variant="outlined" label="Place"/>
        <br /><br />
        <TextField  variant="outlined" label="Age"/>
        <br /><br />
        <TextField  variant="outlined" label="Phone number"/>
        <br /> <br />
        <TextField  variant="outlined" label="Email address"/>
        <br /><br />
        <Button variant="outlined">Sign In</Button>
      </form>
    </div>
  )
}

export default Reg
