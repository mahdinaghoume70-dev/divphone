import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// PUT - Modifier produit
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const id = parseInt(params.id);

    console.log('=== API PUT: ID ===', id);
    console.log('=== API PUT: Body ===', body);

    const product = await db.updateProduct(id, body);

    return NextResponse.json(
      { success: true, product },
      { status: 200 }
    );

  } catch (error: any) {
    console.error('=== API PUT: Erreur ===', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// DELETE - Supprimer produit
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id);

    console.log('=== API DELETE: ID ===', id);

    await db.deleteProduct(id);

    return NextResponse.json(
      { success: true },
      { status: 200 }
    );

  } catch (error: any) {
    console.error('=== API DELETE: Erreur ===', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}