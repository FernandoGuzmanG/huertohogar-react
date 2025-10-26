import type { Product } from '../App';

export const ALL_PRODUCTS: Product[] = [
    {
        id: 'FR001',
        nombre: 'Manzanas Fuji',
        precio: 1200,
        stock: 150,
        descripcion: 'Manzanas Fuji crujientes y dulces, cultivadas en el Valle del Maule Perfectas para meriendas saludables o como ingrediente en postres. Estas manzanas son conocidas por su textura firme y su sabor equilibrado entre dulce y ácido.',
        categoria: 'frutas',
        categoriaNombre: 'Frutas Frescas',
        unidad: 'kilo',
        origen: 'Valle del Maule',
        imagen: 'https://freshmate.cl/cdn/shop/files/manzanas_fuji_en_bowl_de_madera_21_11zon.webp?v=1724716431'
    },
    {
        id: 'FR002',
        nombre: 'Naranjas Valencia',
        precio: 1000,
        stock: 200,
        descripcion: 'Jugosas y ricas en vitamina C, estas naranjas Valencia son ideales para zumos frescos y refrescantes. Cultivadas en condiciones climáticas óptimas que aseguran su dulzura y jugosidad.',
        categoria: 'frutas',
        categoriaNombre: 'Frutas Frescas',
        unidad: 'kilo',
        origen: 'Región de Coquimbo',
        imagen: 'https://www.fetasoller.com/userFiles/Image/Shop/Artikel/Fruechte_Gemuese/Zitrusfruechte/Orangen/00016_valencia.jpg'
    },
    {
        id: 'FR003',
        nombre: 'Plátanos Cavendish',
        precio: 800,
        stock: 250,
        descripcion: 'Plátanos maduros y dulces, perfectos para el desayuno o como snack energético. Estos plátanos son ricos en potasio y vitaminas, ideales para mantener una dieta equilibrada.',
        categoria: 'frutas', // Corregido de 'category' a 'categoria'
        categoriaNombre: 'Frutas Frescas',
        unidad: 'kilo',
        origen: 'Región de Arica y Parinacota',
        imagen: 'https://bananotecnia.com/wp-content/uploads/2020/03/Banana_Filipino_Australia-800x445.jpg'
    },
    {
        id: 'VR001',
        nombre: 'Zanahorias Orgánicas',
        precio: 900,
        stock: 100,
        descripcion: 'Zanahorias crujientes cultivadas sin pesticidas en la Región de O\'Higgins. Excelente fuente de vitamina A y fibra, ideales para ensaladas, jugos o como snack saludable.',
        categoria: 'verduras',
        categoriaNombre: 'Verduras Orgánicas',
        unidad: 'kilo',
        origen: 'Región de O\'Higgins',
        imagen: 'https://organicocr.store/wp-content/uploads/2018/04/zanahoria.jpg'
    },
    {
        id: 'VR002',
        nombre: 'Espinacas Frescas',
        precio: 700,
        stock: 80,
        descripcion: 'Espinacas frescas y nutritivas, perfectas para ensaladas y batidos verdes. Estas espinacas son cultivadas bajo prácticas orgánicas que garantizan su calidad y valor nutricional.',
        categoria: 'verduras',
        categoriaNombre: 'Verduras Orgánicas',
        unidad: 'bolsa de 500g',
        origen: 'Región Metropolitana',
        imagen: 'https://dehesaelmilagro.com/cdn/shop/articles/99764165b6ebca200d3fd032b7332e08.jpg?v=1551868691'
    },
    {
        id: 'VR003',
        nombre: 'Pimientos Tricolores',
        precio: 1500,
        stock: 120,
        descripcion: 'Pimientos rojos, amarillos y verdes, ideales para salteados y platos coloridos. Ricos en antioxidantes y vitaminas, estos pimientos añaden un toque vibrante y saludable a cualquier receta.',
        categoria: 'verduras',
        categoriaNombre: 'Verduras Orgánicas',
        unidad: 'kilo',
        origen: 'Región de Valparaíso',
        imagen: 'https://www.gardentech.com/-/media/project/oneweb/gardentech/images/blog/growing-your-own-bell-peppers/growing_peppers-header.jpg'
    },
    {
        id: 'PO001',
        nombre: 'Miel Orgánica',
        precio: 5000,
        stock: 50,
        descripcion: 'Miel pura y orgánica producida por apicultores locales. Rica en antioxidantes y con un sabor inigualable, perfecta para endulzar de manera natural tus comidas y bebidas.',
        categoria: 'organicos',
        categoriaNombre: 'Productos Orgánicos',
        unidad: 'frasco de 500g',
        origen: 'Región de La Araucanía',
        imagen: 'https://cdn.tremus.cl/wp-content/uploads/2018/10/MIEL.jpg'
    },
    {
        id: 'PO003',
        nombre: 'Quinua Orgánica',
        precio: 3500,
        stock: 75,
        descripcion: 'Quinua orgánica de alta calidad, rica en proteínas y minerales. Perfecta para ensaladas, guisos y como acompañamiento saludable.',
        categoria: 'organicos',
        categoriaNombre: 'Productos Orgánicos',
        unidad: 'kilo',
        origen: 'Región de Tarapacá',
        imagen: 'https://www.siempresaludable.cl/wp-content/uploads/2025/06/Manare_QuinoaOrganica400g6.jpg'
    },
    {
        id: 'PL001',
        nombre: 'Leche Entera',
        precio: 1800,
        stock: 100,
        descripcion: 'Leche entera fresca de granjas locales. Rica en calcio y nutrientes esenciales, perfecta para toda la familia.',
        categoria: 'lacteos',
        categoriaNombre: 'Productos Lácteos',
        unidad: 'litro',
        origen: 'Región de Los Lagos',
        imagen: 'https://www.recetasnestle.cl/sites/default/files/2024-04/jarra-vaso-tipo-leche_0.jpg'
    }
];
