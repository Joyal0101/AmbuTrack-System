import express from 'express'

const app = express();

app.use(cors({
  origin: "http://localhost:5173",   // your frontend URL
  credentials: true
}));

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.get('/bird', (req, res) => {
  res.send('Bird is the word')
});

app.listen(3001, () => {
  console.log('Server is running on http://localhost:3001')      
})

export default app