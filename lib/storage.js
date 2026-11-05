import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const APPOINTMENTS_FILE = path.join(DATA_DIR, 'appointments.json');
const CMS_SETTINGS_FILE = path.join(DATA_DIR, 'cms_settings.json');

// Initial seed appointments for demonstration
const initialAppointments = [
  {
    id: "apt-101",
    patientName: "Debasis Mohapatra",
    mobile: "+91 98610 12345",
    email: "debasis.m@example.com",
    location: "sum-ultimate-medicare",
    locationName: "SUM Ultimate Medicare, Bhubaneswar",
    preferredDate: "2024-11-12",
    preferredTime: "11:30 AM",
    enquiry: "Suffering from persistent dry cough and exertional breathlessness for 6 weeks. Seeking second opinion on HRCT scan.",
    status: "Confirmed",
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    confirmedAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: "apt-102",
    patientName: "Sunita Priyadarshini",
    mobile: "+91 94370 54321",
    email: "sunita.p@example.com",
    location: "sum-ultimate-medicare",
    locationName: "SUM Ultimate Medicare, Bhubaneswar",
    preferredDate: "2024-11-14",
    preferredTime: "02:00 PM",
    enquiry: "Nighttime snoring and excessive daytime fatigue. Doctor recommended a Polysomnography (Sleep study).",
    status: "Pending",
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString()
  },
  {
    id: "apt-103",
    patientName: "Rajendra Kumar Nayak",
    mobile: "+91 91240 88990",
    email: "",
    location: "respitronics-clinic",
    locationName: "Respitronics Advanced Chest Clinic, Khandagiri",
    preferredDate: "2024-11-15",
    preferredTime: "06:30 PM",
    enquiry: "Asthma inhaler technique review and seasonal wheezing flare-up evaluation.",
    status: "Pending",
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
  }
];

function ensureDataDirectory() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(APPOINTMENTS_FILE)) {
      fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(initialAppointments, null, 2), 'utf-8');
    }
  } catch (err) {
    console.error('Error ensuring data directory:', err);
  }
}

export function getAppointments() {
  ensureDataDirectory();
  try {
    if (fs.existsSync(APPOINTMENTS_FILE)) {
      const data = fs.readFileSync(APPOINTMENTS_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error reading appointments:', err);
  }
  return initialAppointments;
}

export function saveAppointment(appointment) {
  ensureDataDirectory();
  try {
    const list = getAppointments();
    const newAppointment = {
      id: `apt-${Date.now()}`,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      ...appointment
    };
    list.unshift(newAppointment);
    fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(list, null, 2), 'utf-8');
    return newAppointment;
  } catch (err) {
    console.error('Error saving appointment:', err);
    throw err;
  }
}

export function updateAppointmentStatus(id, newStatus) {
  ensureDataDirectory();
  try {
    const list = getAppointments();
    const index = list.findIndex(a => a.id === id);
    if (index === -1) return null;
    list[index].status = newStatus;
    list[index].updatedAt = new Date().toISOString();
    if (newStatus === 'Confirmed') {
      list[index].confirmedAt = new Date().toISOString();
    }
    fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(list, null, 2), 'utf-8');
    return list[index];
  } catch (err) {
    console.error('Error updating appointment:', err);
    throw err;
  }
}

export function getCmsSettings() {
  ensureDataDirectory();
  try {
    if (fs.existsSync(CMS_SETTINGS_FILE)) {
      const data = fs.readFileSync(CMS_SETTINGS_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error reading CMS settings:', err);
  }
  return {
    allowOnlineBookings: true,
    teleconsultationNotice: "Teleconsultation is available on request for follow-up patients only.",
    emergencyNotice: "For acute severe breathlessness or life-threatening emergencies, please call the SUM Ultimate Medicare Ambulance Desk at +91 0674 266 1111 immediately."
  };
}

export function saveCmsSettings(settings) {
  ensureDataDirectory();
  try {
    fs.writeFileSync(CMS_SETTINGS_FILE, JSON.stringify(settings, null, 2), 'utf-8');
    return settings;
  } catch (err) {
    console.error('Error saving CMS settings:', err);
    throw err;
  }
}

