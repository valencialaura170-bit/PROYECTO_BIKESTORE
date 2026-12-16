-- Carga el catálogo del diseño con sus imágenes. NO borra nada y se puede ejecutar varias veces.
USE bikestore;
SET NAMES utf8mb4;
SET SQL_SAFE_UPDATES = 0;

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Bicicleta de Ruta Aluminio Shimano Sora 2x9', 'Marco: Aluminio 6061. Grupo: Shimano Sora 2x9 (18 vel.). Frenos: Disco mecánico. Rin: 700c · Tallas S, M, L', 3890000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas de ruta' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Bicicleta de Ruta Aluminio Shimano Sora 2x9');
UPDATE productos SET imagen = '/uploads/catalogo/ruta-sora.jpg', descripcion = 'Marco: Aluminio 6061. Grupo: Shimano Sora 2x9 (18 vel.). Frenos: Disco mecánico. Rin: 700c · Tallas S, M, L', precio = 3890000 WHERE nombre = 'Bicicleta de Ruta Aluminio Shimano Sora 2x9';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Bicicleta de Ruta Endurance Shimano Tiagra 2x10', 'Marco: Aluminio · Horquilla carbono. Grupo: Shimano Tiagra 2x10 (20 vel.). Frenos: Disco hidráulico. Llantas: 700x32c · Tallas S a XL', 5290000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas de ruta' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Bicicleta de Ruta Endurance Shimano Tiagra 2x10');
UPDATE productos SET imagen = '/uploads/catalogo/ruta-tiagra.jpg', descripcion = 'Marco: Aluminio · Horquilla carbono. Grupo: Shimano Tiagra 2x10 (20 vel.). Frenos: Disco hidráulico. Llantas: 700x32c · Tallas S a XL', precio = 5290000 WHERE nombre = 'Bicicleta de Ruta Endurance Shimano Tiagra 2x10';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Bicicleta de Ruta Carbono Shimano 105 2x12', 'Marco: Fibra de carbono. Grupo: Shimano 105 2x12 (24 vel.). Frenos: Disco hidráulico. Peso aprox.: 8,6 kg · Tallas S a L', 9490000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas de ruta' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Bicicleta de Ruta Carbono Shimano 105 2x12');
UPDATE productos SET imagen = '/uploads/catalogo/ruta-105.jpg', descripcion = 'Marco: Fibra de carbono. Grupo: Shimano 105 2x12 (24 vel.). Frenos: Disco hidráulico. Peso aprox.: 8,6 kg · Tallas S a L', precio = 9490000 WHERE nombre = 'Bicicleta de Ruta Carbono Shimano 105 2x12';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Bicicleta de Ruta Aluminio Shimano Claris 2x8', 'Marco: Aluminio 6061 · Horquilla de acero. Grupo: Shimano Claris 2x8 (16 vel.). Frenos: Caliper doble pivote. Rin: 700c · Tallas S, M, L, XL', 2890000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas de ruta' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Bicicleta de Ruta Aluminio Shimano Claris 2x8');
UPDATE productos SET imagen = '/uploads/catalogo/ruta-claris.jpg', descripcion = 'Marco: Aluminio 6061 · Horquilla de acero. Grupo: Shimano Claris 2x8 (16 vel.). Frenos: Caliper doble pivote. Rin: 700c · Tallas S, M, L, XL', precio = 2890000 WHERE nombre = 'Bicicleta de Ruta Aluminio Shimano Claris 2x8';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Bicicleta de Ruta Gravel Shimano GRX 1x11', 'Marco: Aluminio · Horquilla de carbono. Grupo: Shimano GRX 1x11. Frenos: Disco hidráulico. Llantas: 700x40c · Tallas S a XL', 6790000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas de ruta' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Bicicleta de Ruta Gravel Shimano GRX 1x11');
UPDATE productos SET imagen = '/uploads/catalogo/ruta-grx.jpg', descripcion = 'Marco: Aluminio · Horquilla de carbono. Grupo: Shimano GRX 1x11. Frenos: Disco hidráulico. Llantas: 700x40c · Tallas S a XL', precio = 6790000 WHERE nombre = 'Bicicleta de Ruta Gravel Shimano GRX 1x11';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Bicicleta de Ruta Aero Carbono Shimano Ultegra 2x12', 'Marco: Fibra de carbono aerodinámica. Grupo: Shimano Ultegra 2x12 (24 vel.). Frenos: Disco hidráulico. Peso aprox.: 7,9 kg · Tallas S a L', 15900000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas de ruta' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Bicicleta de Ruta Aero Carbono Shimano Ultegra 2x12');
UPDATE productos SET imagen = '/uploads/catalogo/ruta-ultegra.jpg', descripcion = 'Marco: Fibra de carbono aerodinámica. Grupo: Shimano Ultegra 2x12 (24 vel.). Frenos: Disco hidráulico. Peso aprox.: 7,9 kg · Tallas S a L', precio = 15900000 WHERE nombre = 'Bicicleta de Ruta Aero Carbono Shimano Ultegra 2x12';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'MTB Rin 27.5 Microshift 1x9', 'Marco: Aluminio. Transmisión: Microshift 1x9. Suspensión: 80 mm. Frenos: Disco mecánico · Tallas S, M', 2190000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas de MTB' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'MTB Rin 27.5 Microshift 1x9');
UPDATE productos SET imagen = '/uploads/catalogo/mtb-microshift.jpg', descripcion = 'Marco: Aluminio. Transmisión: Microshift 1x9. Suspensión: 80 mm. Frenos: Disco mecánico · Tallas S, M', precio = 2190000 WHERE nombre = 'MTB Rin 27.5 Microshift 1x9';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'MTB Rin 29 Shimano Deore 1x12', 'Marco: Aluminio 6061. Transmisión: Shimano Deore 1x12 (10-51T). Suspensión: 100 mm con bloqueo. Frenos: Disco hidráulico · Tallas S a XL', 4590000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas de MTB' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'MTB Rin 29 Shimano Deore 1x12');
UPDATE productos SET imagen = '/uploads/catalogo/mtb-deore.jpg', descripcion = 'Marco: Aluminio 6061. Transmisión: Shimano Deore 1x12 (10-51T). Suspensión: 100 mm con bloqueo. Frenos: Disco hidráulico · Tallas S a XL', precio = 4590000 WHERE nombre = 'MTB Rin 29 Shimano Deore 1x12';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'MTB Doble Suspensión Trail Rin 29 SLX 1x12', 'Marco: Aluminio · 130/120 mm. Transmisión: Shimano SLX 1x12. Tija telescópica. Frenos: Disco hidráulico 4 pistones', 10990000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas de MTB' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'MTB Doble Suspensión Trail Rin 29 SLX 1x12');
UPDATE productos SET imagen = '/uploads/catalogo/mtb-slx.jpg', descripcion = 'Marco: Aluminio · 130/120 mm. Transmisión: Shimano SLX 1x12. Tija telescópica. Frenos: Disco hidráulico 4 pistones', precio = 10990000 WHERE nombre = 'MTB Doble Suspensión Trail Rin 29 SLX 1x12';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'MTB Rin 29 Shimano Altus 3x8', 'Marco: Aluminio. Transmisión: Shimano Altus 3x8. Suspensión: 100 mm. Frenos: Disco mecánico · Tallas S a L', 1790000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas de MTB' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'MTB Rin 29 Shimano Altus 3x8');
UPDATE productos SET imagen = '/uploads/catalogo/mtb-altus.jpg', descripcion = 'Marco: Aluminio. Transmisión: Shimano Altus 3x8. Suspensión: 100 mm. Frenos: Disco mecánico · Tallas S a L', precio = 1790000 WHERE nombre = 'MTB Rin 29 Shimano Altus 3x8';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'MTB Rin 29 Hardtail Trail RockShox 1x12', 'Marco: Aluminio 6061 · Geometría trail. Transmisión: Shimano Deore 1x12. Suspensión: RockShox 120 mm. Frenos: Disco hidráulico · Tallas S a XL', 7490000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas de MTB' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'MTB Rin 29 Hardtail Trail RockShox 1x12');
UPDATE productos SET imagen = '/uploads/catalogo/mtb-rockshox.jpg', descripcion = 'Marco: Aluminio 6061 · Geometría trail. Transmisión: Shimano Deore 1x12. Suspensión: RockShox 120 mm. Frenos: Disco hidráulico · Tallas S a XL', precio = 7490000 WHERE nombre = 'MTB Rin 29 Hardtail Trail RockShox 1x12';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'MTB XC Carbono Rin 29 Shimano XT 1x12', 'Marco: Fibra de carbono. Transmisión: Shimano XT 1x12. Suspensión: 100 mm con bloqueo remoto. Frenos: Disco hidráulico · Tallas S a L', 13990000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas de MTB' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'MTB XC Carbono Rin 29 Shimano XT 1x12');
UPDATE productos SET imagen = '/uploads/catalogo/mtb-xt.jpg', descripcion = 'Marco: Fibra de carbono. Transmisión: Shimano XT 1x12. Suspensión: 100 mm con bloqueo remoto. Frenos: Disco hidráulico · Tallas S a L', precio = 13990000 WHERE nombre = 'MTB XC Carbono Rin 29 Shimano XT 1x12';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Bicicleta Niños Rin 16 con Auxiliares', 'Edad: 4 a 6 años. Marco: Acero. Ruedas auxiliares incluidas. Frenos: V-brake', 690000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas para niños' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Bicicleta Niños Rin 16 con Auxiliares');
UPDATE productos SET imagen = '/uploads/catalogo/nino-rin16.jpg', descripcion = 'Edad: 4 a 6 años. Marco: Acero. Ruedas auxiliares incluidas. Frenos: V-brake', precio = 690000 WHERE nombre = 'Bicicleta Niños Rin 16 con Auxiliares';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Bicicleta MTB Juvenil Rin 20 - 7 Velocidades', 'Edad: 6 a 9 años. Marco: Aluminio. Cambios: Shimano 7 velocidades. Suspensión delantera', 1190000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas para niños' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Bicicleta MTB Juvenil Rin 20 - 7 Velocidades');
UPDATE productos SET imagen = '/uploads/catalogo/nino-rin20.jpg', descripcion = 'Edad: 6 a 9 años. Marco: Aluminio. Cambios: Shimano 7 velocidades. Suspensión delantera', precio = 1190000 WHERE nombre = 'Bicicleta MTB Juvenil Rin 20 - 7 Velocidades';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Bicicleta MTB Juvenil Rin 24 - 8 Velocidades', 'Edad: 9 a 12 años. Marco: Aluminio. Cambios: Shimano 8 velocidades. Frenos: Disco mecánico', 1590000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas para niños' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Bicicleta MTB Juvenil Rin 24 - 8 Velocidades');
UPDATE productos SET imagen = '/uploads/catalogo/nino-rin24.jpg', descripcion = 'Edad: 9 a 12 años. Marco: Aluminio. Cambios: Shimano 8 velocidades. Frenos: Disco mecánico', precio = 1590000 WHERE nombre = 'Bicicleta MTB Juvenil Rin 24 - 8 Velocidades';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Bicicleta Niños Rin 12 con Auxiliares', 'Edad: 2 a 4 años. Marco: Acero. Ruedas auxiliares y canasta. Frenos: Contrapedal', 490000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas para niños' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Bicicleta Niños Rin 12 con Auxiliares');
UPDATE productos SET imagen = '/uploads/catalogo/nino-rin12.jpg', descripcion = 'Edad: 2 a 4 años. Marco: Acero. Ruedas auxiliares y canasta. Frenos: Contrapedal', precio = 490000 WHERE nombre = 'Bicicleta Niños Rin 12 con Auxiliares';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Bicicleta Niños Rin 16 BMX Freestyle', 'Edad: 5 a 8 años. Marco: Acero reforzado. Pedales con rodamientos. Frenos: V-brake', 850000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas para niños' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Bicicleta Niños Rin 16 BMX Freestyle');
UPDATE productos SET imagen = '/uploads/catalogo/nino-bmx16.jpg', descripcion = 'Edad: 5 a 8 años. Marco: Acero reforzado. Pedales con rodamientos. Frenos: V-brake', precio = 850000 WHERE nombre = 'Bicicleta Niños Rin 16 BMX Freestyle';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Bicicleta MTB Juvenil Rin 26 - 21 Velocidades', 'Edad: 12 a 15 años. Marco: Aluminio. Cambios: Shimano 21 velocidades. Frenos: Disco mecánico', 1890000, 10, id_categoria FROM categorias
  WHERE nombre = 'Bicicletas para niños' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Bicicleta MTB Juvenil Rin 26 - 21 Velocidades');
