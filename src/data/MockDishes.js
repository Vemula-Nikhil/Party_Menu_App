
const MockDishes = [
  {
    "id": 1,
    "name": "Butter Chicken",
    "description": "Creamy tomato-based chicken curry.",
    "image": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Chicken", "quantity": "500g" },
      { "name": "Tomato puree", "quantity": "1 cup" },
      { "name": "Butter", "quantity": "2 tbsp" },
      { "name": "Cream", "quantity": "1/2 cup" }
    ]
  },
  {
    "id": 2,
    "name": "Paneer Tikka",
    "description": "Grilled marinated paneer with veggies.",
    "image": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "STARTER",
    "type": "VEG",
    "ingredients": [
      { "name": "Paneer", "quantity": "200g" },
      { "name": "Yogurt", "quantity": "1/2 cup" },
      { "name": "Capsicum", "quantity": "1 medium" },
      { "name": "Onion", "quantity": "1 medium" }
    ]
  },
  {
    "id": 3,
    "name": "Masala Dosa",
    "description": "Crispy rice-lentil crepe filled with spiced potatoes.",
    "image": "https://images.unsplash.com/photo-1519864600265-abb2371351d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Rice", "quantity": "1 cup" },
      { "name": "Urad dal", "quantity": "1/2 cup" },
      { "name": "Potato", "quantity": "2 medium" },
      { "name": "Onion", "quantity": "1 medium" }
    ]
  },
  {
    "id": 4,
    "name": "Chicken Biryani",
    "description": "Fragrant rice with spiced chicken and saffron.",
    "image": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Chicken", "quantity": "400g" },
      { "name": "Basmati Rice", "quantity": "1 cup" },
      { "name": "Yogurt", "quantity": "1/2 cup" },
      { "name": "Biryani Masala", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 5,
    "name": "Palak Paneer",
    "description": "Spinach gravy with paneer cubes.",
    "image": "https://images.unsplash.com/photo-1523987355523-c7e7b9550852?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Spinach", "quantity": "200g" },
      { "name": "Paneer", "quantity": "200g" },
      { "name": "Tomato", "quantity": "1 medium" },
      { "name": "Onion", "quantity": "1 medium" }
    ]
  },
  {
    "id": 6,
    "name": "Chole",
    "description": "Spicy chickpea curry.",
    "image": "https://images.unsplash.com/photo-1514986888952-b3cdb1600f35?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Chickpeas", "quantity": "1 cup" },
      { "name": "Tomato", "quantity": "1 large" },
      { "name": "Onion", "quantity": "1 large" },
      { "name": "Chole Masala", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 7,
    "name": "Fish Curry",
    "description": "Coconut-based fish curry.",
    "image": "https://images.unsplash.com/photo-1519865631808-c9744c3e9f17?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Fish", "quantity": "300g" },
      { "name": "Coconut Milk", "quantity": "1 cup" },
      { "name": "Tomato", "quantity": "1 medium" },
      { "name": "Onion", "quantity": "1 medium" }
    ]
  },
  {
    "id": 8,
    "name": "Aloo Gobi",
    "description": "Dry curry of potato and cauliflower.",
    "image": "https://images.unsplash.com/photo-1547592180-1704e4e31b9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Potato", "quantity": "2 medium" },
      { "name": "Cauliflower", "quantity": "1 small" },
      { "name": "Tomato", "quantity": "1 medium" },
      { "name": "Garam Masala", "quantity": "1 tsp" }
    ]
  },
  {
    "id": 9,
    "name": "Tandoori Chicken",
    "description": "Chargrilled spiced chicken.",
    "image": "https://images.unsplash.com/photo-1502741126161-b048400d98b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "STARTER",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Chicken", "quantity": "4 drumsticks" },
      { "name": "Yogurt", "quantity": "1/2 cup" },
      { "name": "Tandoori Masala", "quantity": "2 tbsp" },
      { "name": "Lemon Juice", "quantity": "1 tbsp" }
    ]
  },
  {
    "id": 10,
    "name": "Dahi Vada",
    "description": "Lentil fritters soaked in yogurt.",
    "image": "https://images.unsplash.com/photo-1590080877037-7c2c49fbdc3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "STARTER",
    "type": "VEG",
    "ingredients": [
      { "name": "Urad dal", "quantity": "1 cup" },
      { "name": "Yogurt", "quantity": "2 cups" },
      { "name": "Cumin powder", "quantity": "1 tsp" },
      { "name": "Tamarind chutney", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 11,
    "name": "Samosa",
    "description": "Fried pastry with spicy potato filling.",
    "image": "https://images.unsplash.com/photo-1576767467076-63e21ff38a3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "STARTER",
    "type": "VEG",
    "ingredients": [
      { "name": "Potato", "quantity": "2 medium" },
      { "name": "Peas", "quantity": "1/2 cup" },
      { "name": "Maida", "quantity": "1 cup" },
      { "name": "Garam Masala", "quantity": "1 tsp" }
    ]
  },
  {
    "id": 12,
    "name": "Rajma",
    "description": "North Indian red kidney bean curry.",
    "image": "https://images.unsplash.com/photo-1517685352821-92cf88aee5a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Rajma", "quantity": "1 cup" },
      { "name": "Onion", "quantity": "1 large" },
      { "name": "Tomato", "quantity": "1 large" },
      { "name": "Cream", "quantity": "1/2 cup" }
    ]
  },
  {
    "id": 13,
    "name": "Gajar Halwa",
    "description": "Traditional Indian carrot pudding.",
    "image": "https://images.unsplash.com/photo-1512058564366-c9e5d3fb4161?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "DESSERT",
    "type": "VEG",
    "ingredients": [
      { "name": "Carrot", "quantity": "3 medium" },
      { "name": "Milk", "quantity": "1 cup" },
      { "name": "Sugar", "quantity": "1/2 cup" },
      { "name": "Ghee", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 14,
    "name": "Dal Makhani",
    "description": "Creamy black lentil curry.",
    "image": "https://images.unsplash.com/photo-1520342861086-753c3be90f42?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Urad dal", "quantity": "1 cup" },
      { "name": "Rajma", "quantity": "1/2 cup" },
      { "name": "Cream", "quantity": "1/2 cup" },
      { "name": "Butter", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 15,
    "name": "Prawn Masala",
    "description": "Spicy prawn curry.",
    "image": "https://images.unsplash.com/photo-1562967916-eb82221dfb37?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Prawns", "quantity": "300g" },
      { "name": "Onion", "quantity": "1 large" },
      { "name": "Tomato", "quantity": "1 large" },
      { "name": "Spices", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 16,
    "name": "Mutton Rogan Josh",
    "description": "Kashmiri lamb curry.",
    "image": "https://images.unsplash.com/photo-1506416225907-7c38efb48c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Mutton", "quantity": "400g" },
      { "name": "Yogurt", "quantity": "1/2 cup" },
      { "name": "Onion", "quantity": "1 large" },
      { "name": "Spices", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 17,
    "name": "Seviyan Kheer",
    "description": "Vermicelli milk pudding.",
    "image": "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "DESSERT",
    "type": "VEG",
    "ingredients": [
      { "name": "Vermicelli", "quantity": "1 cup" },
      { "name": "Milk", "quantity": "2 cups" },
      { "name": "Sugar", "quantity": "1/2 cup" },
      { "name": "Cardamom", "quantity": "2 tsp" }
    ]
  },
  {
    "id": 18,
    "name": "Bhindi Masala",
    "description": "Spicy okra stir-fry.",
    "image": "https://images.unsplash.com/photo-1534061722172-7f2c98e3889f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Bhindi", "quantity": "200g" },
      { "name": "Onion", "quantity": "1 large" },
      { "name": "Tomato", "quantity": "1 medium" },
      { "name": "Spices", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 19,
    "name": "Egg Curry",
    "description": "Eggs in spicy tomato onion gravy.",
    "image": "https://images.unsplash.com/photo-1464306076886-deb9b8ca15b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Eggs", "quantity": "4" },
      { "name": "Onion", "quantity": "2 medium" },
      { "name": "Tomato", "quantity": "2 medium" },
      { "name": "Spices", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 20,
    "name": "Veg Pulao",
    "description": "Basmati rice with mixed vegetables.",
    "image": "https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Basmati Rice", "quantity": "1 cup" },
      { "name": "Peas", "quantity": "1/2 cup" },
      { "name": "Carrot", "quantity": "1 medium" },
      { "name": "Beans", "quantity": "1/2 cup" }
    ]
  },
  {
    "id": 21,
    "name": "Papdi Chaat",
    "description": "Crispy wafers, potatoes, chutneys & yogurt.",
    "image": "https://images.unsplash.com/photo-1559561852-718bb226c7d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "STARTER",
    "type": "VEG",
    "ingredients": [
      { "name": "Papdi", "quantity": "20" },
      { "name": "Potatoes", "quantity": "2 medium" },
      { "name": "Yogurt", "quantity": "1 cup" },
      { "name": "Tamarind chutney", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 22,
    "name": "Malai Kofta",
    "description": "Paneer-potato balls in creamy gravy.",
    "image": "https://images.unsplash.com/photo-1530753792624-61655d2770b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Paneer", "quantity": "100g" },
      { "name": "Potato", "quantity": "1 large" },
      { "name": "Cream", "quantity": "1/2 cup" },
      { "name": "Tomato", "quantity": "1 large" }
    ]
  },
  {
    "id": 23,
    "name": "Chicken 65",
    "description": "Crispy spicy fried chicken.",
    "image": "https://images.unsplash.com/photo-1576561457939-cc70e7934490?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "STARTER",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Chicken", "quantity": "250g" },
      { "name": "Yogurt", "quantity": "1/2 cup" },
      { "name": "Cornflour", "quantity": "2 tbsp" },
      { "name": "Spices", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 24,
    "name": "Vegetable Korma",
    "description": "Mixed vegetables in creamy curry.",
    "image": "https://images.unsplash.com/photo-1519864600265-abb2371351d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Potato", "quantity": "1 medium" },
      { "name": "Carrot", "quantity": "1 medium" },
      { "name": "Beans", "quantity": "1/2 cup" },
      { "name": "Cream", "quantity": "1/2 cup" }
    ]
  },
  {
    "id": 25,
    "name": "Kadai Paneer",
    "description": "Paneer in tomato capsicum gravy.",
    "image": "https://images.unsplash.com/photo-1562967916-eb82221dfb37?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "ingredients": [
      { "name": "Paneer", "quantity": "200g" },
      { "name": "Tomato", "quantity": "2 medium" },
      { "name": "Capsicum", "quantity": "1 large" },
      { "name": "Spices", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 26,
    "name": "Bhel Puri",
    "description": "Mumbai-style crunchy snack.",
    "image": "https://images.unsplash.com/photo-1495195134817-aeb325a55b65?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "STARTER",
    "type": "VEG",
    "ingredients": [
      { "name": "Puffed rice", "quantity": "2 cups" },
      { "name": "Sev", "quantity": "1/2 cup" },
      { "name": "Potato", "quantity": "1 medium" },
      { "name": "Tamarind chutney", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 27,
    "name": "Ras Malai",
    "description": "Soft paneer balls in cardamom milk.",
    "image": "https://images.unsplash.com/photo-1512058564366-c9e5d3fb4161?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "DESSERT",
    "type": "VEG",
    "ingredients": [
      { "name": "Paneer", "quantity": "200g" },
      { "name": "Milk", "quantity": "2 cups" },
      { "name": "Sugar", "quantity": "1/2 cup" },
      { "name": "Cardamom", "quantity": "2 tsp" }
    ]
  },
  {
    "id": 28,
    "name": "Fish Amritsari",
    "description": "Crispy fried fish.",
    "image": "https://images.unsplash.com/photo-1519865631808-c9744c3e9f17?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "STARTER",
    "type": "NON-VEG",
    "ingredients": [
      { "name": "Fish Fillet", "quantity": "200g" },
      { "name": "Gram flour", "quantity": "1/2 cup" },
      { "name": "Lemon juice", "quantity": "1 tbsp" },
      { "name": "Spices", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 29,
    "name": "Gulab Jamun",
    "description": "Fried milk balls in sugar syrup.",
    "image": "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "DESSERT",
    "type": "VEG",
    "ingredients": [
      { "name": "Khoya", "quantity": "200g" },
      { "name": "Sugar", "quantity": "1 cup" },
      { "name": "Cardamom", "quantity": "1 tsp" },
      { "name": "Ghee", "quantity": "2 tbsp" }
    ]
  },
  {
    "id": 30,
    "name": "Kheer",
    "description": "Creamy rice pudding.",
    "image": "https://images.unsplash.com/photo-1464306076886-deb9b8ca15b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80",
    "mealType": "DESSERT",
    "type": "VEG",
    "ingredients": [
      { "name": "Rice", "quantity": "1/2 cup" },
      { "name": "Milk", "quantity": "2 cups" },
      { "name": "Sugar", "quantity": "1/2 cup" },
      { "name": "Cardamom", "quantity": "1 tsp" }
    ]
  }
];

export default MockDishes