import { Container } from '@mui/material';
import Box from '@mui/material/Box';

function App() {


  return (
    <>
      <Box sx={{
        display:'flex',
        p:2,
        flexDirection:'row',
        width:'100vh'
      }}>
        <Box className='left' sx={{display:'flex',flexDirection:'column',flex:1}}>
          <Box className='top' sx={{p:3,backgroundColor:'blue',color:'white',display:'flex',flexDirection:'column',alignItems:'start',borderRadius:'6px'}}>
            <p>Total Expenses</p>
            <p style={{fontSize:'30px'}}>238.25</p>
          </Box>
          <Box sx={{color:'black',display:'flex',flexDirection:'column',alignItems:'flex-start',width:'100%'}}>
            <h2 style={{color:'black'}}>All Expenses</h2>
            <Box className='list' sx={{display:'flex',flexDirection:'column',width:'100%'}}>
              <Box className='list-item' sx={{display:'flex',flexDirection:'row',justifyContent:'space-between',borderRadius:'1px',borderStyle:'solid'}}>
                <Box sx={{flex:1}}>
                  <p>Groceries</p>
                  <p>Apr 25,2024</p>
                </Box>
                <Box sx={{flex:1,display:'flex'}}>
                  <p>85.75</p>
                  <p>D</p>
                </Box>
              </Box>
              <Container className='list-item'>
                <Box>
                  <p>Groceries</p>
                  <p>Apr 25,2024</p>
                </Box>
                <Box>
                  <p>85.75</p>
                  <p>D</p>
                </Box>
              </Container>
              <Container className='list-item'>
                <Box>
                  <p>Groceries</p>
                  <p>Apr 25,2024</p>
                </Box>
                <Box>
                  <p>85.75</p>
                  <p>D</p>
                </Box>
              </Container>
            </Box>
          </Box>
        </Box>
        <Box className='right' sx={{flex:1}}>
          <h2>Right side</h2>
        </Box>
      </Box>
    </>
  )
}

export default App
