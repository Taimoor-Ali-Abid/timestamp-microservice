require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));
app.use(express.static('public'));

// Main route - Serve frontend
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// API Endpoint
app.get('/api/:date?', (req, res) => {
  const dateParam = req.params.date;

  let date;

  // If no date provided → return current time
  if (!dateParam) {
    date = new Date();
  } 
  // If it's a Unix timestamp (number)
  else if (!isNaN(dateParam)) {
    date = new Date(parseInt(dateParam));
  } 
  // If it's a date string
  else {
    date = new Date(dateParam);
  }

  // Check if date is valid
  if (isNaN(date.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Timestamp Microservice running on port ${PORT}`);
});