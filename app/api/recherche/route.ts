import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q');

    if (!q || q.trim() === '') {
      return NextResponse.json({ products: [] });
    }

    const searchTerm = `%${q}%`;

    // Rechercher dans les produits
    const productsResult = await db.query(
      `SELECT * FROM products 
       WHERE name ILIKE $1 
       OR brand ILIKE $1 
       OR model ILIKE $1 
       OR description ILIKE $1
       ORDER BY name`,
      [searchTerm]
    );

    return NextResponse.json({ 
      products: productsResult.rows,
      query: q 
    });

  } catch (error) {
    console.error('Erreur recherche:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}