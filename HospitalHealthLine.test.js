const {
  Person,
  Doctor,
  Patient,
  Appointment,
  QueueManager,
  HospitalSystem
} = require('./healthline')

test('should return correct person details', () => {
  const person = new Person(1, 'John Doe', '123-456')
  expect(person.getDetails()).toBe('John Doe (123-456)')
})

test('should set and get doctor availability correctly', () => {
  const doctor = new Doctor(1, 'Dr. Emily Stone', '555-999', 'Cardiology')
  doctor.setAvailability(false)
  expect(doctor.isAvailable()).toBe(false)
})

test('should update patient reason for visit', () => {
  const patient = new Patient(1, 'Jane Doe', '444-888', 29, 'Headache')
  patient.updateReasonForVisit('Fever')
  expect(patient.reasonForVisit).toBe('Fever')
})

test('should reschedule appointment successfully', () => {
  const doctor = new Doctor(1, 'Dr. Sam Green', '222-333', 'ENT')
  const patient = new Patient(1, 'Alice Blue', '777-888', 34, 'Cough')
  const appointment = new Appointment(1, doctor, patient, new Date('2025-10-04'))
  appointment.reschedule(new Date('2025-10-05'))
  expect(appointment.status).toBe('rescheduled')
})

test('should handle queue operations properly', () => {
  const queueManager = new QueueManager()
  const patientOne = new Patient(1, 'Michael', '111', 22, 'Fever')
  const patientTwo = new Patient(2, 'Sarah', '222', 25, 'Fracture')
  queueManager.addPatientToQueue(patientOne)
  queueManager.prioritizeEmergencyPatient(patientTwo)
  expect(queueManager.callNextPatient().fullName).toBe('Sarah')
})

test('should register doctor and patient, then schedule appointment', () => {
  const hospitalSystem = new HospitalSystem()
  const doctor = new Doctor(1, 'Dr. John Smith', '111-222', 'Orthopedics')
  const patient = new Patient(1, 'David Brown', '333-444', 40, 'Knee Pain')
  hospitalSystem.registerDoctor(doctor)
  hospitalSystem.registerPatient(patient)
  const appointment = hospitalSystem.scheduleAppointment(doctor, patient, new Date('2025-10-06'))
  expect(appointment).not.toBeNull()
  expect(hospitalSystem.viewAllAppointments().length).toBe(1)
})

test('should prevent conflicting appointments', () => {
  const hospitalSystem = new HospitalSystem()
  const doctor = new Doctor(1, 'Dr. Linda Grey', '111-222', 'Neurology')
  const patientOne = new Patient(1, 'Mark White', '333-444', 32, 'Checkup')
  const patientTwo = new Patient(2, 'Susan Black', '555-666', 28, 'Consultation')
  hospitalSystem.registerDoctor(doctor)
  hospitalSystem.registerPatient(patientOne)
  hospitalSystem.registerPatient(patientTwo)
  const dateTime = new Date('2025-10-06')
  hospitalSystem.scheduleAppointment(doctor, patientOne, dateTime)
  const conflict = hospitalSystem.scheduleAppointment(doctor, patientTwo, dateTime)
  expect(conflict).toBeNull()
})

test('should return accurate hospital insights', () => {
  const hospitalSystem = new HospitalSystem()
  hospitalSystem.registerDoctor(new Doctor(1, 'Dr. Emma Rose', '111-333', 'Dentistry'))
  hospitalSystem.registerPatient(new Patient(1, 'Anna Grey', '222-444', 26, 'Toothache'))
  hospitalSystem.queueManager.addPatientToQueue(
    new Patient(2, 'Chris Brown', '555-666', 31, 'Flu')
  )
  const insights = hospitalSystem.getHospitalInsights()
  expect(insights.totalDoctors).toBe(1)
  expect(insights.queueLength).toBe(1)
})
