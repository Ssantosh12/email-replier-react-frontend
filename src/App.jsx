import './App.css'
import ReplyForm from './components/ReplyForm'
import { Container, Typography } from '@mui/material'

function App() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Email Reply Generator
      </Typography>
      <ReplyForm />
    </Container>
  )
}

export default App