UPDATE productos SET imagen = '/uploads/catalogo/nino-rin26.jpg', descripcion = 'Edad: 12 a 15 años. Marco: Aluminio. Cambios: Shimano 21 velocidades. Frenos: Disco mecánico', precio = 1890000 WHERE nombre = 'Bicicleta MTB Juvenil Rin 26 - 21 Velocidades';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Guantes de Ciclismo Gel Dedos Cortos', 'Palma: Gel acolchonado anti-vibración. Material: Licra transpirable. Cierre: Velcro ajustable. Tallas S, M, L, XL', 89900, 10, id_categoria FROM categorias
  WHERE nombre = 'Accesorios' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Guantes de Ciclismo Gel Dedos Cortos');
UPDATE productos SET imagen = '/uploads/catalogo/acc-guantes.jpg', descripcion = 'Palma: Gel acolchonado anti-vibración. Material: Licra transpirable. Cierre: Velcro ajustable. Tallas S, M, L, XL', precio = 89900 WHERE nombre = 'Guantes de Ciclismo Gel Dedos Cortos';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Casco de Ruta Ventilado', 'Ventilación: 22 canales de aire. Ajuste: Dial trasero micrométrico. Peso aprox.: 260 g. Tallas M y L', 259900, 10, id_categoria FROM categorias
  WHERE nombre = 'Accesorios' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Casco de Ruta Ventilado');
