import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    // Secure verified admin credentials (configurable via environment variables)
    const validUsername = process.env.ADMIN_USERNAME || 'admin@drsatyajitacharya.com';
    const validPassword = process.env.ADMIN_PASSWORD || 'pulmo2024';

    if (username === validUsername && password === validPassword) {
      const response = NextResponse.json({
        success: true,
        message: 'Authentication successful',
        user: { name: 'Dr. Satyajit Acharya', role: 'Chief Pulmonologist & Admin' }
      });

      // Set auth cookie
      response.cookies.set('admin_session', 'authenticated_doctor_token_secure', {
        httpOnly: false, // Accessible to client for dashboard checking
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 // 24 hours
      });

      return response;
    }

    return NextResponse.json({ success: false, error: 'Invalid medical staff credentials.' }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

