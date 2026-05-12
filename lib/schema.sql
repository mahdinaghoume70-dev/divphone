CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(100) NOT NULL,
    model VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    discount_percent INTEGER DEFAULT 0,
    original_price DECIMAL(10,2),
    image_url VARCHAR(500),
    description TEXT,
    stock INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contacts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, brand, model, price, discount_percent, original_price, image_url, description, stock, is_featured) VALUES
('iPhone 14 Pro Max', 'Apple', '14 Pro Max', 899.99, 0, 1099.99, '/images/iphone14promax.jpg', 'Le plus grand iPhone avec Dynamic Island', 15, true),
('iPhone 12', 'Apple', '12', 599.99, 0, 799.99, '/images/iphone12.jpg', 'Design classique avec puce A14', 20, true),
('Samsung Ultra 25', 'Samsung', 'S25 Ultra', 1199.99, 0, 1299.99, '/images/samsung25.jpg', 'Le nouveau flagship Samsung', 10, true),
('Samsung Ultra 24', 'Samsung', 'S24 Ultra', 999.99, 0, 1199.99, '/images/samsung24.jpg', 'Excellence photographique', 12, true),
('iPhone 16', 'Apple', '16', 799.99, 20, 999.99, '/images/iphone16.jpg', 'Nouveau design avec bouton Action', 25, true),
('iPhone 15 Pro', 'Apple', '15 Pro', 899.99, 25, 1199.99, '/images/iphone15pro.jpg', 'Titanium design, puce A17 Pro', 18, true);