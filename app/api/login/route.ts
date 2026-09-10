import { NextResponse } from 'next/server';

// Admin credentials (f production, khass ykoun f database w encrypted)
const ADMIN_EMAIL = 'admin@divphone.ma';
const ADMIN_PASSWORD = 'admin123';

export async function POST(request: Request) {
  try {
    // Vérifier que le body existe et n'est pas vide
    const contentType = request.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return NextResponse.json(
        { error: 'Content-Type doit être application/json' },
        { status: 400 }
      );
    }

    const body = await request.text();
    
    if (!body || body.trim() === '') {
      return NextResponse.json(
        { error: 'Le corps de la requête est vide' },
        { status: 400 }
      );
    }

    let data;
    try {
      data = JSON.parse(body);
    } catch {
      return NextResponse.json(
        { error: 'Format JSON invalide' },
        { status: 400 }
      );
    }

    const { email, password } = data;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email et mot de passe requis' },
        { status: 400 }
      );
    }

    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: 'Email ou mot de passe incorrect' },
        { status: 401 }
      );
    }

    const response = NextResponse.json(
      { success: true, message: 'Connexion réussie' },
      { status: 200 }
    );

    // Set cookie
    response.cookies.set('admin_session', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24, // 24h
    });

    return response;

  } catch (error: any) {
    console.error('Erreur login:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}