
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';



export default function WeatherInfo({weather}) {
    if(!weather){
        return <h1 style={{color:"black"}}>No data</h1>
    }
  
const rows = [weather];
    return (
        <div>
            <h1>Weather Info</h1>
        <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell>City Name</TableCell>
                        <TableCell align="right">description</TableCell>
                        <TableCell align="right">temp&nbsp;(g)</TableCell>
                        <TableCell align="right">humidity&nbsp;(g)</TableCell>
                        <TableCell align="right">feels_like&nbsp;(g)</TableCell>
                        <TableCell align="right">windSpeed&nbsp;(g)</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map((row) => (
                        <TableRow
                            key={row.cityName}
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell component="th" scope="row">
                                {row.cityName}
                            </TableCell>
                            <TableCell align="right">{row.description}</TableCell>
                            <TableCell align="right">{row.temp}&deg;C</TableCell>
                            <TableCell align="right">{row.humidity}%</TableCell>
                            <TableCell align="right">{row.feels_like}&deg;C</TableCell>
                            <TableCell align="right">{row.windSpeed}m/s</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
        </div>
    );
}