UPDATE productos SET imagen = '/uploads/catalogo/acc-casco-ruta.jpg', descripcion = 'Ventilación: 22 canales de aire. Ajuste: Dial trasero micrométrico. Peso aprox.: 260 g. Tallas M y L', precio = 259900 WHERE nombre = 'Casco de Ruta Ventilado';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Casco MTB con Visera Desmontable', 'Protección: Mayor cobertura de nuca. Visera: Desmontable y ajustable. Peso aprox.: 320 g. Tallas S a L', 329900, 10, id_categoria FROM categorias
  WHERE nombre = 'Accesorios' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Casco MTB con Visera Desmontable');
UPDATE productos SET imagen = '/uploads/catalogo/acc-casco-mtb.jpg', descripcion = 'Protección: Mayor cobertura de nuca. Visera: Desmontable y ajustable. Peso aprox.: 320 g. Tallas S a L', precio = 329900 WHERE nombre = 'Casco MTB con Visera Desmontable';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Termo Térmico para Ciclismo 750 ml', 'Capacidad: 750 ml. Acero inoxidable de doble pared. Mantiene la temperatura por horas. Cabe en porta caramañola estándar', 69900, 10, id_categoria FROM categorias
  WHERE nombre = 'Accesorios' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Termo Térmico para Ciclismo 750 ml');
