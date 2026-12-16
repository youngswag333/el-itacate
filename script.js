/* ==========================================================
   El Itacate · script.js
   Menú didáctico · Historia · Galería · Agenda · Cotizador
   Asistente Itacate (Gemini) · Bilingüe ES / EN
   ----------------------------------------------------------
   ✏️  Todo lo editable está en CONFIG (contenido) e I18N (textos
   de la página). Cada texto bilingüe se escribe { es: "…", en: "…" }.
   ========================================================== */

const CONFIG = {
  restaurant: {
    name: "El Itacate",
    whatsapp: "525530680645",            // 55 3068 0645 (México)
    // 📲 WhatsApp que recibe las RESERVACIONES del botón "Reservar".
    //    Formato: 52 + número a 10 dígitos, sin espacios. (Temporal: 322 164 3367)
    reservationsWhatsapp: "523221643367",
    timezone: "America/Bahia_Banderas",   // Sayulita, Nayarit
    // 0 = domingo … 6 = sábado. [apertura, cierre] en horas de 24h
    hours: { 0: [13, 21], 1: [13, 21], 2: [13, 21], 3: [13, 21], 4: [13, 21], 5: [13, 21], 6: [13, 21] }
  },

  /* Apartados del menú. "favoritos" no es una categoría: muestra los platillos marcados con fav: true */
  categories: [
    { id: "favoritos",      label: { es: "Preferidos de la casa", en: "House favorites" } },
    { id: "especialidades", label: { es: "Especialidades",        en: "Specialties" } },
    { id: "res",            label: { es: "Res",                   en: "Beef" } },
    { id: "puerco",         label: { es: "Puerco",                en: "Pork" } },
    { id: "pollo",          label: { es: "Pollo",                 en: "Chicken" } },
    { id: "mar",            label: { es: "Del mar",               en: "Seafood" } },
    { id: "chiles",         label: { es: "Chiles",                en: "Stuffed Chiles" } },
    { id: "veggie",         label: { es: "Vegetarianos",          en: "Vegetarian" } },
    { id: "extras",         label: { es: "Extras",                en: "Sides" } }
  ],

  /* Filtro de preferencias alimentarias. "keto" en tacos = sin tortilla (se avisa en la ficha).
     ⚠️ Clasificación orientativa según los ingredientes: confírmala con la cocina antes de publicar. */
  diets: [
    { id: "gf",    short: "GF", label: { es: "Sin gluten", en: "Gluten-free" } },
    { id: "vegan", short: "V",  label: { es: "Vegano",     en: "Vegan" } },
    { id: "keto",  short: "K",  label: { es: "Keto",       en: "Keto" } }
  ],

  /* Menú según las pizarras del local. price: MXN (tacos: precio por taco).
     fav: true = aparece en "Preferidos de la casa".
     ⚠️ Descripciones, ingredientes y pasos son orientativos: confírmalos con la cocina. */
  menu: [
    /* ---------- Especialidades ---------- */
    {
      id: "itacate", category: "especialidades", fav: true, icon: "🧀", price: 245, diet: [],
      tag: { es: "La de la casa", en: "Signature" },
      name: { es: "Itacate", en: "Itacate" },
      short: { es: "Proteína de tu elección y vegetales, envueltos en una costra de queso en vez de tortilla.", en: "Your choice of protein and veggies, wrapped in a crispy cheese crust instead of a tortilla." },
      desc: { es: "La especialidad que lleva nuestro nombre: la proteína que tú elijas con vegetales, envuelta en una costra de queso dorada en lugar de tortilla. \"Itacate\" es la comida que se envuelve para llevar en el camino.", en: "Our namesake dish: your choice of protein with veggies, wrapped in a golden cheese crust instead of a tortilla. An \"itacate\" is food wrapped up to take with you on the road." },
      ingredients: { es: [["Proteína a elegir", "Cualquiera de nuestro menú"], ["Vegetales", "Salteados"], ["Costra de queso", "Dorada, envuelve todo en lugar de la tortilla"]], en: [["Protein of your choice", "Anything on our menu"], ["Vegetables", "Sautéed"], ["Cheese crust", "Golden and crispy, wraps it all up instead of a tortilla"]] },
      pairing: { es: "Con <strong>guacamole</strong> y salsa de la casa.", en: "With <strong>guacamole</strong> and house salsa." }
    },
    {
      id: "alambre", category: "especialidades", icon: "🍢", price: 245, diet: ["gf"],
      tag: { es: "Para compartir", en: "For sharing" },
      name: { es: "Alambre", en: "Alambre" },
      short: { es: "Carne a la parrilla con pimiento, cebolla y queso gratinado.", en: "Grilled meat with bell pepper, onion and melted cheese." },
      desc: { es: "Un clásico de las taquerías mexicanas: carne picada con verduras salteadas y queso que se funde encima. Se sirve con tortillas para armar tus tacos.", en: "A Mexican taquería classic: chopped meat with sautéed vegetables and cheese melted on top, served with tortillas so you can build your own tacos." },
      ingredients: { es: [["Carne", "Picada al momento"], ["Pimiento y cebolla", "Salteados a fuego alto"], ["Queso", "Gratinado al final"]], en: [["Meat", "Chopped to order"], ["Bell pepper & onion", "Sautéed over high heat"], ["Cheese", "Melted on top"]] },
      pairing: { es: "Con <strong>salsa roja de la casa</strong> y limones.", en: "With our <strong>house red salsa</strong> and lime." }
    },
    {
      id: "papas", category: "especialidades", icon: "🥔", price: 235, diet: ["gf"],
      tag: { es: "Abundante", en: "Hearty" },
      name: { es: "Papas", en: "Loaded Potatoes" },
      short: { es: "Papas preparadas con carne al carbón y queso fundido.", en: "Potatoes topped with charcoal-grilled meat and melted cheese." },
      desc: { es: "Una porción generosa para compartir: papas doradas cubiertas con carne al carbón, queso y salsas de la casa.", en: "A generous portion to share: golden potatoes topped with charcoal-grilled meat, cheese and house salsas." },
      ingredients: { es: [["Papas", "Doradas al momento"], ["Carne al carbón", "Picada al momento"], ["Queso", "Fundido encima"]], en: [["Potatoes", "Crisped to order"], ["Charcoal-grilled meat", "Chopped to order"], ["Cheese", "Melted on top"]] },
      pairing: { es: "Con <strong>guacamole</strong> y salsa verde.", en: "With <strong>guacamole</strong> and green salsa." }
    },

    /* ---------- Res ---------- */
    {
      id: "ribeye", category: "res", fav: true, icon: "🥩", price: 105, diet: ["gf", "keto"],
      tag: { es: "Favorito de la casa", en: "House favorite" },
      name: { es: "Taco de Rib Eye", en: "Rib Eye Taco" },
      short: { es: "Corte marmoleado sellado al carbón, sobre tortilla recién hecha.", en: "Marbled cut seared over charcoal, on a freshly made tortilla." },
      desc: { es: "El taco más pedido por nuestros comensales. Un corte con grasa intramuscular generosa que se sella a fuego directo para lograr una costra caramelizada y un centro jugoso.", en: "Our most-ordered taco. A richly marbled cut seared over direct heat for a caramelized crust and a juicy center." },
      ingredients: { es: [["Rib eye", "Corte de res seleccionado"], ["Carbón", "Aporta el ahumado característico"], ["Tortilla de maíz", "Recién hecha"]], en: [["Rib eye", "Premium beef"], ["Charcoal", "For that signature smoky flavor"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>salsa de chile de árbol</strong> y cebolla asada.", en: "With <strong>chile de árbol salsa</strong> and grilled onion." }
    },
    {
      id: "arrachera", category: "res", fav: true, icon: "🔥", price: 110, diet: ["gf", "keto"],
      tag: { es: "Tradición", en: "Tradition" },
      name: { es: "Taco de Arrachera", en: "Skirt Steak Taco" },
      short: { es: "Arrachera marinada y asada sobre brasas.", en: "Marinated skirt steak grilled over embers." },
      desc: { es: "Uno de los clásicos que provocan la fila en la Avenida Revolución. Arrachera marinada en la casa y terminada sobre brasas para un sabor ahumado profundo.", en: "One of the classics people line up for on Avenida Revolución. House-marinated skirt steak finished over the embers for a deep, smoky flavor." },
      ingredients: { es: [["Arrachera de res", "Corte jugoso de fibra larga"], ["Marinado de la casa", "Cítricos, ajo y especias"], ["Tortilla de maíz", "Recién hecha"]], en: [["Beef skirt steak", "A juicy, beefy cut"], ["House marinade", "Citrus, garlic and spices"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>guacamole</strong> y salsa verde.", en: "With <strong>guacamole</strong> and green salsa." }
    },
    {
      id: "suadero", category: "res", icon: "🥩", price: 95, diet: ["gf", "keto"],
      tag: { es: "Clásico", en: "Classic" },
      name: { es: "Taco de Suadero", en: "Suadero Taco" },
      short: { es: "Res suave y jugosa, dorada a la parrilla.", en: "Tender, juicy beef browned on the grill." },
      desc: { es: "Un clásico de la taquería mexicana: corte de res cocinado lentamente hasta quedar suave y dorado al final para darle textura.", en: "A taquería classic: beef slow-cooked until tender, then crisped on the grill." },
      ingredients: { es: [["Suadero de res", "Cocinado lentamente"], ["Cebolla y cilantro", "Picados al momento"], ["Tortilla de maíz", "Recién hecha"]], en: [["Beef suadero", "Slow-cooked"], ["Onion & cilantro", "Freshly chopped"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>salsa verde</strong> y limón.", en: "With <strong>green salsa</strong> and lime." }
    },
    {
      id: "birria", category: "res", icon: "🍲", price: 95, diet: ["gf"],
      tag: { es: "Con su consomé", en: "With consomé" },
      name: { es: "Taco de Birria", en: "Birria Taco" },
      short: { es: "Res guisada en adobo de chiles secos, suave y llena de sabor.", en: "Beef stewed in a dried-chile adobo, tender and full of flavor." },
      desc: { es: "Un guiso tradicional del occidente de México: carne cocinada lentamente en adobo de chiles secos y especias.", en: "A traditional stew from western Mexico: meat slow-cooked in a dried-chile and spice adobo." },
      ingredients: { es: [["Res", "Cocinada lentamente"], ["Adobo", "Chiles secos y especias"], ["Tortilla de maíz", "Recién hecha"]], en: [["Beef", "Slow-cooked"], ["Adobo", "Dried chiles and spices"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>cebolla, cilantro</strong> y limón.", en: "With <strong>onion, cilantro</strong> and lime." }
    },
    {
      id: "filete", category: "res", icon: "🥩", price: 95, diet: ["gf", "keto"],
      tag: { es: "Corte fino", en: "Premium cut" },
      name: { es: "Taco de Filete", en: "Beef Tenderloin Taco" },
      short: { es: "El corte más suave de la res, asado al carbón.", en: "The most tender cut of beef, grilled over charcoal." },
      desc: { es: "Filete de res asado al punto sobre carbón: suave, magro y jugoso.", en: "Beef tenderloin grilled over charcoal: tender, lean and juicy." },
      ingredients: { es: [["Filete de res", "Corte magro y suave"], ["Carbón", "Fuego directo"], ["Tortilla de maíz", "Recién hecha"]], en: [["Beef tenderloin", "Lean, tender cut"], ["Charcoal", "Direct heat"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>salsa de chile de árbol</strong>.", en: "With <strong>chile de árbol salsa</strong>." }
    },
    {
      id: "newyork", category: "res", icon: "🥩", price: 95, diet: ["gf", "keto"],
      tag: { es: "Corte fino", en: "Premium cut" },
      name: { es: "Taco de New York", en: "New York Strip Taco" },
      short: { es: "Corte New York asado al carbón, con borde de grasa dorado.", en: "New York strip grilled over charcoal, with a golden fat cap." },
      desc: { es: "Corte New York sellado a fuego directo: sabor intenso de res con un borde de grasa crujiente.", en: "New York strip seared over direct heat: big, beefy flavor with a crispy fat cap." },
      ingredients: { es: [["New York", "Corte de res seleccionado"], ["Carbón", "Fuego directo"], ["Tortilla de maíz", "Recién hecha"]], en: [["New York strip", "Premium beef"], ["Charcoal", "Direct heat"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>cebolla asada</strong> y salsa roja.", en: "With <strong>grilled onion</strong> and red salsa." }
    },
    {
      id: "sirloin", category: "res", icon: "🥩", price: 75, diet: ["gf", "keto"],
      tag: { es: "Al carbón", en: "Charcoal-grilled" },
      name: { es: "Taco de Sirloin", en: "Sirloin Taco" },
      short: { es: "Sirloin asado al carbón, sabroso y económico.", en: "Charcoal-grilled sirloin, flavorful and great value." },
      desc: { es: "Corte de sirloin asado a fuego directo y picado al momento.", en: "Sirloin grilled over direct heat and chopped to order." },
      ingredients: { es: [["Sirloin", "Corte de res"], ["Carbón", "Fuego directo"], ["Tortilla de maíz", "Recién hecha"]], en: [["Sirloin", "Beef cut"], ["Charcoal", "Direct heat"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>salsa verde</strong> y limón.", en: "With <strong>green salsa</strong> and lime." }
    },
    {
      id: "milanesa", category: "res", icon: "🍞", price: 95, diet: [],
      tag: { es: "Empanizada", en: "Breaded" },
      name: { es: "Taco de Milanesa", en: "Milanesa Taco" },
      short: { es: "Sirloin empanizado y dorado, crujiente.", en: "Breaded sirloin, fried until crispy." },
      desc: { es: "Sirloin delgado empanizado y dorado hasta quedar crujiente, picado para taco.", en: "Thin-sliced sirloin, breaded and fried until crispy, chopped for tacos." },
      ingredients: { es: [["Sirloin", "En corte delgado"], ["Empanizado", "Pan molido"], ["Tortilla de maíz", "Recién hecha"]], en: [["Sirloin", "Thinly sliced"], ["Breading", "Breadcrumbs"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>guacamole</strong> y salsa roja.", en: "With <strong>guacamole</strong> and red salsa." }
    },

    /* ---------- Puerco ---------- */
    {
      id: "carnitas", category: "puerco", fav: true, icon: "🐖", price: 85, diet: ["gf", "keto"],
      tag: { es: "Recomendado", en: "Recommended" },
      name: { es: "Taco de Carnitas", en: "Carnitas Taco" },
      short: { es: "Puerco confitado lentamente, suave por dentro y dorado por fuera.", en: "Pork slow-cooked in its own fat, tender inside and golden outside." },
      desc: { es: "Carne de cerdo cocinada lentamente en su propia grasa hasta quedar suave, con orillas doradas y crujientes.", en: "Pork slow-cooked in its own fat until tender, with golden, crispy edges." },
      ingredients: { es: [["Cerdo", "Cocinado lentamente"], ["Cebolla y cilantro", "Picados al momento"], ["Tortilla de maíz", "Recién hecha"]], en: [["Pork", "Slow-cooked"], ["Onion & cilantro", "Freshly chopped"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>salsa verde</strong> y limón.", en: "With <strong>green salsa</strong> and lime." }
    },
    {
      id: "cochinita", category: "puerco", icon: "🐷", price: 75, diet: ["gf", "keto"],
      tag: { es: "Estilo yucateco", en: "Yucatán style" },
      name: { es: "Taco de Cochinita", en: "Cochinita Pibil Taco" },
      short: { es: "Puerco en achiote y naranja agria, deshebrado.", en: "Shredded pork in achiote and sour orange." },
      desc: { es: "Receta de origen yucateco: cerdo marinado en achiote y naranja agria, cocinado lentamente hasta deshebrarse.", en: "A classic from the Yucatán: pork marinated in achiote and sour orange, slow-cooked until it falls apart." },
      ingredients: { es: [["Cerdo", "Deshebrado"], ["Achiote y naranja agria", "El marinado tradicional"], ["Cebolla morada", "Curtida"]], en: [["Pork", "Shredded"], ["Achiote & sour orange", "The traditional marinade"], ["Red onion", "Pickled"]] },
      pairing: { es: "Con <strong>cebolla morada</strong> y salsa de habanero.", en: "With <strong>pickled red onion</strong> and habanero salsa." }
    },
    {
      id: "adobada", category: "puerco", icon: "🌶️", price: 65, diet: ["gf", "keto"],
      tag: { es: "Adobada", en: "Marinated" },
      name: { es: "Taco de Adobada", en: "Adobada Taco" },
      short: { es: "Puerco marinado en adobo de chiles y especias.", en: "Pork marinated in a chile and spice adobo." },
      desc: { es: "Carne de cerdo marinada en adobo rojo de chiles secos y asada hasta caramelizar.", en: "Pork marinated in a red dried-chile adobo and grilled until caramelized." },
      ingredients: { es: [["Cerdo", "En adobo"], ["Chiles secos", "Base del adobo"], ["Tortilla de maíz", "Recién hecha"]], en: [["Pork", "In adobo"], ["Dried chiles", "The adobo base"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>cebolla, cilantro</strong> y limón.", en: "With <strong>onion, cilantro</strong> and lime." }
    },
    {
      id: "chuleta", category: "puerco", icon: "🍖", price: 65, diet: ["gf", "keto"],
      tag: { es: "Al carbón", en: "Charcoal-grilled" },
      name: { es: "Taco de Chuleta", en: "Pork Chop Taco" },
      short: { es: "Chuleta de cerdo asada al carbón, picada al momento.", en: "Charcoal-grilled pork chop, chopped to order." },
      desc: { es: "Chuleta de cerdo asada a fuego directo y picada al momento para taco.", en: "Pork chop grilled over direct heat and chopped to order for tacos." },
      ingredients: { es: [["Chuleta de cerdo", "Asada al carbón"], ["Cebolla", "Asada"], ["Tortilla de maíz", "Recién hecha"]], en: [["Pork chop", "Charcoal-grilled"], ["Onion", "Grilled"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>salsa roja</strong> y limón.", en: "With <strong>red salsa</strong> and lime." }
    },
    {
      id: "chorizo", category: "puerco", icon: "🌭", price: 65, diet: ["gf", "keto"],
      tag: { es: "Clásico", en: "Classic" },
      name: { es: "Taco de Chorizo", en: "Chorizo Taco" },
      short: { es: "Chorizo dorado a la parrilla, especiado y jugoso.", en: "Spiced, juicy chorizo crisped on the grill." },
      desc: { es: "Chorizo de cerdo dorado a la parrilla hasta quedar crujiente en las orillas.", en: "Pork chorizo browned on the grill until crispy at the edges." },
      ingredients: { es: [["Chorizo de cerdo", "Especiado"], ["Cebolla y cilantro", "Picados al momento"], ["Tortilla de maíz", "Recién hecha"]], en: [["Pork chorizo", "Spiced"], ["Onion & cilantro", "Freshly chopped"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>salsa verde</strong>.", en: "With <strong>green salsa</strong>." }
    },

    /* ---------- Pollo ---------- */
    {
      id: "pollo", category: "pollo", icon: "🍗", price: 65, diet: ["gf", "keto"],
      tag: { es: "A la parrilla", en: "Grilled" },
      name: { es: "Taco de Pollo a la Parrilla", en: "Grilled Chicken Taco" },
      short: { es: "Pollo marinado y asado a la parrilla.", en: "House-marinated grilled chicken." },
      desc: { es: "Pollo marinado en la casa y asado a la parrilla hasta quedar jugoso y dorado.", en: "House-marinated chicken grilled until juicy and golden." },
      ingredients: { es: [["Pollo", "Marinado en la casa"], ["Parrilla", "Fuego directo"], ["Tortilla de maíz", "Recién hecha"]], en: [["Chicken", "House-marinated"], ["Grill", "Direct heat"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>guacamole</strong> y salsa verde.", en: "With <strong>guacamole</strong> and green salsa." }
    },
    {
      id: "pollo-empanizado", category: "pollo", icon: "🍗", price: 85, diet: [],
      tag: { es: "Empanizado", en: "Breaded" },
      name: { es: "Taco de Pollo Empanizado", en: "Breaded Chicken Taco" },
      short: { es: "Pechuga empanizada, dorada y crujiente.", en: "Breaded chicken breast, golden and crispy." },
      desc: { es: "Pechuga de pollo empanizada y dorada hasta quedar crujiente por fuera y jugosa por dentro.", en: "Chicken breast, breaded and fried until crispy outside and juicy inside." },
      ingredients: { es: [["Pechuga de pollo", "Empanizada"], ["Pan molido", "Para la costra"], ["Tortilla de maíz", "Recién hecha"]], en: [["Chicken breast", "Breaded"], ["Breadcrumbs", "For the crust"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>guacamole</strong> y salsa roja.", en: "With <strong>guacamole</strong> and red salsa." }
    },

    /* ---------- Del mar ---------- */
    {
      id: "gobernador", category: "mar", fav: true, icon: "🐟", price: 75, diet: ["gf", "keto"],
      tag: { es: "Recomendado", en: "Recommended" },
      name: { es: "Taco Gobernador", en: "Gobernador Marlin Taco" },
      short: { es: "Marlin con chile y una costra de queso dorada.", en: "Marlin with chile and a golden, crispy cheese crust." },
      desc: { es: "Un clásico de la costa del Pacífico mexicano: marlin con chile y cebolla sobre una costra de queso dorada y crujiente.", en: "A classic from Mexico's Pacific coast: marlin with chile and onion on a golden, crispy cheese crust." },
      ingredients: { es: [["Marlin", "Preparado al momento"], ["Costra de queso", "Dorada y crujiente"], ["Chile y cebolla", "Salteados"]], en: [["Marlin", "Made to order"], ["Cheese crust", "Golden and crispy"], ["Chile & onion", "Sautéed"]] },
      pairing: { es: "Con <strong>salsa de habanero</strong> y limón.", en: "With <strong>habanero salsa</strong> and lime." }
    },
    {
      id: "pulpo", category: "mar", fav: true, icon: "🐙", price: 115, diet: ["gf", "keto"],
      tag: { es: "Del Pacífico", en: "From the Pacific" },
      name: { es: "Taco de Pulpo", en: "Octopus Taco" },
      short: { es: "Pulpo suave terminado a la parrilla.", en: "Tender octopus finished on the grill." },
      desc: { es: "Pulpo cocido hasta quedar suave y terminado a la parrilla para darle un toque dorado.", en: "Octopus cooked until tender, then finished on the grill for a light char." },
      ingredients: { es: [["Pulpo", "Cocido hasta suavizar"], ["Ajo y chile", "Para el dorado"], ["Tortilla de maíz", "Recién hecha"]], en: [["Octopus", "Cooked until tender"], ["Garlic & chile", "For the sear"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>salsa de habanero</strong> y limón.", en: "With <strong>habanero salsa</strong> and lime." }
    },
    {
      id: "camaron", category: "mar", icon: "🦐", price: 85, diet: ["gf", "keto"],
      tag: { es: "Del mar", en: "Seafood" },
      name: { es: "Taco de Camarón", en: "Shrimp Taco" },
      short: { es: "Camarón a la parrilla, jugoso y sazonado.", en: "Grilled shrimp, juicy and seasoned." },
      desc: { es: "Camarón cocinado a la parrilla al momento, con sazón de la casa.", en: "Shrimp grilled to order, with house seasoning." },
      ingredients: { es: [["Camarón", "A la parrilla"], ["Sazón de la casa", "Ajo y especias"], ["Tortilla de maíz", "Recién hecha"]], en: [["Shrimp", "Grilled"], ["House seasoning", "Garlic and spices"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>salsa verde</strong> y limón.", en: "With <strong>green salsa</strong> and lime." }
    },
    {
      id: "atun", category: "mar", icon: "🐟", price: 95, diet: ["gf", "keto"],
      tag: { es: "Del mar", en: "Seafood" },
      name: { es: "Taco de Atún", en: "Tuna Taco" },
      short: { es: "Atún sellado a la parrilla.", en: "Grill-seared tuna." },
      desc: { es: "Atún sellado al momento para conservarlo jugoso por dentro.", en: "Tuna seared to order so it stays juicy inside." },
      ingredients: { es: [["Atún", "Sellado al momento"], ["Sazón de la casa", "Sal y especias"], ["Tortilla de maíz", "Recién hecha"]], en: [["Tuna", "Seared to order"], ["House seasoning", "Salt and spices"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>guacamole</strong> y limón.", en: "With <strong>guacamole</strong> and lime." }
    },
    {
      id: "mahi", category: "mar", icon: "🐠", price: 90, diet: ["gf", "keto"],
      tag: { es: "Pesca del día", en: "Catch of the day" },
      name: { es: "Taco de Mahi", en: "Mahi-Mahi Taco" },
      short: { es: "Pescado mahi-mahi a la parrilla.", en: "Grilled mahi-mahi." },
      desc: { es: "Filete de mahi-mahi cocinado a la parrilla, de carne firme y sabor suave.", en: "Mahi-mahi fillet cooked on the grill: firm, flaky and mild." },
      ingredients: { es: [["Mahi-mahi", "Filete de pescado"], ["Sazón de la casa", "Ajo y especias"], ["Tortilla de maíz", "Recién hecha"]], en: [["Mahi-mahi", "Fish fillet"], ["House seasoning", "Garlic and spices"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>salsa verde</strong> y limón.", en: "With <strong>green salsa</strong> and lime." }
    },

    /* ---------- Chiles ---------- */
    {
      id: "chile-camaron", category: "chiles", icon: "🌶️", price: 95, diet: ["gf"],
      tag: { es: "Chile", en: "Stuffed chile" },
      name: { es: "Chile de Camarón", en: "Shrimp-Stuffed Chile" },
      short: { es: "Chile güero tatemado relleno de vegetales y camarón.", en: "Fire-roasted güero chile stuffed with veggies and shrimp." },
      desc: { es: "Chile güero tatemado relleno de vegetales y camarón. Se sirve con costra de queso y rajas encima.", en: "Fire-roasted güero chile stuffed with veggies and shrimp, served with a cheese crust and roasted pepper strips on top." },
      ingredients: { es: [["Chile güero", "Tatemado"], ["Relleno", "Vegetales y camarón"], ["Costra de queso", "Encima"], ["Rajas", "Para terminar"]], en: [["Güero chile", "Fire-roasted"], ["Filling", "Veggies and shrimp"], ["Cheese crust", "On top"], ["Rajas", "Roasted pepper strips to finish"]] },
      pairing: { es: "Con <strong>arroz</strong> y salsa de la casa.", en: "With <strong>rice</strong> and house salsa." }
    },
    {
      id: "chile-res", category: "chiles", icon: "🌶️", price: 95, diet: ["gf"],
      tag: { es: "Chile", en: "Stuffed chile" },
      name: { es: "Chile de Res", en: "Beef-Stuffed Chile" },
      short: { es: "Chile güero tatemado relleno de vegetales y res al carbón.", en: "Fire-roasted güero chile stuffed with veggies and charcoal-grilled beef." },
      desc: { es: "Chile güero tatemado relleno de vegetales y res al carbón. Se sirve con costra de queso y rajas encima.", en: "Fire-roasted güero chile stuffed with veggies and charcoal-grilled beef, served with a cheese crust and roasted pepper strips on top." },
      ingredients: { es: [["Chile güero", "Tatemado"], ["Relleno", "Vegetales y res al carbón"], ["Costra de queso", "Encima"], ["Rajas", "Para terminar"]], en: [["Güero chile", "Fire-roasted"], ["Filling", "Veggies and charcoal-grilled beef"], ["Cheese crust", "On top"], ["Rajas", "Roasted pepper strips to finish"]] },
      pairing: { es: "Con <strong>arroz</strong> y salsa de la casa.", en: "With <strong>rice</strong> and house salsa." }
    },
    {
      id: "chile-vegetales", category: "chiles", icon: "🫑", price: 75, diet: ["gf"],
      tag: { es: "Vegetariano", en: "Vegetarian" },
      name: { es: "Chile de Vegetales", en: "Veggie-Stuffed Chile" },
      short: { es: "Chile güero tatemado relleno de vegetales.", en: "Fire-roasted güero chile stuffed with veggies." },
      desc: { es: "Chile güero tatemado relleno de vegetales salteados. Se sirve con costra de queso y rajas encima.", en: "Fire-roasted güero chile stuffed with sautéed veggies, served with a cheese crust and roasted pepper strips on top." },
      ingredients: { es: [["Chile güero", "Tatemado"], ["Relleno", "Vegetales salteados"], ["Costra de queso", "Encima"], ["Rajas", "Para terminar"]], en: [["Güero chile", "Fire-roasted"], ["Filling", "Sautéed veggies"], ["Cheese crust", "On top"], ["Rajas", "Roasted pepper strips to finish"]] },
      pairing: { es: "Con <strong>arroz</strong> y <strong>nopales</strong>.", en: "With <strong>rice</strong> and <strong>nopales</strong>." }
    },

    /* ---------- Vegetarianos ---------- */
    {
      id: "hongos", category: "veggie", fav: true, icon: "🍄", price: 65, diet: ["gf", "vegan", "keto"],
      tag: { es: "Vegetariano", en: "Vegetarian" },
      name: { es: "Taco de Hongos", en: "Mushroom Taco" },
      short: { es: "Portobello y champiñones salteados con chile guajillo, ajo, vino blanco y limón.", en: "Portobello and button mushrooms sautéed with guajillo chile, garlic, white wine and lime." },
      desc: { es: "Una mezcla de portobello y champiñones salteados con chile guajillo, ajo, vino blanco y limón. Eso lo hace la estrella de nuestros tacos vegetarianos.", en: "A mix of portobello and button mushrooms sautéed with guajillo chile, garlic, white wine and lime. It's what makes this the star of our vegetarian tacos." },
      ingredients: { es: [["Portobello y champiñones", "Salteados"], ["Chile guajillo", "Sabor y un toque de picor"], ["Ajo", "Dorado"], ["Vino blanco y limón", "Para terminar"]], en: [["Portobello & button mushrooms", "Sautéed"], ["Guajillo chile", "Flavor and a touch of heat"], ["Garlic", "Golden"], ["White wine & lime", "To finish"]] },
      pairing: { es: "Con <strong>salsa verde</strong> y nopales.", en: "With <strong>green salsa</strong> and nopales." }
    },
    {
      id: "tinga", category: "veggie", icon: "🥕", price: 55, diet: ["gf", "vegan"],
      tag: { es: "Vegano", en: "Vegan" },
      name: { es: "Taco de Tinga", en: "Tinga Taco" },
      short: { es: "Tinga vegetal guisada en chipotle y jitomate.", en: "Plant-based tinga stewed in chipotle and tomato." },
      desc: { es: "Una versión vegetal del clásico mexicano: ahumada, ligeramente dulce y con el picor del chipotle.", en: "A plant-based take on the Mexican classic: smoky, slightly sweet, with chipotle heat." },
      ingredients: { es: [["Zanahoria", "En tiras finas"], ["Chipotle", "Ahumado y picor"], ["Jitomate y cebolla", "Asados"]], en: [["Carrot", "Finely shredded"], ["Chipotle", "Smoke and heat"], ["Tomato & onion", "Roasted"]] },
      pairing: { es: "Con <strong>guacamole</strong>.", en: "With <strong>guacamole</strong>." }
    },
    {
      id: "rajas", category: "veggie", icon: "🫑", price: 65, diet: ["gf"],
      tag: { es: "Vegetariano", en: "Vegetarian" },
      name: { es: "Taco de Rajas", en: "Rajas Taco" },
      short: { es: "Rajas de chile poblano con cebolla.", en: "Poblano pepper strips with onion." },
      desc: { es: "Rajas de chile poblano asado y salteado con cebolla, un clásico de la cocina mexicana.", en: "Roasted poblano strips sautéed with onion, a classic of Mexican home cooking." },
      ingredients: { es: [["Chile poblano", "Asado en rajas"], ["Cebolla", "Salteada"], ["Tortilla de maíz", "Recién hecha"]], en: [["Poblano pepper", "Roasted and sliced"], ["Onion", "Sautéed"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>salsa roja</strong>.", en: "With <strong>red salsa</strong>." }
    },
    {
      id: "vegetales", category: "veggie", icon: "🥦", price: 65, diet: ["gf", "vegan", "keto"],
      tag: { es: "Vegano", en: "Vegan" },
      name: { es: "Taco de Vegetales", en: "Vegetable Taco" },
      short: { es: "Verduras de temporada asadas.", en: "Grilled seasonal vegetables." },
      desc: { es: "Verduras de temporada asadas a la parrilla con sazón de la casa.", en: "Seasonal vegetables grilled with house seasoning." },
      ingredients: { es: [["Verduras", "De temporada"], ["Sazón de la casa", "Sal y especias"], ["Tortilla de maíz", "Recién hecha"]], en: [["Vegetables", "Seasonal"], ["House seasoning", "Salt and spices"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>guacamole</strong> y salsa verde.", en: "With <strong>guacamole</strong> and green salsa." }
    },
    {
      id: "quesadilla-jamaica", category: "veggie", icon: "🌺", price: 65, diet: ["gf"],
      tag: { es: "Original", en: "Something different" },
      name: { es: "Quesadilla de Jamaica", en: "Hibiscus Quesadilla" },
      short: { es: "Quesadilla con flor de jamaica guisada y queso.", en: "Quesadilla with stewed hibiscus flower and cheese." },
      desc: { es: "La flor de jamaica, guisada con especias, se convierte en un relleno sabroso con queso fundido.", en: "Hibiscus flower, stewed with spices, makes a savory filling with melted cheese." },
      ingredients: { es: [["Flor de jamaica", "Guisada con especias"], ["Queso", "Fundido"], ["Tortilla de maíz", "Recién hecha"]], en: [["Hibiscus flower", "Stewed with spices"], ["Cheese", "Melted"], ["Corn tortilla", "Freshly made"]] },
      pairing: { es: "Con <strong>salsa verde</strong>.", en: "With <strong>green salsa</strong>." }
    },

    /* ---------- Extras ---------- */
    {
      id: "queso-fundido", category: "extras", fav: true, icon: "🧀", price: 185, diet: ["gf"],
      tag: { es: "Para compartir", en: "For sharing" },
      name: { es: "Queso Fundido", en: "Queso Fundido" },
      short: { es: "Queso derretido al momento, para compartir con tortillas y totopos.", en: "Hot melted cheese for the table, with tortillas and tortilla chips." },
      desc: { es: "Queso fundido servido caliente al centro de la mesa, con tortillas y totopos. Ideal para acompañar tus tacos.", en: "Melted cheese served bubbling hot for the table, with tortillas and tortilla chips. Perfect with your tacos." },
      ingredients: { es: [["Queso", "De buena fundición"], ["Tortillas", "Recién hechas"], ["Totopos", "Crujientes"], ["Salsa", "De la casa"]], en: [["Cheese", "A great melter"], ["Tortillas", "Freshly made"], ["Tortilla chips", "Crispy"], ["Salsa", "House-made"]] },
      pairing: { es: "Con <strong>chorizo</strong> o tus tacos favoritos.", en: "With <strong>chorizo</strong> or your favorite tacos." }
    },
    {
      id: "guacamole", category: "extras", icon: "🥑", price: 150, diet: ["gf", "vegan", "keto"],
      tag: { es: "Hecho al momento", en: "Made to order" },
      name: { es: "Guacamole", en: "Guacamole" },
      short: { es: "Aguacate machacado con jitomate, cebolla, cilantro y limón.", en: "Mashed avocado with tomato, onion, cilantro and lime." },
      desc: { es: "Guacamole preparado al momento para la mesa.", en: "Guacamole made to order for the table." },
      ingredients: { es: [["Aguacate", "En su punto"], ["Jitomate, cebolla y cilantro", "Picados"], ["Limón y sal", "Al gusto"]], en: [["Avocado", "Perfectly ripe"], ["Tomato, onion & cilantro", "Chopped"], ["Lime & salt", "To taste"]] },
      pairing: { es: "Con cualquier <strong>taco al carbón</strong>.", en: "With any <strong>charcoal-grilled taco</strong>." }
    },
    {
      id: "chicharron-queso", category: "extras", icon: "🧀", price: 165, diet: ["gf", "keto"],
      tag: { es: "Crujiente", en: "Crispy" },
      name: { es: "Chicharrón de Queso", en: "Crispy Cheese Chicharrón" },
      short: { es: "Queso dorado a la parrilla hasta quedar crujiente.", en: "Cheese grilled until crispy." },
      desc: { es: "Queso dorado directamente a la parrilla hasta formar una lámina crujiente.", en: "Cheese browned right on the grill into a thin, crispy crust." },
      ingredients: { es: [["Queso", "Dorado a la parrilla"]], en: [["Cheese", "Grill-browned"]] },
      pairing: { es: "Con <strong>guacamole</strong>.", en: "With <strong>guacamole</strong>." }
    },
    {
      // agregado por el dueño (11 dic 2026)
      id: "pollo-costra", category: "extras", icon: "🍗", price: 120, diet: [],
      tag: { es: "Crujiente", en: "Crispy" },
      name: { es: "Pollo Empanizado con Costra de Queso", en: "Breaded Chicken with Cheese Crust" },
      short: { es: "Pollo empanizado cubierto con una costra de queso dorada.", en: "Breaded chicken topped with a golden cheese crust." },
      desc: { es: "Pollo empanizado y crujiente, cubierto con una costra de queso dorada a la parrilla.", en: "Crispy breaded chicken under a cheese crust browned on the grill." },
      ingredients: { es: [["Pollo", "Empanizado"], ["Queso", "Costra dorada a la parrilla"]], en: [["Chicken", "Breaded"], ["Cheese", "Grill-browned crust"]] },
      pairing: { es: "Con <strong>guacamole</strong> y salsa roja.", en: "With <strong>guacamole</strong> and red salsa." }
    },
    {
      id: "nopales", category: "extras", icon: "🌵", price: 50, diet: ["gf", "vegan", "keto"],
      tag: { es: "Acompañante", en: "Side" },
      name: { es: "Nopales", en: "Nopales" },
      short: { es: "Nopales asados a la parrilla.", en: "Grilled cactus paddles." },
      desc: { es: "Nopales tiernos asados a la parrilla, el acompañante clásico de los tacos al carbón.", en: "Tender cactus paddles off the grill, the classic side for charcoal-grilled tacos." },
      ingredients: { es: [["Nopales", "Tiernos"], ["Sal", "Al gusto"]], en: [["Nopales", "Tender"], ["Salt", "To taste"]] },
      pairing: { es: "Con cualquier <strong>taco de res</strong>.", en: "With any <strong>beef taco</strong>." }
    },
    {
      id: "arroz", category: "extras", icon: "🍚", price: 50, diet: ["gf", "vegan"],
      tag: { es: "Acompañante", en: "Side" },
      name: { es: "Arroz", en: "Rice" },
      short: { es: "Arroz al estilo mexicano.", en: "Mexican-style rice." },
      desc: { es: "Arroz preparado al estilo mexicano para acompañar tus platillos.", en: "Mexican-style rice to go with your dishes." },
      ingredients: { es: [["Arroz", "Dorado y cocido"], ["Jitomate y cebolla", "Base del sabor"]], en: [["Rice", "Toasted, then simmered"], ["Tomato & onion", "The flavor base"]] },
      pairing: { es: "Con los <strong>chiles</strong>.", en: "With any of our <strong>stuffed chiles</strong>." }
    }
  ],

  /* ---------- Eventos: SOLO servicio de catering ----------
     $300 MXN por persona con 6 tacos a elegir. Con alcohol el precio cambia: se cotiza por WhatsApp.
     La página solo da un estimado; el evento se confirma por WhatsApp. */
  quote: {
    pricePerGuest: 300,     // MXN por persona (sin alcohol)
    tacoChoices: 6,         // tacos que elige el cliente
    minGuests: 10,
    maxGuests: 300,
    defaultGuests: 30,
    // Tacos que se pueden elegir: ids del menú. Vacío = todos los platillos que se llaman "Taco …"
    tacoIds: [],
    // WhatsApp para confirmar eventos (52 + 10 dígitos, sin espacios)
    whatsapp: [
      { number: "523221340206", label: "322 134 0206" },
      { number: "525530680645", label: "55 3068 0645" }
    ]
  },

  /* ---------- Galería ----------
     Para usar fotos reales: colócalas en assets/img/ y escribe la ruta en "src"
     (ej. "assets/img/galeria-1.jpg"). Mientras "src" esté vacío se muestra
     una escena ilustrada con la misma atmósfera. */
  gallery: [
    { src: "assets/img/galeria-letrero.webp", pos: "center top", scene: "letrero", size: "wide",
      title: { es: "El letrero", en: "The sign" },
      text: { es: "“El Itacate · Steak Tacos”, la bienvenida en Av. Revolución 2.", en: "“El Itacate · Steak Tacos”, welcoming you at Av. Revolución 2." } },
    { src: "assets/img/galeria-fuego.webp", pos: "35% center", scene: "carbon", size: "tall",
      title: { es: "Fuego de mezquite", en: "Mesquite fire" },
      text: { es: "Las brasas que dan su sabor a cada corte.", en: "The embers behind every cut." } },
    { src: "assets/img/galeria-tacos.webp", scene: "tacos", size: "",
      title: { es: "Tacos", en: "Tacos" },
      text: { es: "Rib eye, arrachera y sirloin, picados a cuchillo.", en: "Rib eye, skirt steak and sirloin, hand-chopped." } },
    { src: "assets/img/galeria-salsas.webp", scene: "salsas", size: "",
      title: { es: "Salsas del día", en: "Salsas of the day" },
      text: { es: "Molcajeteadas cada mañana: el detalle más elogiado.", en: "Ground in the molcajete every morning. Guests rave about them." } },
    // "more" = fotos extra: se ven al abrir la foto, una tras otra
    { src: "assets/img/galeria-margarita-1.webp", pos: "35% 60%", scene: "margarita", size: "",
      more: ["assets/img/galeria-margarita-2.webp", "assets/img/galeria-margarita-3.webp"],
      title: { es: "La margarita", en: "The margarita" },
      text: { es: "Limón recién exprimido y tequila 100% agave.", en: "Fresh-squeezed lime and 100% agave tequila." } },
    { src: "", scene: "calle", size: "wide",
      title: { es: "Noches en Sayulita", en: "Sayulita nights" },
      text: { es: "Papel picado, mesas de madera y la calle llena de vida hasta las 9 p.m.", en: "Papel picado, wooden tables and a buzzing street until 9 p.m." } }
  ],

  /* ---------- Agenda ----------
     Eventos recurrentes: la fecha se calcula sola (próximo día de la semana).
     weekday: 0 = domingo … 6 = sábado · hour: hora de inicio (24 h).
     ⚠️ Son propuestas: confírmalas con el restaurante antes de publicar. */
  /* Sin eventos próximos por ahora: la sección muestra un aviso.
     Para volver a publicar fechas, copia aquí los de "agendaEjemplos" (o agrega nuevos). */
  agenda: [],
  agendaEjemplos: [
    { weekday: 4, hour: 19,
      tag: { es: "Cata", en: "Tasting" },
      title: { es: "Cata de mezcales en la Cava", en: "Mezcal tasting in the Cellar" },
      desc: { es: "Tres mezcales artesanales guiados, cada uno maridado con un taco de la casa.", en: "A guided tasting of three artisanal mezcals, each paired with a house taco." } },
    { weekday: 5, hour: 18,
      tag: { es: "Noche temática", en: "Themed night" },
      title: { es: "Noche de cortes al carbón", en: "Charcoal steak night" },
      desc: { es: "Rib eye, New York y arrachera como protagonistas, directo del mezquite.", en: "Rib eye, New York and skirt steak take center stage, straight off the mesquite." } },
    { weekday: 0, hour: 13,
      tag: { es: "Para compartir", en: "Family-style" },
      title: { es: "Domingo de taquiza familiar", en: "Sunday family taquiza" },
      desc: { es: "Charolas para la mesa, salsas al centro y aguas frescas del día.", en: "Platters for the table, salsas to pass around and the day's aguas frescas." } },
    { weekday: 3, hour: 17,
      tag: { es: "Taller", en: "Workshop" },
      title: { es: "Taller de salsas en molcajete", en: "Molcajete salsa workshop" },
      desc: { es: "Aprende a tatemar chiles y preparar tres salsas de la casa.", en: "Learn to char chiles and make three house salsas." } }
  ],

  /* ---------- Asistente Itacate (Google Gemini) · antes "Sommelier Virtual" ---------- */
  assistant: {
    name: { es: "Asistente Itacate", en: "Itacate Assistant" },
    // Se prueban en orden; si uno está saturado o retirado, salta al siguiente.
    // Primero el más rápido (contesta en ~1 s); los otros quedan de respaldo.
    models: ["gemini-flash-lite-latest", "gemini-flash-latest", "gemini-3.5-flash"],
    // Web publicada: URL de tu proxy seguro (guarda la clave en el servidor, no aquí).
    // En local se usa la clave de config.local.js.
    proxyUrl: "https://itacate-sommelier.mejiatochtli.workers.dev/", // Worker de Cloudflare (guarda la clave)
    greeting: {
      es: "Bienvenido a El Itacate. Soy el Asistente Itacate: le recomiendo tacos y bebidas, le resuelvo dudas del menú, horarios y ubicación, o le ayudo a cotizar un evento. ¿En qué puedo servirle?",
      en: "Welcome to El Itacate! I'm the Itacate Assistant. I can recommend tacos and drinks, answer questions about the menu, hours and location, or help you quote an event. What can I do for you?"
    },
    suggestions: {
      es: ["¿Qué me recomiendas si es mi primera vez?", "¿Qué bebida va con el rib eye?", "Opciones vegetarianas", "¿Qué eventos hay esta semana?", "Quiero cotizar un evento para 40 personas", "¿Dónde están y a qué hora abren?"],
      en: ["First time here. What should I order?", "What drink goes with the rib eye?", "Vegetarian options", "What's happening this week?", "I'd like a quote for a 40-person event", "Where are you, and what are your hours?"]
    }
  }
};

/* ==========================================================
   Textos de la página (ES / EN)
   En el HTML: data-i18n="clave" (contenido), data-i18n-aria="clave"
   (aria-label) y data-i18n-ph="clave" (placeholder).
   {variable} se reemplaza al momento.
   ========================================================== */
const I18N = {
  es: {
    "meta.title": "El Itacate · Taquería de autor en Sayulita",
    "meta.desc": "El Itacate, taquería en el corazón de Sayulita, Nayarit. Tacos al carbón, rib eye, gobernador y guisados de temporada. Abierto todos los días de 1 a 9 p.m.",
    "lang.label": "Idioma", "lang.es": "Español", "lang.en": "English",
    "nav.menu": "Menú", "nav.story": "Historia", "nav.gallery": "Galería", "nav.agenda": "Agenda",
    "nav.events": "Eventos", "nav.visit": "Visítanos", "nav.quote": "Cotizar evento", "aria.navToggle": "Abrir menú",
    "nav.reserve": "Reservar",
    "res.eyebrow": "Reservaciones", "res.title": "Reserva tu mesa",
    "res.lead": "Déjanos tus datos y te confirmamos por WhatsApp. Abrimos todos los días de 1 a 9 p.m.",
    "res.name": "Nombre", "res.namePh": "¿A nombre de quién?", "res.people": "Personas", "res.date": "Fecha",
    "res.today": "Hoy", "res.tomorrow": "Mañana",
    "res.submit": "Enviar reservación por WhatsApp",
    "res.note": "Se abrirá WhatsApp con tu reservación lista: solo presiona enviar. Tu mesa queda confirmada cuando el restaurante te responda.",
    "res.big": "¿Son más de {max} personas? Para grupos grandes usa nuestro <a href=\"#eventos\" data-reserve-close>cotizador de eventos privados</a>.",
    "res.errName": "Escribe tu nombre.", "res.errPeople": "Indica entre 1 y 12 personas.", "res.errDate": "Elige un día de hoy en adelante.",
    "res.time": "Hora", "res.zone": "Zona", "res.past": "ya pasó",
    "res.noTimes": "Sin horarios", "res.noTimesToday": "Por hoy ya no hay horarios disponibles: elige otro día.",
    "res.closedDay": "Ese día ({day}) el restaurante está cerrado. Elige otro día.",
    "res.errClosed": "Ese día está cerrado.", "res.errTime": "Elige una hora.",
    "res.msgIntro": "Hola, me gustaría reservar una mesa en {name}:",
    "res.done": "¡Listo! Abrimos WhatsApp con tu reservación. Si no se abrió, usa el botón de abajo.",
    "res.again": "Abrir WhatsApp de nuevo",

    "hero.lead": "El fuego del carbón, la masa recién hecha y las salsas del día. <br>Taquería de autor en el centro de Sayulita.",
    "hero.rating": "Calificación 4.4 de 5 en Google",
    "hero.reviews": "<strong>4.4</strong> · 973 opiniones en Google",
    "hero.cta1": "Explorar el menú", "hero.cta2": "Cotizar un evento",

    "quotes.aria": "Lo que dicen nuestros comensales",
    "q1": "“Sus platillos muy ricos, súper recomendado el burrito de queso caramelizado.”",
    "q2": "“Rib eye, hongos al ajillo y tinga de zanahoria, 10/10. Las salsas y las aguas del día también muy ricas.”",
    "q3": "“De los mejores tacos que he comido en mi vida… les sugiero el taco gobernador.”",
    "q4": "“Excelente servicio, las porciones son muy generosas y calidad precio de 10.”",
    "q.google": "Opinión en Google",

    "menu.eyebrow": "Menú", "menu.title": "MENÚ",
    "menu.lead": "Toca cualquier platillo para conocer sus ingredientes y con qué acompañarlo.",
    "menu.filters": "Categorías del menú", "menu.more": "Ver ingredientes",
    "modal.trace": "¿Qué lleva?", "modal.technique": "La técnica", "modal.pairing": "Maridaje sugerido:",
    "diet.label": "Preferencias", "diet.clear": "Quitar filtros", "diet.suitable": "Apto para",
    "diet.count": "{n} platillos", "diet.count1": "1 platillo",
    "diet.empty": "Ningún platillo cumple con todos los filtros elegidos. Prueba quitando alguno.",
    "diet.ketoTip": "Keto: disfrútalo sin tortilla.",
    "diet.note": "Guía orientativa según los ingredientes. Si tienes una alergia, confírmalo con nuestro equipo antes de ordenar.",
    "menu.swipe": "Desliza los platillos hacia un lado",
    "menu.prev": "Platillos anteriores", "menu.next": "Más platillos", "menu.bar": "Recorrer platillos",
    "gal.swipe": "Desliza para ver más fotos",

    "story.eyebrow": "Nuestro nombre", "story.title": "¿De dónde viene la palabra itacate?",
    "story.lang": "· náhuatl",
    "story.text1": "<em>Itacate</em> viene del náhuatl <em>itacatl</em>: la comida que se envuelve para llevar en el camino. En México todavía se dice así al taquito envuelto en una servilleta para el viaje, o a lo que te llevas a casa después de una buena comida.",
    "story.text2": "Por eso nos llamamos así: comida honesta, generosa y hecha para compartir, para disfrutar aquí o para llevar contigo.",
    "story.lead": "Cómo una palabra náhuatl, el fuego del carbón y un lugar de Sayulita se convirtieron en “los tacos más chidos” del pueblo.",
    "tl1.time": "El nombre", "tl1.title": "Itacatl",
    "tl1.text": "En náhuatl, el <em>itacate</em> es la comida que se envuelve para llevar en el camino. Esa idea, comida honesta, generosa y hecha para compartir, es la que da nombre a la casa.",
    "tl2.time": "La casa", "tl2.title": "Una cocina liderada por una mujer",
    "tl2.text": "El Itacate es un negocio dirigido por una mujer empresaria, con una cocina que trata cada taco como si fuera para la mesa de la familia.",
    "tl3.time": "El lugar", "tl3.title": "Av. Revolución 2",
    "tl3.text": "En el corazón de Sayulita, entre surfistas, vecinos y viajeros. Un lugar sencillo de mesas de madera donde el humo del carbón anuncia que la cocina ya está encendida.",
    "tl4.time": "La firma", "tl4.title": "Steak Tacos",
    "tl4.text": "Rib eye, arrachera, sirloin y New York al carbón se volvieron la especialidad, junto a los clásicos del mar como el taco gobernador y los guisados vegetarianos.",
    "tl5.time": "La fama", "tl5.title": "“Los tacos más chidos de Sayulita”",
    "tl5.text": "Lo dice el letrero y lo confirman más de 970 opiniones con 4.4 estrellas. En hora pico hay fila, y quienes la hacen coinciden en que vale la pena.",
    "tl6.time": "Cada día · 1 p.m.", "tl6.title": "Se enciende el carbón",
    "tl6.text": "Salsas molcajeteadas por la mañana, masa recién hecha y cortes marinados. A la 1 abrimos la puerta y cada orden se termina al fuego hasta las 9 p.m.",

    "gal.eyebrow": "Galería", "gal.title": "Humo y sal de mar",
    "gal.lead": "Un recorrido por El Itacate. Toca cualquier imagen para verla en pantalla completa.",
    "gal.open": "Ver en pantalla completa: {title}", "lb.aria": "Galería en pantalla completa",
    "lb.prev": "Imagen anterior", "lb.next": "Imagen siguiente", "aria.close": "Cerrar",
    "mg.photo": "{name}: foto {i} de {n}", "mg.video": "{name}: video {i} de {n}", "mg.videoTag": "Video",
    "mg.prev": "Foto anterior", "mg.next": "Foto siguiente",

    "agenda.eyebrow": "Agenda", "agenda.title": "Próximas noches en El Itacate",
    "agenda.lead": "Catas, noches temáticas y talleres en El Itacate.",
    "agenda.book": "Apartar lugar",
    "agenda.empty": "Por el momento no hay eventos próximos.",
    "agenda.emptySub": "Escríbenos por WhatsApp y te avisamos cuando anunciemos nuevas fechas.",
    "agenda.emptyCta": "Avísame por WhatsApp",
    "agenda.emptyMsg": "Hola {name}, me gustaría enterarme cuando tengan nuevos eventos.",
    "agenda.msg": "Hola {name}, quisiera apartar lugar para \"{event}\" el {when}",

    "quote.eyebrow": "Catering para eventos", "quote.title": "Tu celebración, a fuego de carbón",
    "quote.lead": "Cumpleaños, bodas, despedidas o reuniones de empresa: llevamos nuestro catering de tacos a tu evento. <strong>$300 por persona con 6 tacos a elegir.</strong> Arma tu cotización en un minuto.",
    "quote.s1": "Número de invitados", "quote.s2": "Elige tus 6 tacos", "quote.s3": "¿Habrá bebidas con alcohol?",
    "quote.s4": "Fecha y lugar", "quote.date": "Fecha", "quote.place": "Lugar del evento", "quote.placePh": "Ej. salón, casa o playa en Sayulita",
    "quote.less": "Menos invitados", "quote.more": "Más invitados", "quote.guests": "Invitados",
    "quote.guestHint": "De {min} a {max} invitados. ¿Son más? Escríbenos por WhatsApp.",
    "quote.perGuest": "{v} por persona",
    "quote.tacoCount": "Llevas {k} de {n}. Toca los tacos que quieres en tu evento.",
    "quote.tacoFull": "¡Listo, ya elegiste tus {n} tacos! Para cambiar uno, primero quita otro.",
    "quote.noAlc": "Sin alcohol", "quote.noAlcMeta": "Catering de tacos",
    "quote.alc": "Con alcohol", "quote.alcMeta": "El precio cambia según las bebidas", "quote.alcPrice": "Se cotiza por WhatsApp",
    "quote.lineCatering": "Catering · {n} invitados", "quote.lineAlcohol": "Bebidas con alcohol", "quote.tbq": "Por cotizar",
    "quote.lineTacos": "Tacos ({k}/{n})", "quote.plusAlcohol": "+ bebidas con alcohol (por cotizar)",
    "sum.eyebrow": "Tu cotización",
    "sum.notice": "<strong>Esto es solo una cotización.</strong> Tu evento queda confirmado al 100% solo cuando lo confirmas con nosotros por WhatsApp.",
    "sum.sendTo": "Envíanos tu cotización por WhatsApp a cualquiera de estos números:",
    "sum.note": "Precios en pesos mexicanos (MXN).",
    "wa.intro": "Hola {name}, me gustaría cotizar el servicio de catering para un evento:", "wa.guests": "Invitados",
    "wa.tacos": "Tacos", "wa.alcohol": "Bebidas con alcohol", "wa.yes": "Sí", "wa.no": "No", "wa.place": "Lugar",
    "wa.alcTbq": "+ alcohol por cotizar",
    "wa.date": "Fecha", "wa.tbd": "por definir", "wa.estimate": "Estimado en la web",

    "visit.eyebrow": "Visítanos", "visit.title": "En el corazón de Sayulita", "visit.directions": "Cómo llegar",
    "visit.hours": "Horario", "visit.note": "Los horarios pueden variar en días festivos.",
    "visit.closed": "Cerrado", "visit.today": "hoy",
    "status.closingSoon": "Abierto · cierra pronto ({t})", "status.open": "Abierto ahora · hasta {until}",
    "status.closedToday": "Cerrado · abrimos hoy {at}", "status.closedTomorrow": "Cerrado · abrimos mañana {at}",

    "footer.line": "Taquería · Sayulita, Nayarit · Abierto diario de 1 a 9 p.m.",
    "footer.rights": "Todos los derechos reservados.",

    "som.open": "Abrir {name}", "som.sub": "El Itacate · Sayulita", "som.ph": "Pregunte lo que quiera de El Itacate…",
    "som.input": "Escriba su pregunta", "som.send": "Enviar", "som.typing": "Escribiendo",
    "som.dish": "Ver {name}", "som.quote": "✨ Preparar mi cotización", "som.wa": "💬 Escribir por WhatsApp",
    "off.event": "Con gusto le ayudo con su evento. Ofrecemos **catering de tacos a $300 por persona**, con 6 tacos a elegir (con alcohol el precio cambia y se cotiza por WhatsApp). En la sección **Eventos** puede armar su cotización y enviarla; el evento se confirma por WhatsApp.\n[[COTIZAR:30]]\n[[WHATSAPP]]",
    "off.hours": "Le esperamos en **Av. Revolución 2, en el centro de Sayulita**, todos los días de **1 a 9 p.m.**\n[[WHATSAPP]]",
    "off.veggie": "Para una experiencia vegetal le recomiendo el **Taco de Hongos** y nuestro **Taco de Tinga**.\n[[PLATILLO:hongos]]\n[[PLATILLO:tinga]]",
    "off.default": "En este momento no puedo conectarme, pero le recomiendo empezar por el **Taco de Rib Eye** y el **Taco Gobernador**, los favoritos de la casa. Para cualquier otra duda, escríbanos.\n[[PLATILLO:ribeye]]\n[[WHATSAPP]]"
  },

  en: {
    "meta.title": "El Itacate · Chef-driven taquería in Sayulita",
    "meta.desc": "El Itacate, a taquería in the heart of Sayulita, Nayarit. Charcoal-grilled tacos, rib eye, gobernador marlin tacos and seasonal guisados. Open daily, 1 to 9 p.m.",
    "lang.label": "Language", "lang.es": "Español", "lang.en": "English",
    "nav.menu": "Menu", "nav.story": "Our Story", "nav.gallery": "Gallery", "nav.agenda": "What's On",
    "nav.events": "Events", "nav.visit": "Visit Us", "nav.quote": "Plan an event", "aria.navToggle": "Open menu",
    "nav.reserve": "Book a table",
    "res.eyebrow": "Reservations", "res.title": "Reserve a table",
    "res.lead": "Send us your details and we'll confirm on WhatsApp. We're open daily, 1 to 9 p.m.",
    "res.name": "Name", "res.namePh": "Name for the reservation", "res.people": "Party size", "res.date": "Date",
    "res.today": "Today", "res.tomorrow": "Tomorrow",
    "res.submit": "Send request on WhatsApp",
    "res.note": "WhatsApp will open with your request ready to go. Just hit send! Your table is confirmed once we reply.",
    "res.big": "Party of more than {max}? For large groups, try our <a href=\"#eventos\" data-reserve-close>private event planner</a>.",
    "res.errName": "Please enter your name.", "res.errPeople": "Party size must be between 1 and 12.", "res.errDate": "Please choose today or a later date.",
    "res.time": "Time", "res.zone": "Seating", "res.past": "passed",
    "res.noTimes": "No times available", "res.noTimesToday": "No more times available today. Please choose another day.",
    "res.closedDay": "We're closed on that day ({day}). Please choose another day.",
    "res.errClosed": "We're closed that day.", "res.errTime": "Please choose a time.",
    "res.msgIntro": "Hi! I'd like to reserve a table at {name}:",
    "res.done": "Almost done! WhatsApp should now be open with your request. If it didn't open, use the button below.",
    "res.again": "Open WhatsApp again",

    "hero.lead": "Live charcoal, fresh masa and salsas made daily. <br>A chef-driven taquería in the heart of Sayulita.",
    "hero.rating": "Rated 4.4 out of 5 on Google",
    "hero.reviews": "<strong>4.4</strong> · 973 Google reviews",
    "hero.cta1": "See the menu", "hero.cta2": "Plan an event",

    "quotes.aria": "What our guests say",
    "q1": "“Really tasty food. Highly recommend the caramelized cheese burrito.”",
    "q2": "“Rib eye, garlic mushrooms and carrot tinga: 10/10. The salsas and aguas frescas were great too.”",
    "q3": "“Some of the best tacos I've ever had… get the gobernador taco.”",
    "q4": "“Excellent service, really generous portions and amazing value for the money.”",
    "q.google": "Google review (translated)",

    "menu.eyebrow": "Menu", "menu.title": "MENU",
    "menu.lead": "Tap any dish to see what's in it and what goes well with it.",
    "menu.filters": "Menu categories", "menu.more": "See ingredients",
    "modal.trace": "What's in it", "modal.technique": "How it's made", "modal.pairing": "Goes great with",
    "diet.label": "Dietary needs", "diet.clear": "Clear filters", "diet.suitable": "Suitable for",
    "diet.count": "{n} dishes", "diet.count1": "1 dish",
    "diet.empty": "No dish matches all the selected filters. Try removing one.",
    "diet.ketoTip": "Keto: enjoy it without the tortilla.",
    "diet.note": "A general guide based on ingredients. If you have an allergy, please check with our staff before ordering.",
    "menu.swipe": "Swipe sideways to see the dishes",
    "menu.prev": "Previous dishes", "menu.next": "More dishes", "menu.bar": "Browse dishes",
    "gal.swipe": "Swipe to see more photos",

    "story.eyebrow": "Our name", "story.title": "Where does the word itacate come from?",
    "story.lang": "· Nahuatl",
    "story.text1": "<em>Itacate</em> comes from the Nahuatl word <em>itacatl</em>: food wrapped up for the road. In Mexico, people still use it for a taco wrapped in a napkin for the trip, or for the leftovers you take home after a good meal.",
    "story.text2": "That's why we chose the name: honest, generous food made for sharing, whether you enjoy it here or take it with you.",
    "story.lead": "How a Nahuatl word, charcoal fire and a little spot in Sayulita became the town's “coolest tacos.”",
    "tl1.time": "The name", "tl1.title": "Itacatl",
    "tl1.text": "In Nahuatl, an <em>itacate</em> is the food you wrap up to take on the road. That idea, honest, generous food made for sharing, is what gives the house its name.",
    "tl2.time": "The house", "tl2.title": "A kitchen led by a woman",
    "tl2.text": "El Itacate is woman-owned and run, with a kitchen that treats every taco like it's headed for the family table.",
    "tl3.time": "The place", "tl3.title": "Av. Revolución 2",
    "tl3.text": "In the heart of Sayulita, among surfers, locals and travelers. A no-frills spot with wooden tables, where the smell of charcoal smoke tells you the kitchen is fired up.",
    "tl4.time": "The signature", "tl4.title": "Steak Tacos",
    "tl4.text": "Charcoal-grilled rib eye, skirt steak, sirloin and New York became the specialty, alongside seafood classics like the gobernador taco and vegetarian stews.",
    "tl5.time": "The reputation", "tl5.title": "“The coolest tacos in Sayulita”",
    "tl5.text": "The sign says so, and more than 970 reviews averaging 4.4 stars agree. There's a line at peak hours, and everyone who waits says it's worth it.",
    "tl6.time": "Every day · 1 p.m.", "tl6.title": "The charcoal is lit",
    "tl6.text": "Salsas ground in the molcajete in the morning, fresh masa and marinated cuts. At 1 p.m. we open the doors, and every order is finished over the fire until 9 p.m.",

    "gal.eyebrow": "Gallery", "gal.title": "Smoke and sea salt",
    "gal.lead": "Take a look around El Itacate. Tap any photo to see it full screen.",
    "gal.open": "View full screen: {title}", "lb.aria": "Full-screen gallery",
    "lb.prev": "Previous image", "lb.next": "Next image", "aria.close": "Close",
    "mg.photo": "{name}: photo {i} of {n}", "mg.video": "{name}: video {i} of {n}", "mg.videoTag": "Video",
    "mg.prev": "Previous photo", "mg.next": "Next photo",

    "agenda.eyebrow": "What's on", "agenda.title": "Upcoming nights at El Itacate",
    "agenda.lead": "Tastings, themed nights and workshops at El Itacate.",
    "agenda.book": "Save my spot",
    "agenda.empty": "No upcoming events right now.",
    "agenda.emptySub": "Message us on WhatsApp and we'll let you know when we announce new dates.",
    "agenda.emptyCta": "Keep me posted on WhatsApp",
    "agenda.emptyMsg": "Hi {name}! I'd love to hear about your upcoming events.",
    "agenda.msg": "Hi {name}, I'd like to save a spot for \"{event}\" on {when}",

    "quote.eyebrow": "Event catering", "quote.title": "Celebrate over a charcoal fire",
    "quote.lead": "Birthdays, weddings, send-offs or company parties: we bring our taco catering to you. <strong>MX$300 per person, with your pick of 6 tacos.</strong> Put your quote together in a minute.",
    "quote.s1": "Number of guests", "quote.s2": "Pick your 6 tacos", "quote.s3": "Will there be alcohol?",
    "quote.s4": "Date & location", "quote.date": "Date", "quote.place": "Event location", "quote.placePh": "e.g. a venue, home or beach in Sayulita",
    "quote.less": "Fewer guests", "quote.more": "More guests", "quote.guests": "Guests",
    "quote.guestHint": "{min} to {max} guests. Got more? Message us on WhatsApp.",
    "quote.perGuest": "{v} per person",
    "quote.tacoCount": "{k} of {n} picked. Tap the tacos you want at your event.",
    "quote.tacoFull": "You're all set with {n} tacos! To swap one, unselect another first.",
    "quote.noAlc": "No alcohol", "quote.noAlcMeta": "Taco catering",
    "quote.alc": "With alcohol", "quote.alcMeta": "Price depends on the drinks", "quote.alcPrice": "Quoted on WhatsApp",
    "quote.lineCatering": "Catering · {n} guests", "quote.lineAlcohol": "Alcoholic drinks", "quote.tbq": "To be quoted",
    "quote.lineTacos": "Tacos ({k}/{n})", "quote.plusAlcohol": "+ alcoholic drinks (to be quoted)",
    "sum.eyebrow": "Your quote",
    "sum.notice": "<strong>This is just an estimate.</strong> Your event is only 100% confirmed once you confirm it with us on WhatsApp.",
    "sum.sendTo": "Send us your quote on WhatsApp at either of these numbers:",
    "sum.note": "Prices in Mexican pesos (MXN).",
    "wa.intro": "Hi {name}, I'd like a quote for taco catering at my event:", "wa.guests": "Guests",
    "wa.tacos": "Tacos", "wa.alcohol": "Alcoholic drinks", "wa.yes": "Yes", "wa.no": "No", "wa.place": "Location",
    "wa.alcTbq": "+ alcohol to be quoted",
    "wa.date": "Date", "wa.tbd": "TBD", "wa.estimate": "Website estimate",

    "visit.eyebrow": "Visit us", "visit.title": "In the heart of Sayulita", "visit.directions": "Get directions",
    "visit.hours": "Hours", "visit.note": "Hours may vary on holidays.",
    "visit.closed": "Closed", "visit.today": "today",
    "status.closingSoon": "Open · closing soon ({t})", "status.open": "Open now · {until}",
    "status.closedToday": "Closed · opens today {at}", "status.closedTomorrow": "Closed · opens tomorrow {at}",

    "footer.line": "Taquería · Sayulita, Nayarit · Open daily from 1 to 9 p.m.",
    "footer.rights": "All rights reserved.",

    "som.open": "Open {name}", "som.sub": "El Itacate · Sayulita", "som.ph": "Ask anything about El Itacate…",
    "som.input": "Type your question", "som.send": "Send", "som.typing": "Typing",
    "som.dish": "See {name}", "som.quote": "✨ Build my quote", "som.wa": "💬 Message us on WhatsApp",
    "off.event": "I'd be happy to help with your event! We offer **taco catering at MX$300 per person**, with your pick of 6 tacos (with alcohol the price changes and is quoted on WhatsApp). In the **Events** section you can put your quote together and send it to us; your event is confirmed on WhatsApp.\n[[COTIZAR:30]]\n[[WHATSAPP]]",
    "off.hours": "You'll find us at **Av. Revolución 2, in downtown Sayulita**, open every day from **1 to 9 p.m.** Hope to see you soon!\n[[WHATSAPP]]",
    "off.veggie": "For a plant-based meal, I'd go with the **Mushroom Taco** and our **Tinga Taco**.\n[[PLATILLO:hongos]]\n[[PLATILLO:tinga]]",
    "off.default": "I'm having trouble connecting right now, but you can't go wrong with the **Rib Eye Taco** and the **Gobernador Marlin Taco**, two house favorites. For anything else, just message us.\n[[PLATILLO:ribeye]]\n[[WHATSAPP]]"
  }
};

/* ==========================================================
   Idioma y utilidades
   ========================================================== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const LANG_KEY = "itacate-lang";
let LANG = (() => {
  try { const saved = localStorage.getItem(LANG_KEY); if (saved === "es" || saved === "en") return saved; } catch (e) { /* sin almacenamiento */ }
  return (navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es";
})();

/* tr(): elige el idioma de un texto bilingüe { es, en } */
const tr = v => (v && typeof v === "object" && !Array.isArray(v) && ("es" in v || "en" in v)) ? (v[LANG] ?? v.es) : v;
/* t(): texto de la página por clave, con {variables} */
const t = (key, vars) => {
  let s = I18N[LANG][key] ?? I18N.es[key] ?? key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  return s;
};
const locale = () => (LANG === "en" ? "en-US" : "es-MX");
const money = n => new Intl.NumberFormat(locale(), { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(n);
const fmtHour = h => {
  const hh = h % 12 || 12;
  return LANG === "en" ? `${hh} ${h >= 12 ? "PM" : "AM"}` : `${hh} ${h >= 12 ? "p.m." : "a.m."}`;
};

/* Los elementos que se vuelven a pintar al cambiar de idioma ya deben verse */
let firstPaint = true;
const revealCls = () => (firstPaint ? "reveal" : "reveal is-visible");

/* ==========================================================
   Selector de idioma
   ========================================================== */
const FLAGS = {
  es: `<svg viewBox="0 0 18 12" aria-hidden="true"><rect width="6" height="12" fill="#006847"/><rect x="6" width="6" height="12" fill="#fff"/><rect x="12" width="6" height="12" fill="#ce1126"/><circle cx="9" cy="6" r="1.5" fill="#8c6a2f"/></svg>`,
  en: `<svg viewBox="0 0 19 10" aria-hidden="true"><rect width="19" height="10" fill="#fff"/>${[0, 2, 4, 6, 8, 10, 12].map(i => `<rect y="${(i * 10 / 13).toFixed(3)}" width="19" height="${(10 / 13).toFixed(3)}" fill="#b22234"/>`).join("")}<rect width="7.6" height="5.385" fill="#3c3b6e"/></svg>`
};

function initLangSwitch() {
  const box = $("#langSwitch");
  box.innerHTML = ["es", "en"].map(l =>
    `<button type="button" class="lang__btn" data-lang="${l}" lang="${l}" aria-pressed="false" title="${I18N[l]["lang." + l]}">${FLAGS[l]}<span>${l.toUpperCase()}</span></button>`
  ).join("");
  box.addEventListener("click", e => {
    const b = e.target.closest("[data-lang]");
    if (b && b.dataset.lang !== LANG) setLang(b.dataset.lang);
  });
}

function setLang(lang) {
  LANG = lang;
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* sin almacenamiento */ }
  applyLang();
}

/* Cambia todos los textos de la página sin recargar */
function applyLang() {
  document.documentElement.lang = LANG;
  document.title = t("meta.title");
  $('meta[name="description"]')?.setAttribute("content", t("meta.desc"));

  $$("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-i18n-ph]").forEach(el => el.setAttribute("placeholder", t(el.dataset.i18nPh)));

  $$(".lang__btn").forEach(b => {
    const on = b.dataset.lang === LANG;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", on);
  });
  $("#langSwitch").setAttribute("aria-label", t("lang.label"));

  renderHours();
  renderMenu();
  refreshOpenDish();
  renderQuoter();
  renderGallery();
  renderAgenda();
  window.dispatchEvent(new CustomEvent("itacate:lang", { detail: LANG }));
}

/* ==========================================================
   Navegación
   ========================================================== */
function initNav() {
  const nav = $("#nav"), toggle = $("#navToggle"), links = $("#navLinks");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
    document.body.classList.toggle("modal-open", open);
  });
  $$("a", links).forEach(a => a.addEventListener("click", () => {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("modal-open");
  }));
}

/* ==========================================================
   Horario y estado "abierto ahora"
   ========================================================== */
function nowInRestaurant() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: CONFIG.restaurant.timezone, weekday: "short", hour: "numeric", minute: "numeric", hour12: false
  }).formatToParts(new Date());
  const get = k => parts.find(p => p.type === k)?.value;
  const days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return { day: days[get("weekday")], hour: (+get("hour") % 24) + (+get("minute")) / 60 };
}

/* "a la 1 p.m." / "a las 9 p.m." · "at 1 PM" · "until 9 PM" */
const atHour = h => (LANG === "en" ? "at " : (h % 12 === 1 ? "a la " : "a las ")) + fmtHour(h);
const untilHour = h => (LANG === "en" ? "until " : (h % 12 === 1 ? "la " : "las ")) + fmtHour(h);

function renderHours() {
  const { day, hour } = nowInRestaurant();
  const order = [1, 2, 3, 4, 5, 6, 0];
  const base = new Date(2024, 0, 7); // domingo
  const dayName = d => {
    const dt = new Date(base); dt.setDate(base.getDate() + d);
    const n = dt.toLocaleDateString(locale(), { weekday: "long" });
    return n.charAt(0).toUpperCase() + n.slice(1);
  };

  $("#hoursList").innerHTML = order.map(d => {
    const h = CONFIG.restaurant.hours[d];
    const today = d === day;
    return `<li class="${today ? "is-today" : ""}"><span${today ? ` data-today="${esc(t("visit.today"))}"` : ""}>${dayName(d)}</span><span>${h ? `${fmtHour(h[0])} – ${fmtHour(h[1])}` : t("visit.closed")}</span></li>`;
  }).join("");

  const status = $("#openStatus");
  const today = CONFIG.restaurant.hours[day];
  if (today && hour >= today[0] && hour < today[1]) {
    status.textContent = today[1] - hour <= 1 ? t("status.closingSoon", { t: fmtHour(today[1]) }) : t("status.open", { until: untilHour(today[1]) });
    status.style.setProperty("--dot", "#7fbf6a");
  } else {
    const tomorrow = CONFIG.restaurant.hours[(day + 1) % 7] || [13];
    status.textContent = today && hour < today[0]
      ? t("status.closedToday", { at: atHour(today[0]) })
      : t("status.closedTomorrow", { at: atHour(tomorrow[0]) });
    status.style.setProperty("--dot", "#c2552d");
  }
}

/* ==========================================================
   Menú didáctico
   ========================================================== */
/* Fotos y videos de cada platillo (tomados del Instagram del restaurante, en assets/menu).
   El primero es la foto de la tarjeta; al abrir el platillo se ven todos en una galería.
   Para agregar más: pon el archivo en assets/menu y súmalo a la lista del platillo. */
// pos (opcional) = qué parte de la foto se ve en la tarjeta del menú, ej. "30% 20%" (izquierda-arriba)
const MI = (n, pos) => ({ type: "img", src: `assets/menu/${n}.webp`, pos });
const MV = (n, pos) => ({ type: "video", src: `assets/menu/${n}.mp4`, poster: `assets/menu/${n}.webp`, pos });
// Chiles: sin fotos por ahora (las 3 que había eran las mismas para los 3 chiles). Cuando el dueño
// mande una foto de cada chile servido, agregar aquí, ej. "chile-camaron": [MI("chile-camaron-1")],
// Las fotos anteriores (chiles-1, -2, -3) siguen guardadas en assets/menu por si se quieren usar.
const MENU_MEDIA = {
  "itacate":            [MI("itacate-6", "72% 55%"), MV("itacate-v1"), MI("itacate-8"), MI("itacate-7"), MV("itacate-v8"), MI("itacate-9"), MI("itacate-4"), MV("itacate-v2"), MI("itacate-10"), MI("itacate-11"), MI("itacate-5"), MV("itacate-v3")],
  "ribeye":             [MI("ribeye-1"), MV("ribeye-v1")],
  "sirloin":            [MI("sirloin-1")],
  "papas":              [MI("papas-1", "50% 70%")],
  "arrachera":          [MI("arrachera-1"), MI("arrachera-2"), MI("arrachera-3"), MI("arrachera-4")],
  "alambre":            [MI("alambre-2"), MI("alambre-1")],
  "suadero":            [MI("suadero-1"), MI("suadero-2")],
  "birria":             [MI("birria-1", "55% 60%"), MI("birria-2"), MV("birria-v1")],
  "chorizo":            [MI("chorizo-1", "50% 45%"), MI("chorizo-2")],
  "adobada":            [MI("adobada-1")],
  "carnitas":           [MI("carnitas-1", "50% 75%")],
  "chuleta":            [MI("chuleta-1")],
  "pollo":              [MI("pollo-1")],
  "pollo-empanizado":   [MI("pollo-empanizado-1")],
  "hongos":             [MI("hongos-1"), MI("hongos-2"), MI("hongos-3")],
  "tinga":              [MI("tinga-1", "25% 15%"), MI("tinga-2")],
  "gobernador":         [MV("gobernador-v1")],
  "mahi":               [MI("mahi-1")],
  "atun":               [MI("atun-1", "50% 25%")],
  "camaron":            [MI("camaron-1")],
  "pulpo":              [MI("pulpo-3"), MI("pulpo-1"), MV("pulpo-v2"), MI("pulpo-4")],
  "rajas":              [MI("rajas-1"), MV("rajas-v3"), MI("rajas-2")],
  "vegetales":          [MI("vegetales-2")],
  "quesadilla-jamaica": [MI("quesadilla-jamaica-1"), MI("quesadilla-jamaica-2"), MI("quesadilla-jamaica-4"), MI("quesadilla-jamaica-3"), MI("quesadilla-jamaica-5")],
  "queso-fundido":      [MI("queso-fundido-2"), MI("queso-fundido-3")],
  "guacamole":          [MI("guacamole-3"), MI("guacamole-2"), MI("guacamole-1"), MI("guacamole-4"), MI("guacamole-5"), MI("guacamole-6")],
  "chicharron-queso":   [MV("chicharron-queso-v3")],
  "nopales":            [MI("nopales-1", "50% 85%"), MI("nopales-2")],
  "arroz":              [MI("arroz-1", "20% 80%")],
  "pollo-costra":       [MI("pollo-costra-1")]
};
const dishMedia = d => MENU_MEDIA[d.id] || [];
const dishCover = d => { const m = dishMedia(d)[0]; return m ? (m.poster || m.src) : ""; };

let currentFilter = "favoritos"; // el menú abre en "Preferidos de la casa"

function renderMenu() {
  const grid = $("#menuGrid"), filters = $("#menuFilters");

  filters.innerHTML = CONFIG.categories.map(c => {
    const on = c.id === currentFilter;
    return `<button class="filter${on ? " is-active" : ""}" role="tab" aria-selected="${on}" data-filter="${c.id}">${esc(tr(c.label))}</button>`;
  }).join("") +
    // en celular los apartados se eligen con una lista desplegable (caben todos y funciona con dedo o ratón)
    `<label class="filter-select"><span class="filter-select__label">${esc(tr({ es: "Apartado", en: "Section" }))}</span>` +
    `<select id="menuSelect" aria-label="${esc(t("menu.filters"))}">${CONFIG.categories.map(c =>
      `<option value="${c.id}"${c.id === currentFilter ? " selected" : ""}>${esc(tr(c.label))}</option>`).join("")}</select></label>`;

  $("#dietFilters").innerHTML =
    `<span class="diets__label">${t("diet.label")}</span>` +
    CONFIG.diets.map(dt => {
      const on = activeDiets.has(dt.id);
      return `<button type="button" class="diet${on ? " is-active" : ""}" data-diet="${dt.id}" aria-pressed="${on}"><span class="diet__badge diet__badge--${dt.id}" aria-hidden="true">${dt.short}</span>${esc(tr(dt.label))}</button>`;
    }).join("") +
    `<button type="button" class="diet diet--clear" data-diet="clear"${activeDiets.size ? "" : " hidden"}>${t("diet.clear")}</button>`;

  grid.innerHTML = CONFIG.menu.map(d => `
    <button class="dish ${revealCls()}${dishVisible(d) ? "" : " is-hidden"}" data-id="${d.id}" data-category="${d.category}" aria-haspopup="dialog">
      <div class="dish__art art--${d.category}">
        <span class="dish__tag">${esc(tr(d.tag))}</span>
        ${dishCover(d)
          ? `<span class="dish__icon dish__icon--photo" aria-hidden="true"><img src="${dishCover(d)}" alt="" loading="lazy" decoding="async"${dishMedia(d)[0].pos ? ` style="object-position:${dishMedia(d)[0].pos}"` : ""}></span>` +
            (dishMedia(d).length > 1 ? `<span class="dish__shots" aria-hidden="true">${dishMedia(d).some(m => m.type === "video") ? "▶ " : ""}${dishMedia(d).length}</span>` : "")
          : `<span class="dish__icon" aria-hidden="true">${d.icon}</span>`}
        ${dietBadges(d)}
      </div>
      <div class="dish__body">
        <div class="dish__top">
          <h3 class="dish__name">${esc(tr(d.name))}</h3>
          ${d.price ? `<span class="dish__price">${money(d.price)}</span>` : ""}
        </div>
        <p class="dish__desc">${esc(tr(d.short))}</p>
        <span class="dish__more">${t("menu.more")}</span>
      </div>
    </button>`).join("");
  updateMenuCount();
}

/* Preferencias alimentarias activas (se combinan: Vegano + Sin gluten = ambos) */
const activeDiets = new Set();
const dishVisible = d =>
  (currentFilter === "favoritos" ? !!d.fav : d.category === currentFilter) && [...activeDiets].every(x => d.diet.includes(x));
const dietBadges = d => d.diet.length
  ? `<span class="dish__diets">${d.diet.map(id => {
      const dt = CONFIG.diets.find(x => x.id === id);
      return `<span class="diet__badge diet__badge--${id}" title="${esc(tr(dt.label))}">${dt.short}</span>`;
    }).join("")}</span>`
  : "";

function updateMenuCount() {
  const n = CONFIG.menu.filter(dishVisible).length;
  const empty = $("#menuEmpty");
  empty.hidden = n > 0;
  empty.textContent = t("diet.empty");
  $("#menuCount").textContent = t(n === 1 ? "diet.count1" : "diet.count", { n });
}

/* Filtrado con animación: las tarjetas salen (fade + escala) y las nuevas entran en cascada */
let filterTimer = null;
function applyMenuFilter() {
  const cards = $$(".dish", $("#menuGrid"));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const byId = c => CONFIG.menu.find(d => d.id === c.dataset.id);
  clearTimeout(filterTimer);
  const leaving = cards.filter(c => !c.classList.contains("is-hidden") && !dishVisible(byId(c)));
  leaving.forEach(c => c.classList.add("is-leaving"));
  filterTimer = setTimeout(() => {
    let i = 0;
    cards.forEach(c => {
      const show = dishVisible(byId(c));
      const wasHidden = c.classList.contains("is-hidden");
      c.classList.remove("is-leaving");
      c.classList.toggle("is-hidden", !show);
      if (show && wasHidden && !reduce) {
        c.style.setProperty("--delay", `${i * 60}ms`);
        c.classList.add("is-entering");
        void c.offsetWidth;
        requestAnimationFrame(() => c.classList.remove("is-entering"));
      }
      if (show) i++;
    });
    updateMenuCount();
  }, leaving.length && !reduce ? 280 : 0);
  $$("#dietFilters [data-diet]").forEach(b => {
    if (b.dataset.diet === "clear") { b.hidden = !activeDiets.size; return; }
    const on = activeDiets.has(b.dataset.diet);
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", on);
  });
}

function initMenu() {
  const grid = $("#menuGrid"), filters = $("#menuFilters");
  filters.addEventListener("click", e => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    currentFilter = btn.dataset.filter;
    $$(".filter", filters).forEach(b => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-selected", b === btn); });
    const sel = $("#menuSelect"); if (sel) sel.value = currentFilter;
    applyMenuFilter();
  });
  // lista desplegable (celular): mismo efecto que tocar un botón
  filters.addEventListener("change", e => {
    if (e.target.id !== "menuSelect") return;
    $(`.filter[data-filter="${e.target.value}"]`, filters)?.click();
  });
  $("#dietFilters").addEventListener("click", e => {
    const b = e.target.closest("[data-diet]");
    if (!b) return;
    const id = b.dataset.diet;
    if (id === "clear") activeDiets.clear();
    else if (activeDiets.has(id)) activeDiets.delete(id);
    else activeDiets.add(id);
    applyMenuFilter();
  });
  grid.addEventListener("click", e => {
    const card = e.target.closest(".dish");
    if (card) openDish(card.dataset.id, card);
  });
}

let lastFocus = null, openDishId = null;

function fillDish(d) {
  const cat = CONFIG.categories.find(c => c.id === d.category);
  $("#modalArt").className = `modal__art art--${d.category}`;
  $("#modalArt").textContent = d.icon;
  fillGallery(d);
  $("#modalCategory").textContent = `${cat ? tr(cat.label) : ""}${d.price ? " · " + money(d.price) : ""}`;
  $("#modalTitle").textContent = tr(d.name);
  $("#modalDesc").textContent = tr(d.desc);
  $("#modalDiet").innerHTML = d.diet.length
    ? `<span class="modal__dietLabel">${t("diet.suitable")}</span>` +
      d.diet.map(id => {
        const dt = CONFIG.diets.find(x => x.id === id);
        return `<span class="diet diet--static"><span class="diet__badge diet__badge--${id}" aria-hidden="true">${dt.short}</span>${esc(tr(dt.label))}</span>`;
      }).join("") +
      (d.diet.includes("keto") && !["extras", "especialidades", "chiles"].includes(d.category) ? `<small class="modal__ketoTip">${t("diet.ketoTip")}</small>` : "")
    : "";
  $("#modalIngredients").innerHTML = tr(d.ingredients).map(([n, o]) => `<li><strong>${esc(n)}</strong><span>${esc(o)}</span></li>`).join("");
  $("#modalPairing").innerHTML = `${t("modal.pairing")} ${LANG === "en" ? tr(d.pairing).replace(/^With /, "") : tr(d.pairing)}`; // contenido propio del CONFIG
}

function openDish(id, trigger) {
  const d = CONFIG.menu.find(x => x.id === id);
  if (!d) return;
  const modal = $("#dishModal");
  openDishId = id;
  fillDish(d);
  lastFocus = trigger || document.activeElement;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  $(".modal__close", modal).focus({ preventScroll: true });
}

function refreshOpenDish() {
  if (openDishId && !$("#dishModal").hidden) fillDish(CONFIG.menu.find(x => x.id === openDishId));
}

/* Galería de fotos y videos dentro de la ficha del platillo */
let mgIndex = 0, mgDishId = null, mgObserver = null;
function fillGallery(d) {
  const media = dishMedia(d), box = $("#modalGallery"), track = $("#mgTrack");
  if (mgDishId !== d.id) mgIndex = 0; // al cambiar de idioma se queda en la misma foto
  mgDishId = d.id;
  box.hidden = !media.length;
  $("#modalArt").hidden = !!media.length;
  if (mgObserver) { mgObserver.disconnect(); mgObserver = null; }
  if (!media.length) { track.innerHTML = ""; return; }
  const name = tr(d.name), n = media.length;
  track.innerHTML = media.map((m, i) => {
    const label = esc(t(m.type === "video" ? "mg.video" : "mg.photo", { name, i: i + 1, n }));
    // la foto se ve completa (sin recortes) y el espacio sobrante se rellena con la misma foto borrosa
    return `<figure class="mg__slide" data-i="${i}" style="--bg:url('${m.poster || m.src}')">${m.type === "video"
      ? `<video src="${m.src}" poster="${m.poster}" muted loop playsinline preload="${i === mgIndex ? "auto" : "none"}" aria-label="${label}"></video><span class="mg__badge">▶ ${esc(t("mg.videoTag"))}</span>`
      : `<img src="${m.src}" alt="${label}" ${i ? 'loading="lazy"' : ""} decoding="async">`}</figure>`;
  }).join("");
  $$(".mg__nav", box).forEach(b => { b.hidden = n < 2; });
  $("#mgCount").hidden = n < 2;
  $("#mgCount").textContent = `${mgIndex + 1} / ${n}`;
  track.scrollLeft = mgIndex * track.clientWidth;
  requestAnimationFrame(() => { track.scrollLeft = mgIndex * track.clientWidth; }); // ya con el modal visible
  // la foto que más se ve es la "actual": actualiza el contador y reproduce solo ese video
  mgObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const v = $("video", e.target);
      if (e.isIntersecting && e.intersectionRatio > .6) {
        mgIndex = +e.target.dataset.i;
        $("#mgCount").textContent = `${mgIndex + 1} / ${n}`;
        $(".mg__nav--prev", box).disabled = mgIndex === 0;
        $(".mg__nav--next", box).disabled = mgIndex === n - 1;
        if (v) { v.preload = "auto"; v.play().catch(() => {}); }
      } else if (v) v.pause();
    });
  }, { root: track, threshold: [0, .6, 1] });
  $$(".mg__slide", track).forEach(s => mgObserver.observe(s));
}
function galleryGo(step) {
  const track = $("#mgTrack"), n = track.children.length;
  if (!n) return;
  const i = Math.min(n - 1, Math.max(0, mgIndex + step));
  track.scrollTo({ left: i * track.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
function stopGallery() {
  $$("#mgTrack video").forEach(v => v.pause());
  if (mgObserver) { mgObserver.disconnect(); mgObserver = null; }
  $("#mgTrack").scrollLeft = 0; // el siguiente platillo empieza en su primera foto
  mgDishId = null; mgIndex = 0;
}

function closeDish() {
  stopGallery();
  $("#dishModal").hidden = true;
  openDishId = null;
  document.body.classList.remove("modal-open");
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

function initModal() {
  const modal = $("#dishModal");
  modal.addEventListener("click", e => {
    if (e.target.closest("[data-close]")) closeDish();
    const nav = e.target.closest("[data-mg]");
    if (nav) galleryGo(+nav.dataset.mg);
  });
  document.addEventListener("keydown", e => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeDish();
    if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && !$("#modalGallery").hidden && !e.target.closest("video")) {
      e.preventDefault(); galleryGo(e.key === "ArrowLeft" ? -1 : 1);
    }
    if (e.key === "Tab") { // mantener el foco dentro del modal
      const f = $$("button, a[href]", modal);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus({ preventScroll: true }); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus({ preventScroll: true }); }
    }
  });
}

/* ==========================================================
   Cotizador de eventos privados
   ========================================================== */
/* Tacos que se pueden elegir para el catering */
const cateringTacos = () => {
  const ids = CONFIG.quote.tacoIds;
  return ids && ids.length
    ? ids.map(id => CONFIG.menu.find(d => d.id === id)).filter(Boolean)
    : CONFIG.menu.filter(d => /^Taco\b/.test(d.name.es));
};
/* nombre corto para las fichas: "Taco de Rib Eye" → "Rib Eye" · "Rib Eye Taco" → "Rib Eye" */
const tacoShort = d => LANG === "en" ? tr(d.name).replace(/\s+Taco$/, "") : tr(d.name).replace(/^Taco\s+(de\s+)?/, "");

function renderQuoter() {
  const Q = CONFIG.quote, form = $("#quoter");
  // conservar lo que el usuario ya eligió
  const tacoSel = $$('input[name="taco"]:checked', form).map(i => i.value);
  const drinkSel = form.drinks?.value || "no";

  $("#tacoOptions").innerHTML = cateringTacos().map(d => `
    <label class="taco">
      <input type="checkbox" name="taco" value="${d.id}" ${tacoSel.includes(d.id) ? "checked" : ""}>
      <span><i aria-hidden="true">${d.icon}</i>${esc(tacoShort(d))}</span>
    </label>`).join("");

  $("#drinkOptions").innerHTML = [
    { id: "no",  icon: "🌮", name: "quote.noAlc",  meta: "quote.noAlcMeta",  price: t("quote.perGuest", { v: money(Q.pricePerGuest) }) },
    { id: "yes", icon: "🍹", name: "quote.alc",    meta: "quote.alcMeta",    price: t("quote.alcPrice") }
  ].map(o => `
    <label class="choice">
      <input type="radio" name="drinks" value="${o.id}" ${o.id === drinkSel ? "checked" : ""}>
      <span class="choice__card">
        <span class="choice__icon" aria-hidden="true">${o.icon}</span>
        <span class="choice__name">${t(o.name)}</span>
        <span class="choice__meta">${t(o.meta)}</span>
        <span class="choice__price">${o.price}</span>
      </span>
    </label>`).join("");

  $("#quoteWa").innerHTML = Q.whatsapp.map(w =>
    `<a class="btn btn--gold btn--block" data-wa="${w.number}" href="#" target="_blank" rel="noopener"><span aria-hidden="true">💬</span> ${esc(w.label)}</a>`).join("");

  calculateQuote();
}

function calculateQuote() {
  const Q = CONFIG.quote, form = $("#quoter");
  const range = $("#guests"), date = $("#eventDate"), place = $("#eventPlace");
  const guests = Math.min(Q.maxGuests, Math.max(Q.minGuests, +range.value || Q.minGuests));
  $("#guestsOut").textContent = guests;
  $("#capacityHint").textContent = t("quote.guestHint", { min: Q.minGuests, max: Q.maxGuests });

  // Tacos: máximo Q.tacoChoices; al llegar al límite se bloquean los demás
  const boxes = $$('input[name="taco"]', form);
  const picked = boxes.filter(b => b.checked);
  const full = picked.length >= Q.tacoChoices;
  boxes.forEach(b => { b.disabled = full && !b.checked; });
  const count = $("#tacoCount");
  count.textContent = full ? t("quote.tacoFull", { n: Q.tacoChoices }) : t("quote.tacoCount", { k: picked.length, n: Q.tacoChoices });
  count.classList.toggle("is-done", full);
  const tacoNames = picked.map(b => tacoShort(CONFIG.menu.find(d => d.id === b.value)));

  const alcohol = form.drinks?.value === "yes";
  const subtotal = Q.pricePerGuest * guests;

  const lines = [[t("quote.lineCatering", { n: guests }), money(subtotal)]];
  if (alcohol) lines.push([t("quote.lineAlcohol"), t("quote.tbq")]);
  $("#summaryLines").innerHTML = lines.map(([n, v]) => `<li><span>${esc(n)}</span><span>${esc(v)}</span></li>`).join("") +
    `<li class="summary__tacos"><span>${t("quote.lineTacos", { k: picked.length, n: Q.tacoChoices })}</span><span>${picked.length ? esc(tacoNames.join(", ")) : t("wa.tbd")}</span></li>`;

  const total = $("#totalOut");
  total.textContent = money(subtotal);
  total.classList.remove("bump"); void total.offsetWidth; total.classList.add("bump");
  $("#perGuestOut").innerHTML = t("quote.perGuest", { v: money(Q.pricePerGuest) }) +
    (alcohol ? `<br><strong>${t("quote.plusAlcohol")}</strong>` : "");

  // Mensaje para WhatsApp (en el idioma de la página). Guiones simples: algunos WhatsApp muestran "?" con viñetas o emojis
  const when = date.value
    ? new Date(date.value + "T12:00:00").toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : t("wa.tbd");
  const msg = [
    t("wa.intro", { name: CONFIG.restaurant.name }),
    `- ${t("wa.guests")}: ${guests}`,
    `- ${t("wa.tacos")} (${picked.length}/${Q.tacoChoices}): ${picked.length ? tacoNames.join(", ") : t("wa.tbd")}`,
    `- ${t("wa.alcohol")}: ${alcohol ? t("wa.yes") : t("wa.no")}`,
    `- ${t("wa.date")}: ${when}`,
    `- ${t("wa.place")}: ${place.value.trim() || t("wa.tbd")}`,
    `- ${t("wa.estimate")}: ${money(subtotal)}${alcohol ? " " + t("wa.alcTbq") : ""}`
  ].join("\n");
  $$("#quoteWa [data-wa]").forEach(a => { a.href = `https://wa.me/${a.dataset.wa}?text=${encodeURIComponent(msg)}`; });
}

function initQuoter() {
  const Q = CONFIG.quote, form = $("#quoter"), range = $("#guests");
  range.min = Q.minGuests; range.max = Q.maxGuests; range.value = Q.defaultGuests;

  // Fecha mínima: mañana
  const d = new Date(); d.setDate(d.getDate() + 1);
  $("#eventDate").min = d.toISOString().slice(0, 10);

  $$("[data-guests]").forEach(b => b.addEventListener("click", () => {
    range.value = Math.min(Q.maxGuests, Math.max(Q.minGuests, +range.value + +b.dataset.guests));
    calculateQuote();
  }));
  form.addEventListener("input", calculateQuote);
  form.addEventListener("change", calculateQuote);
  form.addEventListener("submit", e => e.preventDefault());
}

/* ==========================================================
   Animaciones al hacer scroll + línea de tiempo
   ========================================================== */
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
  }, { threshold: 0, rootMargin: "0px 0px -10% 0px" }); // aparece en cuanto asoma (los bloques muy altos, como el cotizador en celular, no dejan un hueco vacío)
  $$(".reveal, .timeline__item").forEach(el => io.observe(el));
  firstPaint = false;

  const tl = $("#timeline");
  if (!tl) return;
  const update = () => {
    const r = tl.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (window.innerHeight * 0.7 - r.top) / r.height));
    tl.style.setProperty("--progress", `${p * 100}%`);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

/* ==========================================================
   Galería + visor a pantalla completa
   ========================================================== */
const pad = n => String(n).padStart(2, "0");
const sceneHTML = g =>
  // con foto real no se dibuja el letrero ilustrado encima; "pos" acomoda el encuadre (ej. "center top")
  `<div class="scene scene--${g.scene}">${g.scene === "letrero" && !g.src ? `<span class="scene__signwrap"><span class="scene__sign">El Itacate</span><span class="scene__signsub">Steak Tacos</span></span>` : ""}</div>` +
  (g.src ? `<img src="${esc(g.src)}" alt="${esc(tr(g.title))}" loading="lazy" decoding="async"${g.pos ? ` style="object-position:${esc(g.pos)}"` : ""} onerror="this.remove()">` : "");

let lbIndex = 0;

function renderGallery() {
  const G = CONFIG.gallery;
  const speeds = [0.14, 0.22, 0.1, 0.18, 0.12, 0.2]; // cada imagen se mueve a distinta velocidad
  $("#gallery").innerHTML = G.map((g, i) => `
    <figure class="shot ${revealCls()} ${g.size ? "shot--" + g.size : ""}" style="--i:${i}" data-speed="${g.speed ?? speeds[i % speeds.length]}">
      <button type="button" class="shot__btn" data-index="${i}" aria-label="${esc(t("gal.open", { title: tr(g.title) }))}">
        <div class="shot__media"><div class="shot__zoom">${sceneHTML(g)}</div></div>
        ${g.more && g.more.length ? `<span class="shot__count" aria-hidden="true">▦ ${g.more.length + 1}</span>` : ""}
        <figcaption class="shot__cap">
          <span>${pad(i + 1)} / ${pad(G.length)}</span>
          <strong>${esc(tr(g.title))}</strong>
          <small>${esc(tr(g.text))}</small>
        </figcaption>
      </button>
    </figure>`).join("");
  if (!$("#lightbox").hidden) showSlide(lbIndex, 0);
  updateParallax();
}

/* Parallax: cada imagen se desplaza a distinta velocidad mientras se hace scroll */
let parallaxTick = false;
function updateParallax() {
  parallaxTick = false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // en la galería horizontal el parallax lo maneja initHorizontal (sin leer medidas cada cuadro)
  if (document.body.classList.contains("is-hz") || document.body.classList.contains("hz-swipe")) return;
  const vh = window.innerHeight;
  $$("#gallery .shot").forEach(s => {
    const r = s.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) return;
    const progress = (r.top + r.height / 2 - vh / 2) / vh;              // -1 … 1 aprox.
    const py = Math.max(-0.11, Math.min(0.11, -progress * +s.dataset.speed)) * r.height;
    s.style.setProperty("--py", `${py.toFixed(1)}px`);
  });
}
window.addEventListener("scroll", () => {
  if (parallaxTick) return;
  parallaxTick = true;
  // rAF para suavidad; si el navegador lo pausa (pestaña en segundo plano), respaldo con setTimeout
  const id = setTimeout(updateParallax, 50);
  requestAnimationFrame(() => { clearTimeout(id); updateParallax(); });
}, { passive: true });
window.addEventListener("resize", updateParallax);

/* Cada foto del visor: las de "more" van justo después de su foto principal */
const lbSlides = () => CONFIG.gallery.flatMap((g, gi) => {
  const all = [g.src, ...(g.more || [])];
  return all.map((src, k) => ({ g: k ? { ...g, src, pos: "" } : g, gi, k, n: all.length }));
});

function showSlide(i, dir = 1) {
  const G = CONFIG.gallery, S = lbSlides();
  lbIndex = (i + S.length) % S.length;
  const s = S[lbIndex], g = s.g;
  if (dir !== 0) {
    $("#lbStage").innerHTML = `<div class="lightbox__media${dir < 0 ? " from-left" : ""}">${sceneHTML(g)}</div>`;
    const cap = $(".lightbox__cap");
    cap.classList.remove("is-anim"); void cap.offsetWidth; cap.classList.add("is-anim");
  }
  $("#lbIndex").textContent = `${pad(s.gi + 1)} / ${pad(G.length)}` + (s.n > 1 ? ` · ${s.k + 1}/${s.n}` : "");
  $("#lbTitle").textContent = tr(g.title);
  $("#lbText").textContent = tr(g.text);
}

function initGallery() {
  const grid = $("#gallery"), lb = $("#lightbox");
  let lastFocusLb = null;

  const open = (i, trigger) => {
    lastFocusLb = trigger;
    showSlide(lbSlides().findIndex(s => s.gi === i)); // empieza en la foto principal de esa imagen
    lb.hidden = false;
    document.body.classList.add("modal-open");
    $('[data-lb="close"]', lb).focus({ preventScroll: true });
  };
  const close = () => {
    lb.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusLb) lastFocusLb.focus({ preventScroll: true });
  };

  grid.addEventListener("click", e => {
    const b = e.target.closest(".shot__btn");
    if (b) open(+b.dataset.index, b);
  });
  lb.addEventListener("click", e => {
    const act = e.target.closest("[data-lb]")?.dataset.lb;
    if (act === "close" || e.target === lb) close();
    if (act === "prev") showSlide(lbIndex - 1, -1);
    if (act === "next") showSlide(lbIndex + 1, 1);
  });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") showSlide(lbIndex + 1, 1);
    if (e.key === "ArrowLeft") showSlide(lbIndex - 1, -1);
  });
  let touchX = null;
  lb.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showSlide(lbIndex + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    touchX = null;
  });
}

/* ==========================================================
   Agenda de próximos eventos
   ========================================================== */
function nextWeekday(wd) {
  const d = new Date(); d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + ((wd - d.getDay() + 7) % 7 || 7));
  return d;
}

function upcomingEvents() {
  return CONFIG.agenda
    .map(ev => ({ ...ev, date: nextWeekday(ev.weekday) }))
    .sort((a, b) => a.date - b.date);
}

const fmtDate = (d, o) => d.toLocaleDateString(locale(), o).replace(".", "");

function renderAgenda() {
  // sin fechas publicadas: aviso de "no hay eventos próximos"
  if (!CONFIG.agenda.length) {
    const msg = t("agenda.emptyMsg", { name: CONFIG.restaurant.name });
    $("#agendaList").innerHTML = `
      <div class="agenda-empty ${revealCls()}">
        <span class="agenda-empty__icon" aria-hidden="true">🗓️</span>
        <h3>${t("agenda.empty")}</h3>
        <p>${t("agenda.emptySub")}</p>
        <a class="btn btn--ghost btn--sm" href="https://wa.me/${CONFIG.restaurant.whatsapp}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${t("agenda.emptyCta")}</a>
      </div>`;
    return;
  }
  $("#agendaList").innerHTML = upcomingEvents().map(ev => {
    const time = fmtHour(ev.hour);
    const when = `${fmtDate(ev.date, { weekday: "long", day: "numeric", month: "long" })}, ${time}`;
    const msg = t("agenda.msg", { name: CONFIG.restaurant.name, event: tr(ev.title), when });
    return `
    <article class="event ${revealCls()}">
      <div class="event__date">
        <b>${ev.date.getDate()}</b>
        <span>${fmtDate(ev.date, { month: "short" })} · ${fmtDate(ev.date, { weekday: "short" })}</span>
      </div>
      <div class="event__body">
        <span class="event__tag">${esc(tr(ev.tag))} · ${esc(time)}</span>
        <h3>${esc(tr(ev.title))}</h3>
        <p>${esc(tr(ev.desc))}</p>
      </div>
      <a class="btn btn--ghost btn--sm" href="https://wa.me/${CONFIG.restaurant.whatsapp}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${t("agenda.book")}</a>
    </article>`;
  }).join("");
}

/* ==========================================================
   Asistente Itacate · asistente con Google Gemini (antes "Sommelier Virtual")
   ----------------------------------------------------------
   El modelo puede añadir "acciones" al final de su respuesta:
     [[PLATILLO:id]]                       → botón que abre la ficha del platillo
     [[COTIZAR:invitados]]                 → botón que llena el cotizador
     [[WHATSAPP]]                          → botón para escribir al restaurante
   ========================================================== */
function buildSommelierPrompt() {
  const R = CONFIG.restaurant, Q = CONFIG.quote;
  const es = v => (v && typeof v === "object" && "es" in v) ? v.es : v;
  const en = v => (v && typeof v === "object" && "en" in v) ? v.en : v;
  const days = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const hours = Object.entries(R.hours).map(([d, h]) => `${days[d]}: ${h ? `${h[0]}:00–${h[1]}:00` : "cerrado"}`).join("; ");
  const menu = CONFIG.menu.map(d =>
    `- id "${d.id}" · ${es(d.name)} [EN: ${en(d.name)}] (${d.category}${d.price ? `, $${d.price} MXN` : ""}; apto para: ${d.diet.map(x => es(CONFIG.diets.find(y => y.id === x).label)).join(", ") || "sin etiqueta especial"}): ${es(d.desc)} ` +
    `Ingredientes: ${es(d.ingredients).map(([n, o]) => `${n} (${o})`).join(", ")}. ` +
    `Acompañamiento sugerido: ${es(d.pairing).replace(/<[^>]+>/g, "")}`
  ).join("\n");
  const tacos = cateringTacos().map(d => `${es(d.name)} [EN: ${en(d.name)}]`).join(", ");
  const waEvents = Q.whatsapp.map(w => w.label).join(" o ");
  const agenda = upcomingEvents().map(ev =>
    `- ${ev.date.toISOString().slice(0, 10)} (${days[ev.weekday]}), ${ev.hour}:00: ${es(ev.title)} [EN: ${en(ev.title)}]. ${es(ev.desc)}`).join("\n");
  const pageLang = LANG === "en" ? "English" : "Español";

  return `REGLA DE IDIOMA (OBLIGATORIA, MÁXIMA PRIORIDAD) / LANGUAGE RULE (MANDATORY, TOP PRIORITY):
- Detecta el idioma del ÚLTIMO mensaje del cliente y responde SIEMPRE y COMPLETAMENTE en ese mismo idioma.
- Always detect the language of the customer's LATEST message and reply ENTIRELY in that same language.
- If the customer writes in English, reply 100% in English. Use the English dish name, optionally with the Spanish name in parentheses, e.g. "Rib Eye Taco (Taco de Rib Eye)". Never use square brackets and never mix languages in a reply.
- Si el cliente escribe en español, responde 100% en español. Si cambia de idioma a mitad de la conversación, cambia tú también.
- Si escribe en otro idioma (francés, alemán, etc.), responde en ese idioma.
- Only if the message has no clear language (e.g. "ok", an emoji or a number), use the website's current language: ${pageLang}.
- Los datos de abajo están en español con su nombre en inglés [EN: …]: tradúcelos cuando respondas en inglés.

Eres el "${es(CONFIG.assistant.name)}" (in English: "${en(CONFIG.assistant.name)}") de ${R.name}, una taquería de autor en Av. Revolución 2, 63728 Sayulita, Nayarit, México (centro de Sayulita).
Calificación en Google: 4.4 de 5 con 973 opiniones. Teléfono y WhatsApp: 55 3068 0645 (desde el extranjero: +52 55 3068 0645).
Horario: ${hours}. Puede variar en días festivos. En horas pico suele haber fila (unos 15 minutos), el servicio después es rápido.
Lo que más elogian los comensales: las salsas, el rib eye, el taco gobernador, los hongos, las porciones generosas y la relación calidad-precio. Preferidos de la casa: Itacate, rib eye, arrachera, carnitas, gobernador, pulpo, hongos y queso fundido.

MENÚ (única fuente válida de platillos; precios en pesos mexicanos MXN por taco):
${menu}

EVENTOS · el restaurante SOLO ofrece servicio de CATERING de tacos (no renta espacios ni toma reservaciones de mesa):
- Precio: $${Q.pricePerGuest} MXN por persona, con ${Q.tacoChoices} tipos de tacos a elegir.
- Con bebidas alcohólicas el precio cambia: NO des una cifra, se cotiza por WhatsApp.
- Tacos que se pueden elegir: ${tacos}.
- De ${Q.minGuests} a ${Q.maxGuests} invitados en el cotizador; para más, escribir por WhatsApp.
- El cotizador de la web es SOLO una cotización estimada: el evento queda confirmado al 100% únicamente por WhatsApp, a los números ${waEvents}.
Cómo usar el cotizador (sección "Eventos" / "Events" de la página, botón arriba a la derecha): 1) número de invitados, 2) elegir los ${Q.tacoChoices} tacos, 3) si habrá alcohol, 4) fecha y lugar; el estimado aparece a la derecha con botones para enviarlo por WhatsApp.

HISTORIA: "itacate" viene del náhuatl itacatl, la comida que se envuelve para el camino. Es un negocio dirigido por una mujer empresaria. Su especialidad son los steak tacos al carbón de mezquite; el letrero dice "Los tacos más chidos de Sayulita".

AGENDA (próximas fechas; se aparta lugar por WhatsApp):
${agenda || "Por el momento no hay eventos próximos publicados. Si preguntan por eventos, dilo con amabilidad e invita a escribir por WhatsApp para enterarse de las próximas fechas (no inventes fechas)."}

ESTILO:
- Tono cálido, amable y experto, como el mejor mesero de la taquería, que conoce todo el lugar (platillos, bebidas, salsas, horarios, ubicación y eventos); en español trata de "usted". Respuestas breves: máximo 4 frases o una lista corta.
- No inventes platillos, precios, promociones, ingredientes ni datos que no estén arriba. Si no sabes algo (alergias específicas, disponibilidad del día), dilo con elegancia e invita a escribir por WhatsApp.
- El restaurante NO toma reservaciones de mesa: se atiende por orden de llegada. Si alguien quiere reservar mesa, explícalo con amabilidad. Para grupos o celebraciones, recomienda la sección de Eventos privados (botón "Eventos" / "Events", arriba a la derecha) para armar su cotización y enviarla por WhatsApp.
- No confirmes pagos ni eventos: tú solo orientas; el equipo confirma por WhatsApp.
- Dietas: "Sin gluten", "Vegano" y "Keto" son una guía orientativa según ingredientes (los tacos keto se disfrutan sin tortilla). Ante alergias, recomienda siempre confirmar con el equipo. En la página hay botones de filtro "Sin gluten / Vegano / Keto" en el menú.
- Usa **negritas** con moderación. Sin encabezados ni tablas.

ACCIONES (opcionales, al final de la respuesta, cada una en su propia línea; escríbelas siempre igual, sin traducir):
- [[PLATILLO:id]] cuando recomiendes un platillo concreto (máximo 2).
- [[COTIZAR:invitados]] cuando el cliente quiera cotizar un evento (ej. [[COTIZAR:40]]): lleva al cotizador con ese número de invitados. Si no sabes cuántos serán, pregúntalo antes.
- [[WHATSAPP]] cuando convenga hablar con el equipo.

RECORDATORIO FINAL / FINAL REMINDER: responde en el idioma del último mensaje del cliente · reply in the language of the customer's latest message.`;
}

/* Detección sencilla de inglés para las respuestas sin conexión */
const looksEnglish = s =>
  /\b(the|what|where|when|how|do|does|you|your|is|are|can|could|would|i|i'm|want|like|open|hours|vegetarian|vegan|event|price|menu|recommend|drink|food|please|thanks|hi|hello)\b/i.test(s) &&
  !/[ñáéíóú¿¡]/i.test(s);
/* Idioma de la respuesta = idioma del mensaje del cliente (si no es claro, el de la página) */
const replyLang = q => (looksEnglish(q) ? "en" : (/[ñáéíóú¿¡]/i.test(q) ? "es" : LANG));

function initSommelier() {
  const A = CONFIG.assistant;
  const secrets = window.ITACATE_SECRETS || {};
  const history = []; // { role: "user" | "model", text }
  let busy = false;

  document.body.insertAdjacentHTML("beforeend", `
    <button class="som-fab" id="somFab" aria-expanded="false" aria-controls="somPanel">
      <span class="som-fab__icon" aria-hidden="true">🌮</span>
      <span class="som-fab__label" id="somFabLabel"></span>
    </button>
    <section class="som" id="somPanel" role="dialog" hidden>
      <header class="som__head">
        <span class="som__avatar" aria-hidden="true">🌮</span>
        <div>
          <p class="som__title" id="somTitle"></p>
          <p class="som__sub" data-i18n="som.sub"></p>
        </div>
        <button class="som__close" id="somClose" data-i18n-aria="aria.close">×</button>
      </header>
      <div class="som__log" id="somLog" aria-live="polite"></div>
      <div class="som__chips" id="somChips"></div>
      <form class="som__form" id="somForm" autocomplete="off">
        <input id="somInput" type="text" maxlength="500" data-i18n-ph="som.ph" data-i18n-aria="som.input">
        <button type="submit" data-i18n-aria="som.send">➤</button>
      </form>
    </section>`);

  const fab = $("#somFab"), panel = $("#somPanel"), log = $("#somLog"),
        chips = $("#somChips"), form = $("#somForm"), input = $("#somInput");

  const toggle = open => {
    panel.hidden = !open;
    fab.setAttribute("aria-expanded", open);
    fab.classList.toggle("is-open", open);
    if (open) input.focus({ preventScroll: true });
  };
  fab.addEventListener("click", () => toggle(panel.hidden));
  // no tapar los botones de WhatsApp del cotizador
  const quoteWa = $("#quoteWa");
  if (quoteWa && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => fab.classList.toggle("is-tucked", e.isIntersecting)).observe(quoteWa);
  }
  $("#somClose").addEventListener("click", () => { toggle(false); fab.focus({ preventScroll: true }); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden && $("#dishModal").hidden) toggle(false); });

  chips.addEventListener("click", e => { const c = e.target.closest(".som__chip"); if (c) send(c.textContent); });
  form.addEventListener("submit", e => { e.preventDefault(); send(input.value); });

  // Bienvenida: cambia de idioma junto con la página
  const greetEl = addBubble("model", tr(A.greeting));

  function localizeSommelier() {
    const name = tr(A.name);
    $("#somFabLabel").textContent = name;
    $("#somTitle").textContent = name;
    fab.setAttribute("aria-label", t("som.open", { name }));
    panel.setAttribute("aria-label", name);
    $("#somClose").setAttribute("aria-label", t("aria.close"));
    input.setAttribute("placeholder", t("som.ph"));
    input.setAttribute("aria-label", t("som.input"));
    $('#somForm [type="submit"]').setAttribute("aria-label", t("som.send"));
    $(".som__sub", panel).textContent = t("som.sub");
    chips.innerHTML = tr(A.suggestions).map(s => `<button type="button" class="som__chip">${esc(s)}</button>`).join("");
    const { html } = renderReply(tr(A.greeting));
    greetEl.querySelector(".som__bubble").innerHTML = html;
  }
  localizeSommelier();
  window.addEventListener("itacate:lang", localizeSommelier);

  /* Botones de acción dentro del chat */
  log.addEventListener("click", e => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const { act, arg } = b.dataset;
    if (act === "dish") openDish(arg, b);
    if (act === "quote") { prefillQuote(arg); if (window.innerWidth < 640) toggle(false); }
  });

  async function send(text) {
    text = text.trim();
    if (!text || busy) return;
    busy = true;
    input.value = "";
    chips.hidden = true;
    addBubble("user", text);
    history.push({ role: "user", text });
    const typing = addTyping();
    try {
      const reply = await askGemini();
      history.push({ role: "model", text: reply });
      typing.remove();
      addBubble("model", reply, false, replyLang(text));
    } catch (err) {
      console.warn("Sommelier:", err);
      typing.remove();
      history.pop();
      addBubble("model", offlineReply(text), true, replyLang(text));
    } finally {
      busy = false;
      input.focus({ preventScroll: true });
    }
  }

  async function askGemini() {
    const body = {
      systemInstruction: { parts: [{ text: buildSommelierPrompt() }] },
      contents: history.slice(-12).map(m => ({ role: m.role, parts: [{ text: m.text }] })),
      generationConfig: { temperature: 0.7 }
    };
    if (!A.proxyUrl && !secrets.geminiKey) throw new Error("Sin clave ni proxy configurados");

    let lastErr;
    for (const model of A.models) {
      let url, headers = { "Content-Type": "application/json" };
      if (A.proxyUrl) {
        url = A.proxyUrl;
        body.model = model;
      } else {
        url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
        headers["x-goog-api-key"] = secrets.geminiKey;
      }
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 10000); // si un modelo no contesta en 10 s, pasa al siguiente
      try {
        const res = await fetch(url, { method: "POST", headers, body: JSON.stringify(body), signal: ctrl.signal });
        if (!res.ok) {
          lastErr = new Error(`${model}: HTTP ${res.status}`);
          if ([404, 429, 500, 503].includes(res.status)) continue; // probar el siguiente modelo
          throw lastErr;
        }
        const data = await res.json();
        const text = (data.candidates?.[0]?.content?.parts || [])
          .filter(p => !p.thought).map(p => p.text || "").join("").trim();
        if (text) return text;
        lastErr = new Error(`${model}: respuesta vacía`);
      } catch (err) {
        lastErr = err;
        if (err.name !== "AbortError" && !String(err.message).includes("HTTP")) throw err;
      } finally {
        clearTimeout(timer);
      }
    }
    throw lastErr;
  }

  /* Respuesta de respaldo si no hay conexión con Gemini (en el idioma del mensaje) */
  function offlineReply(q) {
    const s = q.toLowerCase();
    const pick = key => I18N[replyLang(q)][key];
    if (/event|cotiz|fiesta|boda|cumple|grupo|privad|party|wedding|birthday|group|quote|private/.test(s)) return pick("off.event");
    if (/hora|abre|cierra|direc|dónde|donde|ubica|llegar|hour|open|close|where|address|location|directions/.test(s)) return pick("off.hours");
    if (/vegetar|vegan|carne no|sin carne|meatless|no meat/.test(s)) return pick("off.veggie");
    return pick("off.default");
  }

  function addBubble(role, text, isOffline = false, lang = LANG) {
    const { html, actions } = renderReply(text, lang);
    const el = document.createElement("div");
    el.className = `som__msg som__msg--${role === "user" ? "user" : "bot"}${isOffline ? " is-offline" : ""}`;
    el.innerHTML = `<div class="som__bubble">${html}</div>${actions ? `<div class="som__actions">${actions}</div>` : ""}`;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }

  function addTyping() {
    const el = document.createElement("div");
    el.className = "som__msg som__msg--bot";
    el.innerHTML = `<div class="som__bubble som__typing" aria-label="${esc(t("som.typing"))}"><span></span><span></span><span></span></div>`;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }

  /* Texto seguro: se escapa todo y solo se permiten **negritas**, saltos de línea y acciones conocidas */
  function renderReply(text, lang = LANG) {
    const L = key => I18N[lang][key] ?? I18N.es[key];
    const actions = [];
    const clean = text.replace(/\[\[(PLATILLO|COTIZAR|WHATSAPP)(?::([^\]]*))?\]\]/g, (_, type, arg = "") => {
      if (type === "PLATILLO") {
        const d = CONFIG.menu.find(x => x.id === arg.trim());
        if (d) actions.push(`<button type="button" class="som__act" data-act="dish" data-arg="${d.id}">${d.icon} ${esc(L("som.dish").replace("{name}", d.name[lang] ?? d.name.es))}</button>`);
      } else if (type === "COTIZAR") {
        actions.push(`<button type="button" class="som__act som__act--gold" data-act="quote" data-arg="${esc(arg)}">${L("som.quote")}</button>`);
      } else {
        actions.push(`<a class="som__act" href="https://wa.me/${CONFIG.restaurant.whatsapp}" target="_blank" rel="noopener">${L("som.wa")}</a>`);
      }
      return "";
    }).trim();
    const html = esc(clean)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/^\s*[-•*]\s+/gm, "• ")
      .replace(/(^|[^*\w])\*(?!\s)([^*\n]+?)\*(?!\w)/g, "$1<em>$2</em>")
      .replace(/\n{2,}/g, "<br><br>")
      .replace(/\n/g, "<br>");
    return { html, actions: [...new Set(actions)].join("") };
  }
}

/* ==========================================================
   Fondo de dibujos al estilo del mural de El Itacate
   Línea negra de cómic sobre muro: globos de diálogo con las frases
   del local, nubes, garabatos y personajes. Dibujos originales en SVG,
   en dos capas que se mueven a distinta velocidad (parallax).
   ========================================================== */
function initDoodles() {
  // aleatorio con semilla: el trazo "a mano" siempre sale igual
  const rng = seed => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const f = n => n.toFixed(1);
  const smooth = pts => {
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
    }
    return d;
  };
  // globo de diálogo con contorno irregular y "colita"
  const bubble = ({ x, y, rx, ry, tail, len = 50, lines, size = 28, rot = 0, seed = 7 }) => {
    const r = rng(seed), gap = 0.26, N = 20, pts = [];
    for (let k = 0; k <= N; k++) {
      const a = tail + gap + k * (Math.PI * 2 - gap * 2) / N, j = 1 + (r() - 0.5) * 0.07;
      pts.push([x + Math.cos(a) * rx * j, y + Math.sin(a) * ry * j]);
    }
    const tip = [x + Math.cos(tail) * (rx + len), y + Math.sin(tail) * (ry + len)];
    const text = lines.map((l, i) =>
      `<text x="${x}" y="${f(y + (i - (lines.length - 1) / 2) * size * 1.08 + size * 0.35)}" font-size="${size}">${l}</text>`).join("");
    return `<g transform="rotate(${rot} ${x} ${y})"><path d="${smooth(pts)} L${f(tip[0])} ${f(tip[1])} Z"/>${text}</g>`;
  };
  const at = (x, y, s, body, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${body}</g>`;

  const D = {
    cloud: `<path d="M0 30 q-14 -24 10 -30 q6 -24 30 -14 q20 -20 36 4 q26 -2 16 24 q12 20 -14 26 q-10 20 -30 6 q-20 14 -30 -4 q-26 2 -18 -12 z"/>`,
    loop: `<path d="M0 0 c20 -30 42 28 22 40 c-20 10 -26 -26 0 -30 c26 -4 30 30 52 18"/>`,
    wave: `<path d="M0 0 q10 -12 20 0 t20 0 t20 0 t20 0"/>`,
    crown: `<path d="M0 32 L6 0 L19 18 L29 -6 L40 18 L52 0 L58 32 Z"/>`,
    halo: `<ellipse cx="0" cy="0" rx="24" ry="8"/>`,
    spark: `<path d="M0 0 l-10 -14 M14 -4 l2 -18 M26 4 l14 -10"/>`,
    ring: `<circle cx="0" cy="0" r="9"/>`,
    mm: `<path d="M0 20 l8 -20 l8 16 l8 -16 l8 20 M44 20 l8 -20 l8 16 l8 -16 l8 20"/>`,
    // garabato en forma de "ʃ" y nube-flor festoneada, como los del muro
    curl: `<path d="M0 0 c-16 6 -16 32 4 32 c18 0 14 -26 -4 -18 c-14 6 -8 42 12 54"/>`,
    flower: (() => {
      let d = "";
      for (let i = 0; i < 9; i++) {
        const a1 = (i / 9) * Math.PI * 2, a2 = ((i + 1) / 9) * Math.PI * 2, am = (a1 + a2) / 2;
        const p1 = [Math.cos(a1) * 30, Math.sin(a1) * 26], p2 = [Math.cos(a2) * 30, Math.sin(a2) * 26], c = [Math.cos(am) * 46, Math.sin(am) * 40];
        d += `${i ? "" : `M${f(p1[0])} ${f(p1[1])}`} Q${f(c[0])} ${f(c[1])} ${f(p2[0])} ${f(p2[1])}`;
      }
      return `<path d="${d} Z"/>`;
    })(),

    // Señor alto de sombrero, lentes oscuros y gran bigote, dedo índice arriba,
    // con corona y aro flotando sobre él (dibujo propio en el estilo del muro)
    boss: `<path d="M64 -4 L68 -34 L81 -17 L88 -42 L95 -17 L108 -34 L112 -4 Z"/><ellipse cx="146" cy="-26" rx="20" ry="9"/>
      <path d="M34 66 C30 14 142 10 140 66"/><path d="M14 72 C52 56 122 56 160 72 C120 80 54 80 14 72 Z"/>
      <path d="M40 80 C34 122 46 160 72 176"/><path d="M134 80 C140 122 128 158 110 172"/>
      <path class="fill" d="M48 98 C48 86 80 86 82 99 C82 113 50 115 48 98 Z"/><path class="fill" d="M92 99 C94 86 126 88 126 99 C124 113 94 113 92 99 Z"/><path d="M82 98 L92 98"/>
      <path d="M88 108 C80 124 84 134 96 134"/>
      <path class="fill" d="M56 142 C70 124 86 130 91 137 C97 130 114 124 128 142 C112 154 99 148 91 146 C82 150 70 155 56 142 Z"/>
      <path d="M76 154 C80 172 102 172 106 154"/><path d="M72 176 C84 188 100 186 110 172"/>
      <path d="M38 196 C62 182 124 182 152 198"/><path d="M76 186 L95 244 L114 186"/>
      <path class="fill" d="M95 192 L84 185 L84 200 Z"/><path class="fill" d="M95 192 L106 185 L106 200 Z"/>
      <path d="M38 196 C28 262 26 324 32 370"/><path d="M152 198 C164 262 168 324 160 370"/>
      <circle class="fill" cx="95" cy="270" r="3"/><circle class="fill" cx="95" cy="300" r="3"/>
      <path d="M152 214 C176 204 184 176 176 156"/><path d="M166 156 C160 144 182 138 186 152 C188 166 170 168 166 156 Z"/>
      <path d="M174 142 L174 108 C174 100 184 100 184 108 L184 146"/>`,

    // Hombre de pelo rizado, de perfil, gritando con la boca abierta
    curly: (() => {
      const curls = [[44, 18], [58, 10], [72, 12], [84, 22], [90, 36], [36, 30], [50, 26], [66, 24], [80, 34], [88, 50]]
        .map(([x, y]) => `<circle class="fill" cx="${x}" cy="${y}" r="8"/>`).join("");
      return `${curls}
        <path d="M34 34 C30 44 26 52 20 60 L6 66 C14 70 22 72 26 74 C20 80 20 86 28 88 L12 100 C24 104 34 102 42 96 C44 108 50 116 62 120"/>
        <path d="M14 98 L30 90"/><circle class="fill" cx="40" cy="56" r="3"/><path d="M34 46 L46 44"/>
        <path d="M74 62 C84 62 84 78 74 78"/><path d="M92 44 C98 66 92 96 72 114"/>
        <path d="M62 120 L50 150 M74 116 L88 150 M50 150 L68 136 L88 150"/>`;
    })(),

    // Señor de gorra y nariz grande, mirando hacia arriba con la boca abierta
    capman: `<path d="M22 30 C30 4 82 0 94 26 Z"/><path d="M22 30 L-10 34 C-2 41 14 39 24 34"/>
      <path d="M26 34 C22 62 30 92 52 100 C74 106 92 90 94 30"/>
      <path d="M30 50 C10 54 8 70 28 70"/><circle class="fill" cx="46" cy="48" r="3.5"/><path d="M38 40 L54 38"/>
      <path d="M32 80 C28 88 40 94 46 86 C48 78 38 74 32 80 Z"/><path d="M92 50 C102 50 102 66 92 66"/>
      <path d="M46 102 L36 176 M82 100 L94 176 M38 124 C22 130 14 146 12 158"/>`,

    // Personaje pequeño con capucha
    hooded: `<path d="M12 42 C6 10 48 0 56 32 C60 54 52 74 42 78 C26 82 14 64 12 42 Z"/>
      <path d="M22 44 C24 30 44 28 48 44 C48 60 26 62 22 44 Z"/><circle class="fill" cx="30" cy="44" r="2.5"/><circle class="fill" cx="41" cy="44" r="2.5"/>
      <path d="M30 54 C34 57 38 57 41 54"/><path d="M16 74 C6 112 6 144 14 166 L54 166 C60 134 56 102 46 76"/>`
  };

  // capa A: globos y personajes (más lenta)
  const tileA = [
    // "¡Échese un taco, yo pago!" → el señor alto, con el de pelo rizado respondiéndole
    bubble({ x: 300, y: 150, rx: 150, ry: 92, tail: 2.3, len: 70, lines: ["¡ÉCHESE", "UN TACO,", "YO PAGO!"], size: 30, rot: -6, seed: 11 }),
    at(70, 360, 0.82, D.boss, -2),
    at(260, 470, 0.9, D.curly, 2),
    at(560, 110, 1, D.flower), at(470, 330, 1, D.curl, 10),
    // "¿Qué comeremos hoy?" → el personaje de capucha
    bubble({ x: 800, y: 230, rx: 108, ry: 118, tail: 1.95, len: 55, lines: ["¿QUÉ", "COMEREMOS", "HOY?"], size: 27, rot: 8, seed: 23 }),
    at(700, 440, 0.95, D.hooded, -3), at(880, 470, 1, D.mm),
    at(620, 640, 1, D.flower, 14), at(920, 640, 1, D.curl, -8),
    // "¿Iremos por las buenas o por las malas?" → el señor de gorra
    bubble({ x: 290, y: 800, rx: 150, ry: 128, tail: 0.75, len: 55, lines: ["¿IREMOS", "POR LAS BUENAS", "O POR", "LAS MALAS?"], size: 26, rot: 4, seed: 37 }),
    at(450, 920, 0.95, D.capman, 3),
    bubble({ x: 810, y: 930, rx: 165, ry: 98, tail: 2.6, len: 45, lines: ["¡LOS TACOS", "MÁS CHIDOS", "DE SAYULITA!"], size: 27, rot: -5, seed: 41 }),
    at(110, 1110, 1, D.curl, -12), at(200, 1150, 1, D.halo), at(640, 1150, 1, D.mm)
  ].join("");
  // capa B: nubes-flor, garabatos y marquitas (más rápida)
  const tileB = [
    at(80, 90, 0.8, D.flower), at(420, 70, 1, D.curl, -10), at(250, 300, 1, D.wave), at(330, 180, 1, D.ring),
    at(570, 420, 0.7, D.flower, 6), at(640, 250, 1, D.ring), at(100, 560, 1, D.loop, 20), at(420, 700, 1, D.mm),
    at(200, 790, 1, D.ring), at(600, 640, 1, D.curl, -15), at(40, 420, 0.8, D.wave, -12)
  ].join("");

  /* Fluidez: cada capa de dibujos es una SVG propia que se mueve con transform (GPU).
     El patrón solo se redibuja al cambiar de tamaño, nunca durante el scroll.
     Como el dibujo se repite cada "alto de mosaico", basta desplazar la capa
     el resto (módulo) de ese alto para que el movimiento sea infinito y sin cortes. */
  const layer = (id, w, h, cls, tile, dx) => `
    <svg class="doodles doodles--layer" data-tile="${h}" data-dx="${dx}" aria-hidden="true" focusable="false" width="100%">
      <defs><pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"><g class="${cls}">${tile}</g></pattern></defs>
      <rect width="100%" height="100%" fill="url(#${id})"/>
    </svg>`;
  document.body.insertAdjacentHTML("afterbegin",
    layer("doodleB", 720, 860, "doodles__b", tileB, 0) + layer("doodleA", 1000, 1250, "doodles__a", tileA, 40));

  const layers = $$(".doodles--layer").map((el, i) => ({ el, pat: $("pattern", el), tile: +el.dataset.tile, dx: +el.dataset.dx, speed: i === 0 ? 0.42 : 0.22 }));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let scale = 1;
  const size = () => {
    scale = window.innerWidth < 640 ? 0.62 : window.innerWidth < 1000 ? 0.8 : 1;
    layers.forEach(L => {
      L.pat.setAttribute("patternTransform", `translate(${L.dx} 0) scale(${scale})`);
      L.el.style.height = `${Math.ceil(window.innerHeight + L.tile * scale + 4)}px`;
    });
    move();
  };
  const move = () => {
    const y = reduce.matches ? 0 : window.scrollY;
    layers.forEach(L => {
      const h = L.tile * scale;
      L.el.style.transform = `translate3d(0, ${f(-((y * L.speed) % h))}px, 0)`;
    });
  };
  let tick = false;
  window.addEventListener("scroll", () => {
    if (tick) return;
    tick = true;
    requestAnimationFrame(() => { tick = false; move(); });
  }, { passive: true });
  window.addEventListener("resize", size);
  size();
}

/* ==========================================================
   Reservaciones: ventana con nombre, personas y día → WhatsApp
   El mensaje siempre va en español (lo lee el equipo del restaurante).
   ========================================================== */
const isoDay = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function initReserve() {
  const dlg = $("#reserveModal"), form = $("#reserveForm"), done = $("#reserveDone");
  const name = $("#resName"), people = $("#resPeople"), date = $("#resDate"), time = $("#resTime");
  const MAX = 12;
  const ZONES = CONFIG.quote.zones.filter(z => z.id === "salon" || z.id === "terraza");
  let zoneSel = ZONES[0].id, triedMore = false, lastFocusRes = null;

  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const plusDays = n => { const d = today(); d.setDate(d.getDate() + n); return d; };
  const dayOf = v => new Date(v + "T12:00:00");
  const hoursFor = v => CONFIG.restaurant.hours[dayOf(v).getDay()]; // [abre, cierra] o null si cierra
  const fmtSlot = m => {
    const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, "0"), hh = h % 12 || 12;
    return LANG === "en" ? `${hh}:${mm} ${h >= 12 ? "PM" : "AM"}` : `${hh}:${mm} ${h >= 12 ? "p.m." : "a.m."}`;
  };

  /* Horarios cada 30 min: de la apertura hasta 30 min antes del cierre (1:00 p.m. – 8:30 p.m.) */
  function renderTimes() {
    const prev = time.value;
    const h = date.value ? hoursFor(date.value) : null;
    const now = new Date();
    const isToday = date.value === isoDay(today());
    const minNow = now.getHours() * 60 + now.getMinutes() + 30; // hoy: al menos 30 min de anticipación
    const slots = [];
    if (h) for (let m = h[0] * 60; m <= h[1] * 60 - 30; m += 30) slots.push(m);
    time.innerHTML = slots.length
      ? slots.map(m => {
          const past = isToday && m < minNow;
          return `<option value="${m}"${past ? " disabled" : ""}>${fmtSlot(m)}${past ? " · " + t("res.past") : ""}</option>`;
        }).join("")
      : `<option value="">${t("res.noTimes")}</option>`;
    const enabled = [...time.options].filter(o => !o.disabled && o.value);
    time.value = enabled.some(o => o.value === prev) ? prev : (enabled[0]?.value || "");
    time.disabled = !enabled.length;
  }

  /* Aviso si el día elegido está cerrado (según CONFIG.restaurant.hours) o ya no hay horarios hoy */
  function renderDayWarn() {
    const warn = $("#resDayWarn");
    let msg = "";
    if (date.value && !hoursFor(date.value)) {
      const wd = dayOf(date.value).toLocaleDateString(locale(), { weekday: "long" });
      msg = t("res.closedDay", { day: wd });
    } else if (date.value && time.disabled) {
      msg = t("res.noTimesToday");
    }
    warn.textContent = msg;
    warn.hidden = !msg;
  }

  function renderQuickDays() {
    const opts = [[t("res.today"), plusDays(0)], [t("res.tomorrow"), plusDays(1)]];
    [5, 6].forEach(wd => { // próximo viernes y sábado
      const d = nextWeekday(wd);
      if (!opts.some(([, x]) => isoDay(x) === isoDay(d))) {
        const n = d.toLocaleDateString(locale(), { weekday: "short", day: "numeric" }).replace(".", "");
        opts.push([n.charAt(0).toUpperCase() + n.slice(1), d]);
      }
    });
    $("#resQuickDays").innerHTML = opts.map(([label, d]) =>
      `<button type="button" class="reserve__day${date.value === isoDay(d) ? " is-active" : ""}" data-day="${isoDay(d)}">${esc(label)}</button>`).join("");
  }

  function renderZones() {
    $("#resZones").innerHTML = ZONES.map(z => `
      <label class="reserve__pill">
        <input type="radio" name="zone" value="${z.id}"${z.id === zoneSel ? " checked" : ""}>
        <span>${z.icon} ${esc(tr(z.name))}</span>
      </label>`).join("");
  }

  function renderBig() {
    const big = $("#resBig");
    big.innerHTML = t("res.big", { max: MAX });
    big.hidden = !(triedMore && +people.value >= MAX);
  }

  function renderAll() {
    renderQuickDays(); renderTimes(); renderDayWarn(); renderZones(); renderBig();
  }

  function open(trigger) {
    lastFocusRes = trigger || document.activeElement;
    $("#navLinks").classList.remove("is-open");
    $("#navToggle").setAttribute("aria-expanded", "false");
    document.body.classList.remove("modal-open");
    form.hidden = false; done.hidden = true;
    date.min = isoDay(today());
    if (!date.value || date.value < date.min) date.value = isoDay(today());
    clearErrors();
    renderTimes();
    // si hoy ya no quedan horarios (o hoy cierra), proponer el siguiente día abierto
    for (let i = 1; i <= 7 && time.disabled; i++) { date.value = isoDay(plusDays(i)); renderTimes(); }
    renderAll();
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    document.body.classList.add("modal-open");
    setTimeout(() => name.focus({ preventScroll: true }), 50);
  }
  function close() {
    if (dlg.open) dlg.close();
  }
  dlg.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    if (lastFocusRes && document.contains(lastFocusRes)) lastFocusRes.focus({ preventScroll: true });
  });

  function clearErrors() {
    $$(".reserve__error", form).forEach(e => (e.textContent = ""));
    $$("[aria-invalid]", form).forEach(e => e.removeAttribute("aria-invalid"));
  }
  function error(input, key) {
    $(`[data-error-for="${input.id}"]`, form).textContent = t(key);
    input.setAttribute("aria-invalid", "true");
  }

  // Todo lo que diga "Reservar" (data-reserve) abre la ventana
  document.addEventListener("click", e => {
    const opener = e.target.closest("[data-reserve]");
    if (opener) { e.preventDefault(); open(opener); }
  });
  dlg.addEventListener("click", e => {
    if (e.target.closest("[data-reserve-close]")) close();
    if (e.target === dlg) close(); // clic en el fondo oscuro
  });

  $$("[data-res-step]", form).forEach(b => b.addEventListener("click", () => {
    const step = +b.dataset.resStep, cur = parseInt(people.value, 10) || 1;
    if (step > 0 && cur >= MAX) triedMore = true;
    if (step < 0) triedMore = false;
    people.value = Math.min(MAX, Math.max(1, cur + step));
    renderBig();
  }));
  people.addEventListener("input", () => {
    const v = parseInt(people.value, 10);
    if (v > MAX) { people.value = MAX; triedMore = true; }
    renderBig();
  });
  date.addEventListener("change", () => { renderQuickDays(); renderTimes(); renderDayWarn(); });
  $("#resQuickDays").addEventListener("click", e => {
    const b = e.target.closest("[data-day]");
    if (b) { date.value = b.dataset.day; renderQuickDays(); renderTimes(); renderDayWarn(); }
  });
  $("#resZones").addEventListener("change", e => { if (e.target.name === "zone") zoneSel = e.target.value; });

  form.addEventListener("submit", e => {
    e.preventDefault();
    clearErrors();
    const n = name.value.trim().replace(/\s+/g, " ");
    const p = parseInt(people.value, 10);
    let ok = true;
    if (n.length < 2) { error(name, "res.errName"); ok = false; }
    if (!date.value || date.value < isoDay(today())) { error(date, "res.errDate"); ok = false; }
    else if (!hoursFor(date.value)) { error(date, "res.errClosed"); ok = false; }
    if (!time.value) { error(time, "res.errTime"); ok = false; }
    if (!(p >= 1 && p <= MAX)) { error(people, "res.errPeople"); ok = false; }
    if (!ok) { $("[aria-invalid]", form).focus(); return; }

    const day = dayOf(date.value).toLocaleDateString(locale(), { weekday: "long", day: "numeric", month: "long" });
    const zone = ZONES.find(z => z.id === zoneSel);
    // Texto simple con guiones (sin emojis ni viñetas "•": algunos WhatsApp los muestran como "?")
    const msg = [
      t("res.msgIntro", { name: CONFIG.restaurant.name }),
      `- ${t("res.name")}: ${n}`,
      `- ${t("res.date")}: ${day.charAt(0).toUpperCase() + day.slice(1)}`,
      `- ${t("res.time")}: ${fmtSlot(+time.value)}`,
      `- ${t("res.people")}: ${p}`,
      `- ${t("res.zone")}: ${tr(zone.name)}`
    ].join("\n");
    const url = `https://wa.me/${CONFIG.restaurant.reservationsWhatsapp}?text=${encodeURIComponent(msg)}`;

    $("#reserveAgain").href = url;
    window.open(url, "_blank", "noopener");
    form.hidden = true;
    done.hidden = false;
    $("#reserveAgain").focus({ preventScroll: true });
  });

  window.addEventListener("itacate:lang", () => { if (dlg.open) renderAll(); });
}

/* Llena el cotizador con los datos sugeridos por el Sommelier y lleva al usuario ahí */
function prefillQuote(arg) {
  const Q = CONFIG.quote;
  // [[COTIZAR:invitados]] (si llega el formato viejo "zona,invitados,paquete", se toma el número)
  const n = parseInt(String(arg).split(",").map(s => s.trim()).find(s => /^\d+$/.test(s)), 10);
  if (n) $("#guests").value = Math.min(Q.maxGuests, Math.max(Q.minGuests, n));
  calculateQuote();
  $("#eventos").scrollIntoView({ behavior: "smooth" });
  const summary = $(".summary");
  summary.classList.remove("is-highlight"); void summary.offsetWidth; summary.classList.add("is-highlight");
}

/* ==========================================================
   Inicio
   ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  initMural();      // mural de dibujos del restaurante en el fondo (assets/doodle-N.webp)
  initLangSwitch();
  initNav();
  initMenu();
  initModal();
  initQuoter();
  initGallery();
  applyLang();      // pinta todos los textos en el idioma elegido
  initReveal();
  initSommelier();
  // initReserve(); // el restaurante no toma reservaciones (ventana desactivada)
});

/* ==========================================================
   ARQUETIPO 3 · GALERÍA HORIZONTAL — coreografía de scroll
   · Scroll suave en toda la página (Lenis) con la rueda del ratón / trackpad
   · El scroll vertical mueve en horizontal las pistas de menú, historia y galería
   · Parallax horizontal dentro de las pistas y flotantes con velocidad propia (x / y)
   Rendimiento: todas las medidas se toman una sola vez (al cargar / cambiar tamaño);
   durante el scroll solo se lee scrollY y se escriben transform (GPU), una vez por cuadro.
   ========================================================== */
let lenis = null;

function initSmoothScroll() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof window.Lenis !== "function") return;

  lenis = new window.Lenis({
    lerp: 0.085,              // inercia: más bajo = más suave
    wheelMultiplier: 0.9,
    smoothWheel: true,
    syncTouch: false,         // en celular se respeta el scroll nativo
    // dentro de ventanas, chat y menú móvil el scroll es el normal
    prevent: node => !!(node.closest && node.closest(".modal, .som, dialog, .lightbox, .nav__links.is-open"))
  });
  const raf = time => { lenis.raf(time); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);

  // detener el scroll de fondo cuando hay una ventana abierta
  new MutationObserver(() => {
    if (document.body.classList.contains("modal-open")) lenis.stop(); else lenis.start();
  }).observe(document.body, { attributes: true, attributeFilter: ["class"] });

  // enlaces internos (#menu, #eventos…) con el mismo desplazamiento suave
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    // si el clic vino del menú de tres rayas, el scroll estaba en pausa: se reanuda antes de desplazar
    lenis.start();
    requestAnimationFrame(() => lenis.scrollTo(id === "inicio" ? 0 : target, { duration: 1.6 }));
    history.replaceState(null, "", "#" + id);
  });
  // el Sommelier lleva al cotizador con scrollIntoView
  $("#eventos").scrollIntoView = () => lenis.scrollTo($("#eventos"), { duration: 1.6 });
}

function initHorizontal() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; // queda el carrusel nativo
  document.body.classList.add("is-hz");
  const rails = $$("[data-hz]").map(hz => ({
    hz, track: $(".hz__track", hz), pin: $(".hz__pin", hz), bar: $(".hz__progress i", hz), barWrap: $(".hz__progress", hz),
    dist: 0, top: 0, range: 0, pad: 0, items: [],
    free: hz.hasAttribute("data-hz-free") // menú: la página baja normal y los platillos se recorren de lado
  }));
  const pinned = () => rails.filter(r => !r.free); // pistas que se mueven con el scroll vertical (galería)
  const floats = $$(".float").map(el => ({ el, fx: +el.dataset.fx, fy: +el.dataset.fy, top: 0, h: 0 }));
  const tl = $("#timeline");
  let fill = null;
  if (tl) { tl.insertAdjacentHTML("afterbegin", '<i class="tl-fill" aria-hidden="true"></i>'); fill = $(".tl-fill", tl); }
  let vw = innerWidth, vh = innerHeight, tlBox = null;

  const docTop = el => el.getBoundingClientRect().top + scrollY;

  /* En celular (pantalla angosta) el menú y la galería NO se mueven con el scroll
     vertical: la página baja normal y las tarjetas se deslizan con el dedo hacia
     un lado, como un carrusel. En computadora se mantiene la pista horizontal. */
  const swipeMQ = matchMedia("(max-width: 820px)");
  let swipe = false;
  rails.forEach(r => {
    r.scroller = $(".menu-grid, .gallery", r.track);
    if (!r.scroller) return;
    // barra de avance del carrusel en celular
    r.scroller.addEventListener("scroll", () => {
      if (!(swipe || r.free) || !r.bar) return;
      const max = r.scroller.scrollWidth - r.scroller.clientWidth;
      const p = max > 0 ? r.scroller.scrollLeft / max : 0;
      r.bar.style.transform = `scaleX(${Math.max(0.08, p).toFixed(4)})`;
    }, { passive: true });
  });
  const setMode = () => {
    swipe = swipeMQ.matches;
    document.body.classList.toggle("is-hz", !swipe);
    document.body.classList.toggle("hz-swipe", swipe);
    // limpiar lo que deja la pista de computadora (en celular todas; en computadora, la del menú)
    {
      rails.filter(r => swipe || r.free).forEach(r => {
        r.hz.style.height = ""; r.track.style.transform = "";
        if (r.bar) { r.bar.style.transform = "scaleX(0.08)"; r.barWrap.style.opacity = ""; }
        $$(".dish__icon", r.track).forEach(el => { el.style.translate = ""; });
        $$(".shot__media", r.track).forEach(el => { el.style.transform = ""; });
      });
    }
    measure();
  };
  swipeMQ.addEventListener("change", setMode);

  const measure = () => {
    vw = innerWidth; vh = innerHeight;
    if (swipe) {
      floats.forEach(f => { const s = f.el.parentElement; f.top = docTop(s); f.h = s.offsetHeight; });
      update();
      return;
    }
    pinned().forEach(r => {
      const pinH = r.pin.offsetHeight || vh;
      r.dist = Math.max(0, r.track.scrollWidth - vw);
      // pausa al principio y al final: la sección se queda fija un tramo antes de
      // empezar a deslizarse y después de llegar al último platillo, así no te saca
      // del menú de golpe aunque haya pocos platillos
      r.pad = r.dist > 0 ? Math.round(vh * 0.35) : 0;
      r.hz.style.height = `${Math.round(r.dist + 2 * r.pad + pinH)}px`;
    });
    // segunda pasada: las alturas nuevas ya están aplicadas
    pinned().forEach(r => {
      r.top = docTop(r.hz);
      r.range = r.hz.offsetHeight - (r.pin.offsetHeight || vh);
      r.items = $$(".dish:not(.is-hidden), .shot", r.track).map(el => ({
        el, shot: el.classList.contains("shot"), target: $(".dish__icon, .shot__media", el), left: el.offsetLeft, w: el.offsetWidth, k: el.classList.contains("shot") ? 50 : 12
      }));
      if (tl && r.track.contains(tl)) tlBox = { rail: r, left: tl.offsetLeft, w: tl.offsetWidth };
    });
    floats.forEach(f => { const s = f.el.parentElement; f.top = docTop(s); f.h = s.offsetHeight; });
    update();
  };

  const update = () => {
    const y = scrollY;
    if (!swipe) pinned().forEach(r => {
      const p = r.dist > 0 ? Math.min(1, Math.max(0, (y - r.top - r.pad) / r.dist)) : 0;
      const x = -p * r.dist;
      r.track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      if (r.bar) {
        r.bar.style.transform = `scaleX(${p.toFixed(4)})`;
        r.barWrap.style.opacity = Math.min(1, p * 25, (1 - p) * 25).toFixed(2); // aparece/desaparece en los extremos
      }
      const onScreen = y + vh > r.top - 50 && y < r.top + r.hz.offsetHeight + 50;
      if (!onScreen) return;
      // parallax horizontal: el contenido de cada tarjeta va más lento que la tarjeta
      r.items.forEach(it => {
        const left = it.left + x;
        if (left + it.w < -100 || left > vw + 100) return;
        const off = (left + it.w / 2 - vw / 2) / vw; // -1 … 1
        const hx = (-off * it.k).toFixed(2);
        // fotos: se mueve la capa de la imagen (GPU); platillos: el ícono
        if (it.shot) it.target.style.transform = `translate3d(${hx}px, 0, 0)`;
        else it.target.style.translate = `${hx}px 0`;
      });
      // línea de tiempo: se llena conforme avanza la pista
      if (fill && tlBox && tlBox.rail === r) {
        // si la pista cabe en pantalla (no se desliza), la línea se llena al bajar
        const tp = r.dist < 1
          ? Math.min(1, Math.max(0, (y + vh * 0.85 - r.top) / (vh * 0.7)))
          : Math.min(1, Math.max(0, (vw * 0.75 - (tlBox.left + x)) / tlBox.w));
        fill.style.transform = `scaleX(${tp.toFixed(4)})`;
      }
    });
    // flotantes: cada uno con su velocidad horizontal y vertical
    floats.forEach(f => {
      if (f.top + f.h < y - 100 || f.top > y + vh + 100) return;
      const prog = (f.top + f.h / 2 - y - vh / 2) / vh;
      f.el.style.transform = `translate3d(${(-prog * f.fx * 600).toFixed(2)}px, ${(-prog * f.fy * 600).toFixed(2)}px, 0)`;
    });
  };

  let tick = false;
  addEventListener("scroll", () => {
    if (tick) return;
    tick = true;
    requestAnimationFrame(() => { tick = false; update(); });
  }, { passive: true });

  // re-medir solo cuando de verdad cambia el diseño (en celular la barra del navegador
  // cambia la altura al hacer scroll: eso no debe recalcular nada)
  let lastW = innerWidth, lastH = innerHeight, rTimer = null;
  addEventListener("resize", () => {
    if (innerWidth === lastW && Math.abs(innerHeight - lastH) < 160) return;
    lastW = innerWidth; lastH = innerHeight;
    clearTimeout(rTimer); rTimer = setTimeout(measure, 120);
  });
  let mTimer = null;
  // si hay un cambio de sección del menú pendiente, espera a que termine y te regresa a tu lugar
  const soon = (ms = 60) => {
    clearTimeout(mTimer);
    mTimer = setTimeout(() => { measure(); restoreMenuSpot(); }, keep !== null ? Math.max(ms, 340) : ms);
  };
  const ro = new ResizeObserver(() => soon());
  rails.forEach(r => ro.observe(r.track));
  $$("main > section").forEach(s => ro.observe(s));
  // al cambiar de sección del menú la pista cambia de largo: se guarda cuánto
  // ibas deslizado y, ya medida la nueva, te deja en el mismo punto del menú
  // (antes, con pocas opciones, la página se encogía y te mandaba más abajo)
  const menuRail = rails.find(r => r.hz.closest("#menu"));
  let keep = null;
  const keepMenuSpot = () => {
    if (!menuRail) return;
    if (swipe || menuRail.free) {
      // en celular: al cambiar de sección, el carrusel vuelve al primer platillo
      keep = null;
      requestAnimationFrame(() => { if (menuRail.scroller) menuRail.scroller.scrollLeft = 0; });
      return;
    }
    const y = scrollY, r = menuRail;
    if (y < r.top || y > r.top + r.range) { keep = null; return; }
    keep = Math.min(r.dist, Math.max(0, y - r.top - r.pad));
  };
  const restoreMenuSpot = () => {
    if (keep === null || !menuRail) return;
    const r = menuRail;
    const y = r.top + r.pad + Math.min(keep, r.dist);
    keep = null;
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y);
    update();
  };
  const remeasureMenu = () => { keepMenuSpot(); soon(340); };
  $("#menuFilters").addEventListener("click", e => { if (e.target.closest(".filter")) remeasureMenu(); });
  $("#menuFilters").addEventListener("change", remeasureMenu);
  $("#dietFilters").addEventListener("click", e => { if (e.target.closest("[data-diet]")) remeasureMenu(); });
  addEventListener("itacate:lang", () => soon());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => soon(0));
  addEventListener("load", () => soon(0));
  setMode();
}

/* Barra y flechas del menú: recorren los platillos de lado sin mover la página.
   La barra se puede arrastrar o tocar en cualquier punto; las flechas avanzan
   lo que cabe en pantalla. Si todos los platillos caben, la barra se esconde. */
function initMenuNav() {
  const nav = $("#menuNav"), grid = $("#menuGrid");
  if (!nav || !grid) return;
  const bar = $(".hz-nav__bar", nav), thumb = $(".hz-nav__thumb", nav);
  const [prev, next] = $$(".hz-nav__btn", nav);
  const max = () => Math.max(0, grid.scrollWidth - grid.clientWidth);
  const paint = () => {
    const m = max();
    nav.hidden = m < 4;
    if (nav.hidden) return;
    const bw = bar.clientWidth;
    const tw = Math.max(44, bw * grid.clientWidth / grid.scrollWidth);
    const p = grid.scrollLeft / m;
    thumb.style.width = `${tw}px`;
    thumb.style.transform = `translateX(${((bw - tw) * p).toFixed(1)}px)`;
    prev.disabled = grid.scrollLeft < 4;
    next.disabled = grid.scrollLeft > m - 4;
    bar.setAttribute("aria-valuenow", Math.round(p * 100));
  };
  // las flechas avanzan casi una pantalla de platillos
  const step = dir => {
    const card = $(".dish:not(.is-hidden)", grid);
    const w = card ? card.offsetWidth + parseFloat(getComputedStyle(grid).columnGap || 16) : 320;
    const n = Math.max(1, Math.floor(grid.clientWidth / w));
    grid.scrollBy({ left: dir * n * w, behavior: "smooth" });
  };
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  // arrastrar la barra (o tocarla en cualquier punto)
  let drag = null;
  const toScroll = clientX => {
    const r = bar.getBoundingClientRect(), tw = thumb.offsetWidth;
    const p = Math.min(1, Math.max(0, (clientX - r.left - drag) / Math.max(1, r.width - tw)));
    grid.style.scrollSnapType = "none"; grid.style.scrollBehavior = "auto"; // sin imán ni retraso mientras se arrastra
    grid.scrollLeft = p * max();
  };
  bar.addEventListener("pointerdown", e => {
    const tr = thumb.getBoundingClientRect();
    drag = (e.clientX >= tr.left && e.clientX <= tr.right) ? e.clientX - tr.left : thumb.offsetWidth / 2;
    bar.setPointerCapture(e.pointerId);
    bar.classList.add("is-drag");
    toScroll(e.clientX);
    e.preventDefault();
  });
  bar.addEventListener("pointermove", e => { if (drag !== null) toScroll(e.clientX); });
  const end = () => { if (drag === null) return; drag = null; bar.classList.remove("is-drag"); grid.style.scrollSnapType = ""; grid.style.scrollBehavior = ""; };
  bar.addEventListener("pointerup", end);
  bar.addEventListener("pointercancel", end);
  // teclado: flechas izquierda/derecha sobre la barra
  bar.tabIndex = 0;
  bar.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { step(1); e.preventDefault(); }
    if (e.key === "ArrowLeft") { step(-1); e.preventDefault(); }
  });
  grid.addEventListener("scroll", paint, { passive: true });
  new ResizeObserver(paint).observe(grid);
  // al cambiar de apartado del menú o de filtro, se vuelve a medir
  const later = () => setTimeout(paint, 380);
  $("#menuFilters").addEventListener("click", later);
  $("#menuFilters").addEventListener("change", later);
  $("#dietFilters").addEventListener("click", later);
  addEventListener("load", paint);
  paint();
}

document.addEventListener("DOMContentLoaded", () => { initSmoothScroll(); initHorizontal(); initMenuNav(); });

/* ==========================================================
   MURAL DE FONDO · los dibujos del restaurante
   Dos franjas verticales (izquierda y derecha) que se repiten sin costuras.
   Los dibujos se enciman un poco, se giran levemente y se cortan con el borde
   de la pantalla, así se leen como un solo mural pintado en la pared y no
   como imágenes sueltas. Cada franja sube a distinta velocidad (profundidad).
   Rendimiento: solo se mueve cada franja con transform (GPU), una vez por cuadro.
   ========================================================== */
const MURAL = {
  // tamaño real de cada assets/doodle-N.webp: [ancho, alto]
  art: {
    1: [820, 615], 2: [820, 772], 3: [604, 820], 4: [820, 570],
    5: [630, 820], 6: [565, 820], 7: [689, 820], 8: [732, 820]
  },
  // orden en cada franja: [dibujo, giro en grados, desplazamiento lateral en %]
  left:  [[1, -3, 8], [5, 2, -6], [4, -2, 10], [7, 3, -4]],
  right: [[2, 3, -8], [6, -2, 6], [3, 2, -10], [8, -3, 4]],
  speed: { left: 0.24, right: 0.36 }
};

function initMural() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const strip = side => {
    const items = MURAL[side].map(([n, rot, dx]) => {
      const [w, h] = MURAL.art[n];
      return `<img class="mural__art" src="./assets/doodle-${n}.webp" width="${w}" height="${h}" alt="" decoding="async" style="--rot:${rot}deg;--dx:${dx}%">`;
    }).join("");
    // tres copias seguidas: al terminar la primera empieza la siguiente, sin salto (cubre pantallas muy altas)
    return `<div class="mural__col mural__col--${side}"><div class="mural__strip">${items}</div><div class="mural__strip">${items}</div><div class="mural__strip">${items}</div></div>`;
  };
  document.body.insertAdjacentHTML("afterbegin", `<div class="mural" aria-hidden="true">${strip("left")}${strip("right")}</div>`);

  const cols = ["left", "right"].map(side => ({
    el: $(`.mural__col--${side}`), strip: $(`.mural__col--${side} .mural__strip`), speed: MURAL.speed[side], h: 0
  }));
  const move = () => {
    const y = reduce.matches ? 0 : window.scrollY;
    cols.forEach(c => {
      if (!c.h) return;
      c.el.style.transform = `translate3d(0, ${(-((y * c.speed) % c.h)).toFixed(1)}px, 0)`;
    });
  };
  const measure = () => { cols.forEach(c => { c.h = c.strip.offsetHeight; }); move(); };
  let tick = false;
  addEventListener("scroll", () => {
    if (tick) return;
    tick = true;
    requestAnimationFrame(() => { tick = false; move(); });
  }, { passive: true });
  let lastW = innerWidth;
  addEventListener("resize", () => { if (innerWidth !== lastW) { lastW = innerWidth; measure(); } });
  $$(".mural__art").forEach(img => img.addEventListener("load", measure, { once: true }));
  measure();
}
