import { NextResponse } from 'next/server';
import { getAppointments, saveAppointment } from '@/lib/storage';

export async function GET(request) {
  try {
    const list = getAppointments();
    return NextResponse.json({ success: true, data: list });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    const { patientName, mobile, email, location, locationName, preferredDate, preferredTime, enquiry } = body;

    // Strict Server-side validation
    if (!patientName || !patientName.trim()) {
      return NextResponse.json({ success: false, error: 'Patient name is required.' }, { status: 400 });
    }

    const cleanMobile = (mobile || '').replace(/\D/g, '');
    if (cleanMobile.length < 10) {
      return NextResponse.json({ success: false, error: 'A valid 10-digit mobile number is required.' }, { status: 400 });
    }

    if (!preferredDate) {
      return NextResponse.json({ success: false, error: 'Preferred date is required.' }, { status: 400 });
    }

    const newAppointment = saveAppointment({
      patientName: patientName.trim(),
      mobile: mobile.trim(),
      email: (email || '').trim(),
      location: location || 'sum-ultimate-medicare',
      locationName: locationName || 'SUM Ultimate Medicare, Bhubaneswar',
      preferredDate,
      preferredTime: preferredTime || '10:30 AM',
      enquiry: (enquiry || '').trim()
    });

    return NextResponse.json({
      success: true,
      message: 'Appointment enquiry recorded successfully.',
      data: newAppointment
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ success: false, error: error.message || 'Server error occurred.' }, { status: 500 });
  }
}

