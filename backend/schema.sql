CREATE DATABASE IF NOT EXISTS registro_lotes_semillas
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE registro_lotes_semillas;

CREATE TABLE IF NOT EXISTS lotes_semillas (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    cultivo VARCHAR(100) NOT NULL,
    area_m2 DECIMAL(10, 2) NOT NULL,
    descripcion TEXT NOT NULL,
    cantidad INT UNSIGNED NOT NULL,
    CONSTRAINT chk_cantidad_positiva CHECK (cantidad > 0)
);