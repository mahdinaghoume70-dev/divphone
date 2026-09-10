import { Pool } from 'pg';

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'divphone',
  user: 'postgres',
  password: 'mahdi9025',
});

export const db = {
  query: (text: string, params?: any[]) => pool.query(text, params),
  
  // ========== PRODUITS ==========
  
  getProducts: async () => {
    const result = await pool.query('SELECT * FROM products ORDER BY id');
    return result.rows;
  },
  
  getFeaturedProducts: async () => {
    const result = await pool.query('SELECT * FROM products WHERE is_featured = true');
    return result.rows;
  },
  
  getDiscountedProducts: async () => {
    const result = await pool.query('SELECT * FROM products WHERE discount_percent > 0');
    return result.rows;
  },
  
  getProductById: async (id: number) => {
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
    return result.rows[0];
  },
  
  // ⬇️ AJOUTER PRODUIT
  addProduct: async (data: {
    name: string;
    brand: string;
    model: string;
    price: number;
    original_price: number | null;
    discount_percent: number;
    stock: number;
    description: string;
    image_url: string | null;
    is_featured: boolean;
  }) => {
    const result = await pool.query(
      `INSERT INTO products 
        (name, brand, model, price, original_price, discount_percent, stock, description, image_url, is_featured) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
       RETURNING *`,
      [
        data.name,
        data.brand,
        data.model,
        data.price,
        data.original_price,
        data.discount_percent,
        data.stock,
        data.description,
        data.image_url,
        data.is_featured,
      ]
    );
    return result.rows[0];
  },
  
  // ⬇️ MODIFIER PRODUIT
  updateProduct: async (id: number, data: any) => {
    const fields = [];
    const values = [];
    let paramCount = 1;

    if (data.name !== undefined) {
      fields.push(`name = $${paramCount}`);
      values.push(data.name);
      paramCount++;
    }
    if (data.brand !== undefined) {
      fields.push(`brand = $${paramCount}`);
      values.push(data.brand);
      paramCount++;
    }
    if (data.model !== undefined) {
      fields.push(`model = $${paramCount}`);
      values.push(data.model);
      paramCount++;
    }
    if (data.price !== undefined) {
      fields.push(`price = $${paramCount}`);
      values.push(data.price);
      paramCount++;
    }
    if (data.original_price !== undefined) {
      fields.push(`original_price = $${paramCount}`);
      values.push(data.original_price);
      paramCount++;
    }
    if (data.discount_percent !== undefined) {
      fields.push(`discount_percent = $${paramCount}`);
      values.push(data.discount_percent);
      paramCount++;
    }
    if (data.stock !== undefined) {
      fields.push(`stock = $${paramCount}`);
      values.push(data.stock);
      paramCount++;
    }
    if (data.description !== undefined) {
      fields.push(`description = $${paramCount}`);
      values.push(data.description);
      paramCount++;
    }
    if (data.image_url !== undefined) {
      fields.push(`image_url = $${paramCount}`);
      values.push(data.image_url);
      paramCount++;
    }
    if (data.is_featured !== undefined) {
      fields.push(`is_featured = $${paramCount}`);
      values.push(data.is_featured);
      paramCount++;
    }

    if (fields.length === 0) {
      throw new Error('Aucun champ à modifier');
    }

    values.push(id);
    const query = `UPDATE products SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    
    const result = await pool.query(query, values);
    return result.rows[0];
  },
  
  // ⬇️ SUPPRIMER PRODUIT
  deleteProduct: async (id: number) => {
  // Supprimer d'abord les références dans order_items
  await pool.query('DELETE FROM order_items WHERE product_id = $1', [id]);
  // Puis supprimer le produit
  await pool.query('DELETE FROM products WHERE id = $1', [id]);
},
  // ========== CONTACT ==========
  
  createContact: async (name: string, email: string, message: string) => {
    const result = await pool.query(
      'INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3) RETURNING *',
      [name, email, message]
    );
    return result.rows[0];
  },
  
  // ========== COMMANDES ==========
  
  createOrder: async (customerName: string, customerEmail: string, customerPhone: string, totalAmount: number) => {
    const result = await pool.query(
      'INSERT INTO orders (customer_name, customer_email, customer_phone, total_amount) VALUES ($1, $2, $3, $4) RETURNING *',
      [customerName, customerEmail, customerPhone, totalAmount]
    );
    return result.rows[0];
  },
  
  addOrderItem: async (orderId: number, productId: number, productName: string, quantity: number, price: number) => {
    const result = await pool.query(
      'INSERT INTO order_items (order_id, product_id, product_name, quantity, price) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [orderId, productId, productName, quantity, price]
    );
    return result.rows[0];
  },

  getOrders: async () => {
    const result = await pool.query(`
      SELECT o.*, 
        json_agg(json_build_object(
          'id', oi.id,
          'product_name', oi.product_name,
          'quantity', oi.quantity,
          'price', oi.price
        )) as items
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      GROUP BY o.id
      ORDER BY o.created_at DESC
    `);
    return result.rows;
  },
  
  // ========== PANIER ==========
  
  addToCart: async (sessionId: string, productId: number, quantity: number = 1) => {
    const result = await pool.query(
      'INSERT INTO cart (session_id, product_id, quantity) VALUES ($1, $2, $3) ON CONFLICT (id) DO UPDATE SET quantity = cart.quantity + $3 RETURNING *',
      [sessionId, productId, quantity]
    );
    return result.rows[0];
  },
  
  getCart: async (sessionId: string) => {
    const result = await pool.query(`
      SELECT c.*, p.name, p.price, p.image_url 
      FROM cart c
      JOIN products p ON c.product_id = p.id
      WHERE c.session_id = $1
    `, [sessionId]);
    return result.rows;
  },
  
  clearCart: async (sessionId: string) => {
    await pool.query('DELETE FROM cart WHERE session_id = $1', [sessionId]);
  }
};

export default db;