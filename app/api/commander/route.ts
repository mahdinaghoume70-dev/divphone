import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// ✅ GET pour l'admin (liste des commandes)
export async function GET() {
  try {
    const result = await db.query(`
      SELECT 
        o.id,
        o.customer_name,
        o.customer_email,
        o.customer_phone,
        o.total_amount,
        o.status,
        o.created_at,
        json_agg(
          json_build_object(
            'product_name', oi.product_name,
            'quantity', oi.quantity,
            'price', oi.price
          )
        ) as items
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      GROUP BY o.id
      ORDER BY o.created_at DESC
    `);

    return NextResponse.json({ orders: result.rows });
  } catch (error) {
    console.error('Erreur GET:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

// ✅ POST pour créer une commande
export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const customer_name = formData.get('customerName') as string;
    const customer_email = formData.get('customerEmail') as string;
    const customer_phone = formData.get('customerPhone') as string;
    const product_id = parseInt(formData.get('productId') as string);
    const product_name = formData.get('productName') as string;
    const price = parseFloat(formData.get('price') as string);
    const quantity = parseInt(formData.get('quantity') as string);

    // Validation
    if (!customer_name || !customer_email || !product_id || !price || !quantity) {
      return NextResponse.json(
        { success: false, error: 'Données manquantes' },
        { status: 400 }
      );
    }

    const total_amount = price * quantity;

    // 1. Créer la commande
    const orderResult = await db.query(
      `INSERT INTO orders (customer_name, customer_email, customer_phone, total_amount, status, created_at)
       VALUES ($1, $2, $3, $4, 'pending', NOW())
       RETURNING id`,
      [customer_name, customer_email, customer_phone || null, total_amount]
    );

    const orderId = orderResult.rows[0].id;

    // 2. Créer l'item de commande
    await db.query(
      `INSERT INTO order_items (order_id, product_id, product_name, quantity, price)
       VALUES ($1, $2, $3, $4, $5)`,
      [orderId, product_id, product_name, quantity, price]
    );

    // ✅ REDIRECTION HTML (pas NextResponse.redirect)
    return new Response(null, {
      status: 302,
      headers: {
        'Location': `/commande/confirmation?id=${orderId}`,
      },
    });

  } catch (error: any) {
    console.error('Erreur POST:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}