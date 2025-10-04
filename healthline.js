class Person {
  constructor(id, fullName, contactInformation) {
    this.id = id
    this.fullName = fullName
    this.contactInformation = contactInformation
  }

  getDetails() {
    return `${this.fullName} (${this.contactInformation})`
  }
}

class Doctor extends Person {
  constructor(id, fullName, contactInformation, department) {
    super(id, fullName, contactInformation)
    this.department = department
    this.available = true
  }

  setAvailability(isAvailable) {
    this.available = isAvailable
  }

  isAvailable() {
    return this.available
  }
}

class Patient extends Person {
  constructor(id, fullName, contactInformation, age, reasonForVisit) {
    super(id, fullName, contactInformation)
    this.age = age
    this.reasonForVisit = reasonForVisit
  }

  updateReasonForVisit(newReason) {
    this.reasonForVisit = newReason
  }
}

class Appointment {
  constructor(appointmentId, doctor, patient, appointmentDateTime) {
    this.appointmentId = appointmentId
    this.doctor = doctor
    this.patient = patient
    this.appointmentDateTime = appointmentDateTime
    this.status = 'scheduled'
  }

  schedule() {
    this.status = 'scheduled'
  }

  cancel() {
    this.status = 'cancelled'
  }

  reschedule(newDateTime) {
    this.appointmentDateTime = newDateTime
    this.status = 'rescheduled'
  }
}

class QueueManager {
  constructor() {
    this.waitingQueue = []
  }

  addPatientToQueue(patient) {
    this.waitingQueue.push(patient)
  }

  callNextPatient() {
    return this.waitingQueue.shift()
  }

  prioritizeEmergencyPatient(patient) {
    this.waitingQueue.unshift(patient)
  }

  markPatientStatus(patient, status) {
    patient.status = status
  }
}

class HospitalSystem {
  constructor() {
    this.doctors = []
    this.patients = []
    this.appointments = []
    this.queueManager = new QueueManager()
  }

  registerDoctor(doctor) {
    this.doctors.push(doctor)
  }

  registerPatient(patient) {
    this.patients.push(patient)
  }

  scheduleAppointment(doctor, patient, appointmentDateTime) {
    if (!doctor.isAvailable()) return null
    const conflictingAppointment = this.appointments.find(
      existingAppointment =>
        existingAppointment.doctor.id === doctor.id &&
        existingAppointment.appointmentDateTime.getTime() === appointmentDateTime.getTime()
    )
    if (conflictingAppointment) return null
    const newAppointment = new Appointment(
      this.appointments.length + 1,
      doctor,
      patient,
      appointmentDateTime
    )
    this.appointments.push(newAppointment)
    return newAppointment
  }

  viewAllDoctors() {
    return this.doctors
  }

  viewAllAppointments() {
    return this.appointments
  }

  getHospitalInsights() {
    return {
      totalDoctors: this.doctors.length,
      totalPatients: this.patients.length,
      totalAppointments: this.appointments.length,
      queueLength: this.queueManager.waitingQueue.length
    }
  }
}

module.exports = {
  Person,
  Doctor,
  Patient,
  Appointment,
  QueueManager,
  HospitalSystem
}
