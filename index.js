const express = require('express');
const fs = require('fs');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'appointment.json');

app.use(cors());
app.use(express.json());

// Helper: Read Appointments
function readAppointments() {
  const data = fs.readFileSync(DATA_FILE);
  return JSON.parse(data);
}

// Helper: Write Appointments
function writeAppointments(appointments) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(appointments, null, 2));
}

// POST: Add an appointment
app.post('/appointments', (req, res) => {
  const newAppointment = req.body;
  const appointments = readAppointments();
  appointments.push(newAppointment);
  writeAppointments(appointments);
  res.status(201).json(newAppointment);
});

// GET: Fetch all appointments
app.get('/appointments', (req, res) => {
  const appointments = readAppointments();
  res.json(appointments);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
