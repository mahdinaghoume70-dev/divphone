import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const productId = parseInt(id);
    
    if (isNaN(productId)) {
      return NextResponse.json(
        { error: 'ID invalide' },
        { status: 400 }
      );
    }

    const body = await request.json();
    
    // Vérifier si le produit existe
    const existingProduct = await db.getProductById(productId);
    if (!existingProduct) {
      return NextResponse.json(
        { error: 'Produit non trouvé' },
        { status: 404 }
      );
    }

    // Mettre à jour le produit
    const updatedProduct = await db.updateProduct(productId, body);

    return NextResponse.json({ 
      success: true,
      product: updatedProduct,
      message: 'Produit modifié avec succès' 
    });

  } catch (error: any) {
    console.error('Erreur modification produit:', error);
    return NextResponse.json(
      { error: error.message || 'Erreur lors de la modification du produit' },
      { status: 500 }
    );
  }
}