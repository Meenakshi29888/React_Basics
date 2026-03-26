import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'

const Datatable = () => {
    var data =[
        {Name:"Meenu",Place:"TSR",Age:"19"},
        {Name:"Ammu",Place:"TVM",Age:"20"},
        {Name:"Scarlet",Place:"EKM",Age:"18"},
    ]
  return (
    <div>
      <TableContainer>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Place</TableCell>
                    <TableCell>Age</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {data.map((val)=>{
                    return(
                        <TableRow>
                            <TableCell>{val.Name}</TableCell>
                            <TableCell>{val.Place}</TableCell>
                            <TableCell>{val.Age}</TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default Datatable
