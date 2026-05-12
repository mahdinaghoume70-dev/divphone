import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    console.log('=== API: Données reçues ===');
    console.log(body);

    const {
      name,
      brand,
      model,
      price,
      original_price,
      discount_percent,
      stock,
      description,
      image_url,
      is_featured,
    } = body;

    // Validation
    if (!name || !brand || !model || price === undefined || stock === undefined) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants: name, brand, model, price, stock' },
        { status: 400 }
      );
    }

    // Vérifier db.addProduct existe
    if (!db.addProduct) {
      console.error('=== ERREUR: db.addProduct non défini ===');
      return NextResponse.json(
        { error: 'db.addProduct non défini dans lib/db.ts' },
        { status: 500 }
      );
    }

    // Ajouter produit
    const product = await db.addProduct({
      name,
      brand,
      model,
      price: parseFloat(price),
      original_price: original_price ? parseFloat(original_price) : null,
      discount_percent: parseInt(discount_percent || '0'),
      stock: parseInt(stock),
      description: description || '',
      image_url: image_url || null,
      is_featured: is_featured || false,
    });

    console.log('=== API: Produit ajouté ===');
    console.log(product);

    return NextResponse.json(
      { success: true, product },
      { status: 201 }
    );

  } catch (error: any) {
    console.error('=== API: Erreur ===');
    console.error(error);
    return NextResponse.json(
      { error: error.message || 'Erreur serveur' },
      { status: 500 }
    );
  }
}