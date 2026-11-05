import { NextResponse } from 'next/server';
import { getAppointments, getCmsSettings, saveCmsSettings } from '@/lib/storage';
import { doctorInfo, awardsData } from '@/lib/data';

export async function GET(request) {
  try {
    const appointments = getAppointments();
    const cmsSettings = getCmsSettings();

    const stats = {
      totalEnquiries: appointments.length,
      pending: appointments.filter(a => a.status === 'Pending').length,
      confirmed: appointments.filter(a => a.status === 'Confirmed').length,
      completed: appointments.filter(a => a.status === 'Completed').length,
      cancelled: appointments.filter(a => a.status === 'Cancelled').length,
    };

    return NextResponse.json({
      success: true,
      stats,
      appointments,
      cmsSettings,
      doctorInfo,
      awards: awardsData
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const saved = saveCmsSettings(body);
    return NextResponse.json({ success: true, data: saved });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

