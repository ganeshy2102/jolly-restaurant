/**
 * Complete Original Restaurant Food Menu — Jolly Bar Restaurant & Dhaba
 * ---------------------------------------------------------------------------
 * Extracted directly from the two original printed food menu photographs.
 * Total items: 82 across 8 categories.
 *
 * To update a price or dish name, simply edit the item below and save.
 */

const MENU_CONFIG = {
  categories: [
    "Veg Curries",
    "Non-Veg Curries",
    "Veg Starters",
    "Non-Veg Starters",
    "Egg Items",
    "Rice Items",
    "Rotis",
    "Extra Items"
  ]
};

const MENU_ITEMS = [
  /* =========================================================================
     1. VEG CURRIES (14 items)
     ========================================================================= */
  { id: "dal-curry", name: "Dal Curry", category: "Veg Curries", categoryGroup: "Curries", dietary: "veg", price: 119, quantity: "" },
  { id: "chenna-curry", name: "Chenna Curry", category: "Veg Curries", categoryGroup: "Curries", dietary: "veg", price: 119, quantity: "" },
  { id: "batani-curry", name: "Batani Curry", category: "Veg Curries", categoryGroup: "Curries", dietary: "veg", price: 119, quantity: "" },
  { id: "tamota-curry", name: "Tamota Curry", category: "Veg Curries", categoryGroup: "Curries", dietary: "veg", price: 119, quantity: "" },
  { id: "palak-curry", name: "Palak Curry", category: "Veg Curries", categoryGroup: "Curries", dietary: "veg", price: 119, quantity: "" },
  { id: "dal-palak", name: "Dal Palak", category: "Veg Curries", categoryGroup: "Curries", dietary: "veg", price: 119, quantity: "" },
  { id: "dal-tadka", name: "Dal Tadka", category: "Veg Curries", categoryGroup: "Curries", dietary: "veg", price: 119, quantity: "" },
  { id: "palak-paneer", name: "Palak Paneer", category: "Veg Curries", categoryGroup: "Curries", dietary: "veg", price: 139, quantity: "" },
  { id: "paneer-masala", name: "Paneer Masala", category: "Veg Curries", categoryGroup: "Curries", dietary: "veg", price: 179, quantity: "" },
  { id: "methi-chaman", name: "Methi Chaman", category: "Veg Curries", categoryGroup: "Curries", dietary: "veg", price: 179, quantity: "" },
  { id: "paneer-butter-masala", name: "Paneer Butter Masala", category: "Veg Curries", categoryGroup: "Curries", dietary: "veg", price: 199, quantity: "" },
  { id: "mushroom-curry", name: "Mushroom Curry", category: "Veg Curries", categoryGroup: "Curries", dietary: "veg", price: 199, quantity: "" },
  { id: "kaju-paneer-curry", name: "Kaju Paneer", category: "Veg Curries", categoryGroup: "Curries", dietary: "veg", price: 219, quantity: "" },
  { id: "kaju-curry", name: "Kaju Curry", category: "Veg Curries", categoryGroup: "Curries", dietary: "veg", price: 219, quantity: "" },

  /* =========================================================================
     2. NON-VEG CURRIES (14 items)
     ========================================================================= */
  { id: "chicken-bone-curry", name: "Chicken Bone Curry", category: "Non-Veg Curries", categoryGroup: "Curries", dietary: "non-veg", price: 119, quantity: "" },
  { id: "kamuju-pitta-curry", name: "Kamuju Pitta Curry", category: "Non-Veg Curries", categoryGroup: "Curries", dietary: "non-veg", price: 119, quantity: "" },
  { id: "chicken-bl-curry", name: "Chicken B/L Curry", category: "Non-Veg Curries", categoryGroup: "Curries", dietary: "non-veg", price: 249, quantity: "" },
  { id: "chicken-mogalai", name: "Chicken Mogalai", category: "Non-Veg Curries", categoryGroup: "Curries", dietary: "non-veg", price: 279, quantity: "" },
  { id: "chicken-rambha", name: "Chicken Rambha", category: "Non-Veg Curries", categoryGroup: "Curries", dietary: "non-veg", price: 279, quantity: "" },
  { id: "chicken-hyderabad", name: "Chicken Hyderabad", category: "Non-Veg Curries", categoryGroup: "Curries", dietary: "non-veg", price: 279, quantity: "" },
  { id: "panjab-chicken", name: "Panjab Chicken", category: "Non-Veg Curries", categoryGroup: "Curries", dietary: "non-veg", price: 279, quantity: "" },
  { id: "lollipop-curry", name: "Lollipop Curry", category: "Non-Veg Curries", categoryGroup: "Curries", dietary: "non-veg", price: 299, quantity: "" },
  { id: "ginger-chicken", name: "Ginger Chicken", category: "Non-Veg Curries", categoryGroup: "Curries", dietary: "non-veg", price: 299, quantity: "" },
  { id: "prawns-curry", name: "Prawns Curry", category: "Non-Veg Curries", categoryGroup: "Curries", dietary: "non-veg", price: 319, quantity: "" },
  { id: "kaju-chicken-curry", name: "Kaju Chicken Curry", category: "Non-Veg Curries", categoryGroup: "Curries", dietary: "non-veg", price: 349, quantity: "" },
  { id: "rajadhani-chicken", name: "Rajadhani Chicken", category: "Non-Veg Curries", categoryGroup: "Curries", dietary: "non-veg", price: 349, quantity: "" },
  { id: "nellore-chicken", name: "Nellore Chicken", category: "Non-Veg Curries", categoryGroup: "Curries", dietary: "non-veg", price: 349, quantity: "" },
  { id: "jolly-dhaba-spl-curry", name: "Jolly Dhaba SPL Curry", category: "Non-Veg Curries", categoryGroup: "Curries", dietary: "non-veg", price: 349, quantity: "" },

  /* =========================================================================
     3. VEG STARTERS (17 items)
     ========================================================================= */
  { id: "channa-roast", name: "Channa Roast", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 109, quantity: "" },
  { id: "channa-fry", name: "Channa Fry", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 119, quantity: "" },
  { id: "green-piece-roast", name: "Green Piece Roast", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 119, quantity: "" },
  { id: "green-piece-fry", name: "Green Piece Fry", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 119, quantity: "" },
  { id: "gobi-fry", name: "Gobi Fry", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 149, quantity: "" },
  { id: "gobi-chilly", name: "Gobi Chilly", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 149, quantity: "" },
  { id: "gobi-65", name: "Gobi 65", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 149, quantity: "" },
  { id: "gobi-pakoda", name: "Gobi Pakoda", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 149, quantity: "" },
  { id: "gobi-manchurian", name: "Gobi Manchurian", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 149, quantity: "" },
  { id: "paneer-fry", name: "Paneer Fry", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 199, quantity: "" },
  { id: "paneer-chilly", name: "Paneer Chilly", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 199, quantity: "" },
  { id: "paneer-65", name: "Paneer 65", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 199, quantity: "" },
  { id: "paneer-manchurian", name: "Paneer Manchurian", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 199, quantity: "" },
  { id: "mushroom-fry", name: "Mushroom Fry", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 199, quantity: "" },
  { id: "mushroom-chilly", name: "Mushroom Chilly", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 199, quantity: "" },
  { id: "mushroom-65", name: "Mushroom 65", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 199, quantity: "" },
  { id: "kaju-paneer-starter", name: "Kaju Paneer", category: "Veg Starters", categoryGroup: "Starters", dietary: "veg", price: 249, quantity: "" },

  /* =========================================================================
     4. NON-VEG STARTERS (17 items)
     ========================================================================= */
  { id: "leg-piece-roast", name: "Leg Piece Roast", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 79, quantity: "1 PC" },
  { id: "leg-piece-curry", name: "Leg Piece Curry", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 99, quantity: "1 PC" },
  { id: "leg-piece-fry", name: "Leg Piece Fry", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 99, quantity: "1 PC" },
  { id: "chicken-fry", name: "Chicken Fry", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 119, quantity: "" },
  { id: "kamuju-roast", name: "Kamuju Roast", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 119, quantity: "" },
  { id: "bone-roast", name: "Bone Roast", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 149, quantity: "" },
  { id: "chicken-bl-fry", name: "Chicken B/L Fry", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 229, quantity: "" },
  { id: "chilly-chicken", name: "Chilly Chicken", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 249, quantity: "" },
  { id: "pepper-chicken", name: "Pepper Chicken", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 249, quantity: "" },
  { id: "chicken-65", name: "Chicken 65", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 249, quantity: "" },
  { id: "chicken-manchurian", name: "Chicken Manchurian", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 249, quantity: "" },
  { id: "tiger-chicken", name: "Tiger Chicken", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 279, quantity: "" },
  { id: "dragon-chicken", name: "Dragon Chicken", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 299, quantity: "" },
  { id: "lolipop-roast", name: "Lolipop Roast", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 299, quantity: "" },
  { id: "lolipop-fry-masala", name: "Lolipop Fry/Masala", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 299, quantity: "6 PC" },
  { id: "prawns-roast", name: "Prawns Roast", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 299, quantity: "" },
  { id: "prawns-fry", name: "Prawns Fry", category: "Non-Veg Starters", categoryGroup: "Starters", dietary: "non-veg", price: 319, quantity: "" },

  /* =========================================================================
     5. EGG ITEMS (7 items)
     ========================================================================= */
  { id: "egg-omelete", name: "Egg Omelete", category: "Egg Items", categoryGroup: "Egg Items", dietary: "egg", price: 49, quantity: "" },
  { id: "two-eggs-off-boil", name: "2 Eggs Off Boil", category: "Egg Items", categoryGroup: "Egg Items", dietary: "egg", price: 49, quantity: "" },
  { id: "egg-burji", name: "Egg Burji", category: "Egg Items", categoryGroup: "Egg Items", dietary: "egg", price: 99, quantity: "" },
  { id: "anda-curry", name: "Anda Curry", category: "Egg Items", categoryGroup: "Egg Items", dietary: "egg", price: 119, quantity: "" },
  { id: "anda-keema", name: "Anda Keema", category: "Egg Items", categoryGroup: "Egg Items", dietary: "egg", price: 119, quantity: "" },
  { id: "anda-tamota", name: "Anda Tamota", category: "Egg Items", categoryGroup: "Egg Items", dietary: "egg", price: 119, quantity: "" },
  { id: "egg-chilly", name: "Egg Chilly", category: "Egg Items", categoryGroup: "Egg Items", dietary: "egg", price: 139, quantity: "" },

  /* =========================================================================
     6. RICE ITEMS (9 items)
     ========================================================================= */
  { id: "veg-fried-rice", name: "Veg Fried Rice", category: "Rice Items", categoryGroup: "Rice Items", dietary: "veg", price: 79, quantity: "" },
  { id: "ghee-rice", name: "Ghee Rice", category: "Rice Items", categoryGroup: "Rice Items", dietary: "veg", price: 99, quantity: "" },
  { id: "jeera-rice", name: "Jeera Rice", category: "Rice Items", categoryGroup: "Rice Items", dietary: "veg", price: 99, quantity: "" },
  { id: "egg-fried-rice", name: "Egg Fried Rice", category: "Rice Items", categoryGroup: "Rice Items", dietary: "egg", price: 99, quantity: "" },
  { id: "chicken-fried-rice", name: "Chicken Fried Rice", category: "Rice Items", categoryGroup: "Rice Items", dietary: "non-veg", price: 119, quantity: "" },
  { id: "gobi-fried-rice", name: "Gobi Fried Rice", category: "Rice Items", categoryGroup: "Rice Items", dietary: "veg", price: 119, quantity: "" },
  { id: "mushroom-fried-rice", name: "Mushroom Fried Rice", category: "Rice Items", categoryGroup: "Rice Items", dietary: "veg", price: 119, quantity: "" },
  { id: "paneer-fried-rice", name: "Paneer Fried Rice", category: "Rice Items", categoryGroup: "Rice Items", dietary: "veg", price: 149, quantity: "" },
  { id: "kaju-fried-rice", name: "Kaju Fried Rice", category: "Rice Items", categoryGroup: "Rice Items", dietary: "veg", price: 179, quantity: "" },

  /* =========================================================================
     7. ROTIS (2 items)
     ========================================================================= */
  { id: "roti", name: "Roti", category: "Rotis", categoryGroup: "Rotis", dietary: "veg", price: 7, quantity: "" },
  { id: "punga-roti", name: "Punga Roti", category: "Rotis", categoryGroup: "Rotis", dietary: "veg", price: 10, quantity: "" },

  /* =========================================================================
     8. EXTRA ITEMS (2 items)
     ========================================================================= */
  { id: "nalla", name: "Nalla", category: "Extra Items", categoryGroup: "Extra Items", dietary: "non-veg", price: 39, quantity: "" },
  { id: "bhoti", name: "Bhoti", category: "Extra Items", categoryGroup: "Extra Items", dietary: "non-veg", price: 49, quantity: "" }
];
