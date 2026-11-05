import { NextResponse } from 'next/server';
import { updateAppointmentStatus } from '@/lib/storage';

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    const validStatuses = ['Pending', 'Confirmed', 'Cancelled', 'Completed'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ success: false, error: 'Invalid appointment status.' }, { status: 400 });
    }

    const updated = updateAppointmentStatus(id, status);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Appointment not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

