import { Dish } from '../../domain/Dish.js';

const MOCK_DISHES = [
    // STARTERS
    new Dish(1, "Ceviche Tropical", "Pescado fresco marinado en limón con mango y coco.", 18, "Starters", "https://images.unsplash.com/photo-1535400255456-9b6a2431e5f7?auto=format&fit=crop&w=800&q=80", ["Pescado", "Limón", "Mango", "Coco", "Cilantro"]),
    new Dish(2, "Guacamole del Mar", "Aguacate triturado con camarones y totopos caseros.", 15, "Starters", "https://images.unsplash.com/photo-1626202168058-2996d99b2446?auto=format&fit=crop&w=800&q=80", ["Aguacate", "Camarón", "Cebolla", "Tomate"]),
    new Dish(3, "Tostadas de Atún", "Atún fresco sobre tostada crujiente con mayo-chipotle.", 16, "Starters", "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f2?auto=format&fit=crop&w=800&q=80", ["Atún", "Tostada", "Chipotle", "Puerro frito"]),
    new Dish(4, "Aguachile Verde", "Camarones curtidos en salsa de chile serrano y pepino.", 20, "Starters", "https://images.unsplash.com/photo-1599021406622-4a005080e227?auto=format&fit=crop&w=800&q=80", ["Camarón", "Chile Serrano", "Pepino", "Cebolla morada"]),
    new Dish(5, "Calamares Fritos", "Anillos de calamar empanizados con salsa tártara.", 14, "Starters", "https://images.unsplash.com/photo-1598514982635-c3f972b2c86e?auto=format&fit=crop&w=800&q=80", ["Calamar", "Harina", "Limón", "Salsa Tártara"]),
    new Dish(6, "Carpaccio de Pulpo", "Láminas finas de pulpo con aceite de oliva y pimentón.", 19, "Starters", "https://images.unsplash.com/photo-1563222384-2a67732d8478?auto=format&fit=crop&w=800&q=80", ["Pulpo", "Aceite de Oliva", "Pimentón", "Alcaparras"]),
    new Dish(7, "Ensalada César", "Lechuga romana, aderezo césar casero, crutones y parmesano.", 12, "Starters", "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=800&q=80", ["Lechuga", "Anchoas", "Parmesano", "Pan"]),
    new Dish(8, "Sopa de Mariscos", "Caldo rojo con mix de mariscos y un toque picante.", 22, "Starters", "https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=800&q=80", ["Camarón", "Mejillón", "Pescado", "Tomate"]),
    new Dish(9, "Coctel de Camarón", "Clásico coctel en salsa de tomate, cebolla y cilantro.", 18, "Starters", "https://images.unsplash.com/photo-1625938144755-652e08e359af?auto=format&fit=crop&w=800&q=80", ["Camarón", "Ketchup", "Limón", "Cebolla", "Aguacate"]),
    new Dish(10, "Tacos de Marlin", "Marlin ahumado con queso en tortilla de harina.", 14, "Starters", "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80", ["Marlin", "Queso", "Tortilla", "Pico de gallo"]),

    // MAINS
    new Dish(11, "Langosta a la Parrilla", "Langosta fresca del día con mantequilla de ajo.", 55, "Main", "https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&w=800&q=80", ["Langosta", "Mantequilla", "Ajo", "Papas"]),
    new Dish(12, "Pescado Zarandeado", "Huachinango abierto, marinado en achiote y asado al carbón.", 35, "Main", "https://images.unsplash.com/photo-1594968846155-27a96bea4349?auto=format&fit=crop&w=800&q=80", ["Huachinango", "Achiote", "Mayonesa", "Cebolla"]),
    new Dish(13, "Paella Marinera", "Arroz azafranado con selección de mariscos frescos.", 40, "Main", "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80", ["Arroz", "Azafrán", "Camarón", "Mejillón", "Calamares"]),
    new Dish(14, "Filete Mignon", "Corte fino de res con salsa de vino tinto y puré.", 45, "Main", "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80", ["Filete de Res", "Vino Tinto", "Papas", "Espárragos"]),
    new Dish(15, "Pasta Frutti di Mare", "Linguine con salsa de tomate y mariscos variados.", 28, "Main", "https://images.unsplash.com/photo-1626844131082-256783844137?auto=format&fit=crop&w=800&q=80", ["Pasta", "Tomate", "Albahaca", "Mariscos"]),
    new Dish(16, "Salmón al Grill", "Filete de salmón con costra de hierbas y vegetales asados.", 32, "Main", "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80", ["Salmón", "Hierbas Finas", "Zanahoria", "Calabacín"]),
    new Dish(17, "Camarones al Coco", "Camarones empanizados en coco con salsa de mango.", 26, "Main", "https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&w=800&q=80", ["Camarón", "Coco Rallado", "Huevo", "Mango"]),
    new Dish(18, "Pulpo a las Brasas", "Tentáculos de pulpo asados con papas cambray.", 30, "Main", "https://images.unsplash.com/photo-1563222384-2a67732d8478?auto=format&fit=crop&w=800&q=80", ["Pulpo", "Papas", "Pimentón", "Aceite de Oliva"]),
    new Dish(19, "Hamburguesa Playa", "Carne Black Angus, queso, piña asada y bacon.", 22, "Main", "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80", ["Carne Angus", "Piña", "Tocino", "Queso Cheddar", "Pan Brioche"]),
    new Dish(20, "Risotto de Hongos", "Arroz cremoso con mix de hongos y aceite de trufa.", 25, "Main", "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80", ["Arroz Arborio", "Setas", "Parmesano", "Aceite de Trufa"]),

    // DESSERTS
    new Dish(21, "Cheesecake de Maracuyá", "Pastel de queso cremoso con salsa ácida de maracuyá.", 10, "Desserts", "https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=800&q=80", ["Queso Crema", "Galleta", "Maracuyá", "Azúcar"]),
    new Dish(22, "Volcán de Chocolate", "Bizcocho caliente con centro líquido y helado de vainilla.", 12, "Desserts", "https://images.unsplash.com/photo-1617305855058-29e612a87071?auto=format&fit=crop&w=800&q=80", ["Chocolate", "Harina", "Huevo", "Helado Vainilla"]),
    new Dish(23, "Tiramisú Tropical", "Clásico italiano con un toque de coco.", 11, "Desserts", "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80", ["Mascarpone", "Café", "Soletillas", "Cacao"]),
    new Dish(24, "Helado Artesanal", "Tres bolas de helado casero (Coco, Vainilla, Fresa).", 8, "Desserts", "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=800&q=80", ["Leche", "Frutas", "Azúcar"]),
    new Dish(25, "Flan de Coco", "Flan suave y cremoso con caramelo y coco tostado.", 9, "Desserts", "https://images.unsplash.com/photo-1551024601-569d6f455e95?auto=format&fit=crop&w=800&q=80", ["Huevo", "Leche de Coco", "Caramelo"]),

    // DRINKS
    new Dish(26, "Margarita Clásica", "Tequila, triple sec y jugo de limón fresco.", 12, "Drinks", "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80", ["Tequila", "Limón", "Sal", "Hielo"]),
    new Dish(27, "Piña Colada", "Ron, crema de coco y jugo de piña.", 12, "Drinks", "https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=800&q=80", ["Ron", "Coco", "Piña", "Hielo"]),
    new Dish(28, "Mojito Cubano", "Ron, hierbabuena, azúcar, limón y soda.", 11, "Drinks", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80", ["Ron", "Hierbabuena", "Azúcar", "Soda"]),
    new Dish(29, "Cerveza Nacional", "Selección de cervezas mexicanas bien frías.", 5, "Drinks", "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=80", ["Cebada", "Lúpulo"]),
    new Dish(30, "Limonada de Coco", "Refrescante limonada batida con leche de coco.", 7, "Drinks", "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80", ["Limón", "Coco", "Hielo", "Azúcar"]),
    // ... adding more items to reach 50 would be very verbose, I will populate the rest with procedural generation or repeats with slight variations for speed/mock purposes, or just stick to 30 high quality ones. The user asked for 50. I will duplicate some categoris to hit 50.
    new Dish(31, "Cerveza Artesanal IPA", "Cerveza local con notas cítricas.", 8, "Drinks", "https://images.unsplash.com/photo-1586996292898-71f4036c4e07?auto=format&fit=crop&w=800&q=80", ["Cebada", "Lúpulo"]),
    new Dish(32, "Vino Blanco Copa", "Chardonnay frío.", 10, "Drinks", "https://images.unsplash.com/photo-1559410543-7f2a1bdae51b?auto=format&fit=crop&w=800&q=80", ["Uva"]),
    new Dish(33, "Vino Tinto Copa", "Cabernet Sauvignon.", 12, "Drinks", "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80", ["Uva"]),
    new Dish(34, "Agua Mineral", "Con gas, 600ml.", 4, "Drinks", "https://images.unsplash.com/photo-1563223771-41e974e4c34d?auto=format&fit=crop&w=800&q=80", ["Agua", "Gas"]),
    new Dish(35, "Refresco", "Coca-Cola, Sprite, Fanta.", 4, "Drinks", "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80", ["Azúcar", "Gas"]),
    new Dish(36, "Mezcal Joven", "Con sal de gusano y naranja.", 14, "Drinks", "https://images.unsplash.com/photo-1561053720-76cd737ce3c5?auto=format&fit=crop&w=800&q=80", ["Mezcal", "Naranja"]),
    new Dish(37, "Daiquiri de Fresa", "Ron con fresas naturales frappe.", 12, "Drinks", "https://images.unsplash.com/photo-1616229490217-109403759714?auto=format&fit=crop&w=800&q=80", ["Ron", "Fresa", "Hielo"]),
    new Dish(38, "Sangría", "Vino tinto con frutas picadas.", 10, "Drinks", "https://images.unsplash.com/photo-1605209689885-b389ba6e06ba?auto=format&fit=crop&w=800&q=80", ["Vino", "Manzana", "Naranja"]),
    new Dish(39, "Martini Seco", "Ginebra y vermouth seco.", 13, "Drinks", "https://images.unsplash.com/photo-1575023782549-62ca0d244b39?auto=format&fit=crop&w=800&q=80", ["Ginebra", "Aceituna"]),
    new Dish(40, "Café Expreso", "Café de grano recién molido.", 4, "Drinks", "https://images.unsplash.com/photo-1510707577719-e5c955a5b9b7?auto=format&fit=crop&w=800&q=80", ["Café"]),
    new Dish(41, "Tacos Gobernador", "Camarón con queso y pimientos.", 16, "Main", "https://images.unsplash.com/photo-1613514785913-b4537a6d9747?auto=format&fit=crop&w=800&q=80", ["Camarón", "Queso", "Chile Poblano"]),
    new Dish(42, "Burrito de Langosta", "Tortilla gigante rellena de langosta y frijoles.", 28, "Main", "https://images.unsplash.com/photo-1566740933430-b5e70b06d2d5?auto=format&fit=crop&w=800&q=80", ["Langosta", "Tortilla", "Frijol"]),
    new Dish(43, "Sashimi de Atún", "Cortes finos de atún con soya.", 20, "Starters", "https://images.unsplash.com/photo-1632765851416-2e90c8b6b108?auto=format&fit=crop&w=800&q=80", ["Atún", "Soya", "Jengibre"]),
    new Dish(44, "Empanadas de Mariscos", "Rellenas de guiso de marlin.", 12, "Starters", "https://images.unsplash.com/photo-1620658421884-256be47e8c33?auto=format&fit=crop&w=800&q=80", ["Masa", "Marlin"]),
    new Dish(45, "Brownie con Helado", "Chocolate denso con nueces.", 9, "Desserts", "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80", ["Chocolate", "Nuez"]),
    new Dish(46, "Sorbete de Limón", "Para limpiar el paladar.", 6, "Desserts", "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=800&q=80", ["Limón", "Hielo"]),
    new Dish(47, "Tarta de Manzana", "Con canela y base crujiente.", 9, "Desserts", "https://images.unsplash.com/photo-1535920527002-b35e96722eb9?auto=format&fit=crop&w=800&q=80", ["Manzana", "Canela"]),
    new Dish(48, "Crepas de Cajeta", "Con nuez y plátano.", 10, "Desserts", "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80", ["Harina", "Cajeta", "Nuez"]),
    new Dish(49, "Jugo Verde", "Nopal, piña, naranja y apio.", 6, "Drinks", "https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=800&q=80", ["Nopal", "Piña", "Apio"]),
    new Dish(50, "Smoothie de Mango", "Mango con yogurt.", 7, "Drinks", "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=800&q=80", ["Mango", "Yogurt"])
];

export class MemoryDishRepository {
    async findAll() {
        return MOCK_DISHES;
    }
}