UPDATE productos SET imagen = '/uploads/catalogo/acc-termo.jpg', descripcion = 'Capacidad: 750 ml. Acero inoxidable de doble pared. Mantiene la temperatura por horas. Cabe en porta caramañola estándar', precio = 69900 WHERE nombre = 'Termo Térmico para Ciclismo 750 ml';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Gafas Deportivas Fotocromáticas', 'Lentes: Fotocromáticos UV400. Montura: TR90 ligera y flexible. Ajuste nasal antideslizante. Incluye estuche y paño', 149900, 10, id_categoria FROM categorias
  WHERE nombre = 'Accesorios' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Gafas Deportivas Fotocromáticas');
UPDATE productos SET imagen = '/uploads/catalogo/acc-gafas.jpg', descripcion = 'Lentes: Fotocromáticos UV400. Montura: TR90 ligera y flexible. Ajuste nasal antideslizante. Incluye estuche y paño', precio = 149900 WHERE nombre = 'Gafas Deportivas Fotocromáticas';

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria)
  SELECT 'Linterna CATEYE AMPP 400', 'Marca: CATEYE · Luz delantera. Brillo: 400 lúmenes. Recarga por USB. Soporte rápido para manubrio', 114900, 10, id_categoria FROM categorias
  WHERE nombre = 'Accesorios' AND NOT EXISTS (SELECT 1 FROM productos WHERE nombre = 'Linterna CATEYE AMPP 400');
UPDATE productos SET imagen = '/uploads/catalogo/acc-linterna.jpg', descripcion = 'Marca: CATEYE · Luz delantera. Brillo: 400 lúmenes. Recarga por USB. Soporte rápido para manubrio', precio = 114900 WHERE nombre = 'Linterna CATEYE AMPP 400';

SET SQL_SAFE_UPDATES = 1;
SELECT COUNT(*) AS productos_con_imagen FROM productos WHERE imagen IS NOT NULL;
