
CREATE TABLE customer (
   	id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(45) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    address VARCHAR(100),
    phone VARCHAR(20)
);




CREATE TABLE supplier (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(45) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE
);



CREATE TABLE category (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(45) NOT NULL
);




CREATE TABLE product (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(45) NOT NULL,
    sku VARCHAR(45) UNIQUE NOT NULL,
    unit_price FLOAT NOT NULL,
    category_id INT,
    supplier_id INT,
    
    CONSTRAINT fk_product_category
    	FOREIGN KEY (category_id) REFERENCES category(id),
   		ON UPDATE CASCADE
    	ON DELETE RESTRICT,

    CONSTRAINT fk_product_supplier
    	FOREIGN KEY (supplier_id) REFERENCES supplier(id),
   		ON UPDATE CASCADE
    	ON DELETE RESTRICT
);




CREATE TABLE transaction_principal (
    id VARCHAR(45) PRIMARY KEY,
    date DATE NOT NULL,
    customer_id INT NOT NULL,

    CONSTRAINT fk_transaction_principal_customer
    	FOREIGN KEY (customer_id) REFERENCES customer(id),
   		ON UPDATE CASCADE
    	ON DELETE RESTRICT
);




CREATE TABLE transaction_detail (
    id INT AUTO_INCREMENT PRIMARY KEY,
    transaction_id VARCHAR(45),
    product_id INT,
    quantity INT NOT NULL,
    total_line_value FLOAT NOT NULL,
    
    CONSTRAINT fk_transaction_detail_category
    	FOREIGN KEY (transaction_id) REFERENCES transaction_principal(id),
   		ON UPDATE CASCADE
    	ON DELETE RESTRICT,

    CONSTRAINT fk_transaction_detail_product
    	FOREIGN KEY (product_id) REFERENCES product(id),
   		ON UPDATE CASCADE
    	ON DELETE RESTRICT
);