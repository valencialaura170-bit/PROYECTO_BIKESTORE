-- Bike Store · FASE 2: script semilla con datos precargados
USE bikestore;

-- Datos iniciales (categorías y productos tomados del diseño de Figma)
INSERT INTO categorias (nombre, descripcion) VALUES
('Bicicletas de ruta', 'Bicicletas para carretera y ruta'),
('Bicicletas de MTB', 'Bicicletas de montaña'),
('Bicicletas para niños', 'Bicicletas juveniles e infantiles'),
('Accesorios', 'Guantes, cascos, termos, gafas y luces');

INSERT INTO productos (nombre, descripcion, precio, stock, id_categoria) VALUES
('MTB Rin 29 Shimano Deore 1x12', 'Bicicleta de montaña rin 29 con transmisión Shimano Deore 1x12', 4590000, 10, 2),
('Bicicleta MTB Juvenil Rin 20 - 7 Velocidades', 'Bicicleta juvenil rin 20, 7 velocidades', 1190000, 10, 3),
('Bicicleta MTB Juvenil Rin 24 - 8 Velocidades', 'Edad: 9 a 12 años. Marco: aluminio. Cambios: Shimano 8 velocidades. Frenos: disco mecánico', 1590000, 10, 3),
('Bicicleta MTB Juvenil Rin 26 - 21 Velocidades', 'Edad: 12 a 15 años. Marco: aluminio. Cambios: Shimano 21 velocidades. Frenos: disco mecánico', 1890000, 10, 3),
('Linterna CATEYE AMPP 400', 'Luz delantera recargable CATEYE', 114900, 20, 4),
('Guantes de Ciclismo Gel Dedos Cortos', 'Palma de gel antivibración, material licra transpirable, cierre velcro ajustable', 89900, 30, 4),
('Casco de Ruta Ventilado', 'Ventilación de 22 canales de aire, ajuste dial trasero, peso aproximado 260 g', 259900, 15, 4),
('Termo Térmico para Ciclismo 750 ml', 'Acero inoxidable de doble pared, mantiene la temperatura por horas', 69900, 40, 4),
('Gafas Deportivas Fotocromáticas', 'Lentes fotocromáticos UV400, montura TR90 ligera y flexible, incluye estuche y paño', 149900, 25, 4);

-- El usuario administrador no va aquí: el backend lo crea al iniciar (seedAdmin) con los datos del archivo .env
