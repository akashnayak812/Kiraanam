-- Create a test user for login
-- Password: admin123 (bcrypt hashed)

USE kiraanam_db;

INSERT INTO User (id, username, email, password, role, createdAt, updatedAt)
VALUES (
    UUID(),
    'admin',
    'admin@kiraanam.com',
    '$2a$10$YourHashedPasswordHere',
    'ADMIN',
    NOW(),
    NOW()
);

-- Note: To create a proper bcrypt hash, run this in your terminal:
-- node -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('admin123', 10));"

-- Then update the password field above with the generated hash
