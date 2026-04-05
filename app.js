const restaurants = [
  {
    "image": "tenth",
    "name": "Golden Spoon",
    "rating": 1,
    "food_type": "Thai",
    "Price_for_two": 2176,
    "location": "Ratlam",
    "distance": 10,
    "offers": 17,
    "alcohol": true,
    "restaurant_open_time": 11,
    "Restaurant_close_time": 23
  },
  {
    "image": "fifth",
    "name": "Royal Bites",
    "rating": 4,
    "food_type": "Thai",
    "Price_for_two": 2144,
    "location": "Ujjain",
    "distance": 4,
    "offers": 16,
    "alcohol": false,
    "restaurant_open_time": 19,
    "Restaurant_close_time": 7
  },
  {
    "image": "second",
    "name": "Urban Tandoor",
    "rating": 5,
    "food_type": "Chinese",
    "Price_for_two": 1078,
    "location": "Jabalpur",
    "distance": 3,
    "offers": 22,
    "alcohol": false,
    "restaurant_open_time": 5,
    "Restaurant_close_time": 17
  },
  {
    "image": "third",
    "name": "Food Fiesta",
    "rating": 5,
    "food_type": "Fast Food",
    "Price_for_two": 1508,
    "location": "Indore",
    "distance": 10,
    "offers": 18,
    "alcohol": false,
    "restaurant_open_time": 5,
    "Restaurant_close_time": 17
  },
  {
    "image": "tenth",
    "name": "Spice Garden",
    "rating": 2,
    "food_type": "Indian",
    "Price_for_two": 2257,
    "location": "Sagar",
    "distance": 1,
    "offers": 3,
    "alcohol": true,
    "restaurant_open_time": 6,
    "Restaurant_close_time": 18
  },
  {
    "image": "sixth",
    "name": "Spice Garden",
    "rating": 4,
    "food_type": "Chinese",
    "Price_for_two": 908,
    "location": "Ujjain",
    "distance": 5,
    "offers": 29,
    "alcohol": false,
    "restaurant_open_time": 1,
    "Restaurant_close_time": 13
  },
  {
    "image": "seventh",
    "name": "The Dining Room",
    "rating": 4,
    "food_type": "Street Food",
    "Price_for_two": 1609,
    "location": "Satna",
    "distance": 5,
    "offers": 16,
    "alcohol": false,
    "restaurant_open_time": 22,
    "Restaurant_close_time": 10
  },
  {
    "image": "fourth",
    "name": "Royal Bites",
    "rating": 4,
    "food_type": "Mexican",
    "Price_for_two": 2402,
    "location": "Sagar",
    "distance": 3,
    "offers": 10,
    "alcohol": false,
    "restaurant_open_time": 6,
    "Restaurant_close_time": 18
  },
  {
    "image": "fourth",
    "name": "Biryani Blues",
    "rating": 1,
    "food_type": "Italian",
    "Price_for_two": 1889,
    "location": "Ujjain",
    "distance": 4,
    "offers": 12,
    "alcohol": false,
    "restaurant_open_time": 16,
    "Restaurant_close_time": 4
  },
  {
    "image": "eight",
    "name": "Kitchen Stories",
    "rating": 2,
    "food_type": "Mexican",
    "Price_for_two": 809,
    "location": "Rewa",
    "distance": 2,
    "offers": 5,
    "alcohol": true,
    "restaurant_open_time": 23,
    "Restaurant_close_time": 11
  },
  {
    "image": "seventh",
    "name": "Masala Magic",
    "rating": 4,
    "food_type": "Japanese",
    "Price_for_two": 1450,
    "location": "Satna",
    "distance": 1,
    "offers": 10,
    "alcohol": false,
    "restaurant_open_time": 0,
    "Restaurant_close_time": 12
  },
  {
    "image": "second",
    "name": "The Hungry Hub",
    "rating": 2,
    "food_type": "Italian",
    "Price_for_two": 699,
    "location": "Bhopal",
    "distance": 3,
    "offers": 3,
    "alcohol": true,
    "restaurant_open_time": 15,
    "Restaurant_close_time": 3
  },
  {
    "image": "first",
    "name": "Curry House",
    "rating": 5,
    "food_type": "Japanese",
    "Price_for_two": 1978,
    "location": "Gwalior",
    "distance": 7,
    "offers": 4,
    "alcohol": false,
    "restaurant_open_time": 1,
    "Restaurant_close_time": 13
  },
  {
    "image": "nine",
    "name": "The Spice Route",
    "rating": 3,
    "food_type": "Chinese",
    "Price_for_two": 2012,
    "location": "Dewas",
    "distance": 3,
    "offers": 1,
    "alcohol": false,
    "restaurant_open_time": 13,
    "Restaurant_close_time": 1
  },
  {
    "image": "sixth",
    "name": "Golden Spoon",
    "rating": 1,
    "food_type": "Continental",
    "Price_for_two": 994,
    "location": "Sagar",
    "distance": 2,
    "offers": 22,
    "alcohol": false,
    "restaurant_open_time": 18,
    "Restaurant_close_time": 6
  },
  {
    "image": "third",
    "name": "Desi Delight",
    "rating": 3,
    "food_type": "Mexican",
    "Price_for_two": 1211,
    "location": "Rewa",
    "distance": 2,
    "offers": 5,
    "alcohol": false,
    "restaurant_open_time": 1,
    "Restaurant_close_time": 13
  },
  {
    "image": "nine",
    "name": "Flavors of India",
    "rating": 4,
    "food_type": "Italian",
    "Price_for_two": 1595,
    "location": "Ratlam",
    "distance": 4,
    "offers": 27,
    "alcohol": false,
    "restaurant_open_time": 15,
    "Restaurant_close_time": 3
  },
  {
    "image": "sixth",
    "name": "The Grill Spot",
    "rating": 5,
    "food_type": "Japanese",
    "Price_for_two": 740,
    "location": "Gwalior",
    "distance": 4,
    "offers": 16,
    "alcohol": false,
    "restaurant_open_time": 9,
    "Restaurant_close_time": 21
  },
  {
    "image": "third",
    "name": "Kitchen Stories",
    "rating": 1,
    "food_type": "Fast Food",
    "Price_for_two": 113,
    "location": "Ratlam",
    "distance": 5,
    "offers": 29,
    "alcohol": false,
    "restaurant_open_time": 21,
    "Restaurant_close_time": 9
  },
  {
    "image": "seventh",
    "name": "The Grill Spot",
    "rating": 4,
    "food_type": "Japanese",
    "Price_for_two": 1315,
    "location": "Dewas",
    "distance": 6,
    "offers": 29,
    "alcohol": true,
    "restaurant_open_time": 3,
    "Restaurant_close_time": 15
  },
  {
    "image": "second",
    "name": "The Food Junction",
    "rating": 3,
    "food_type": "Indian",
    "Price_for_two": 1785,
    "location": "Rewa",
    "distance": 1,
    "offers": 5,
    "alcohol": false,
    "restaurant_open_time": 20,
    "Restaurant_close_time": 8
  },
  {
    "image": "tenth",
    "name": "The Flavor Factory",
    "rating": 5,
    "food_type": "Thai",
    "Price_for_two": 1729,
    "location": "Ujjain",
    "distance": 7,
    "offers": 1,
    "alcohol": false,
    "restaurant_open_time": 8,
    "Restaurant_close_time": 20
  },
  {
    "image": "third",
    "name": "Taste Town",
    "rating": 5,
    "food_type": "Indian",
    "Price_for_two": 1460,
    "location": "Dewas",
    "distance": 10,
    "offers": 2,
    "alcohol": false,
    "restaurant_open_time": 23,
    "Restaurant_close_time": 11
  },
  {
    "image": "sixth",
    "name": "The Spice Route",
    "rating": 4,
    "food_type": "Indian",
    "Price_for_two": 943,
    "location": "Indore",
    "distance": 6,
    "offers": 12,
    "alcohol": false,
    "restaurant_open_time": 6,
    "Restaurant_close_time": 18
  },
  {
    "image": "third",
    "name": "Royal Bites",
    "rating": 2,
    "food_type": "Continental",
    "Price_for_two": 2051,
    "location": "Sagar",
    "distance": 8,
    "offers": 3,
    "alcohol": false,
    "restaurant_open_time": 14,
    "Restaurant_close_time": 2
  },
  {
    "image": "first",
    "name": "The Flavor Factory",
    "rating": 5,
    "food_type": "Italian",
    "Price_for_two": 1815,
    "location": "Bhopal",
    "distance": 3,
    "offers": 28,
    "alcohol": false,
    "restaurant_open_time": 17,
    "Restaurant_close_time": 5
  },
  {
    "image": "fifth",
    "name": "Cafe Cravings",
    "rating": 5,
    "food_type": "Chinese",
    "Price_for_two": 2039,
    "location": "Jabalpur",
    "distance": 5,
    "offers": 22,
    "alcohol": true,
    "restaurant_open_time": 8,
    "Restaurant_close_time": 20
  },
  {
    "image": "second",
    "name": "Masala Magic",
    "rating": 1,
    "food_type": "Italian",
    "Price_for_two": 489,
    "location": "Ratlam",
    "distance": 3,
    "offers": 16,
    "alcohol": false,
    "restaurant_open_time": 14,
    "Restaurant_close_time": 2
  },
  {
    "image": "tenth",
    "name": "The Dining Room",
    "rating": 1,
    "food_type": "Fast Food",
    "Price_for_two": 1779,
    "location": "Sagar",
    "distance": 5,
    "offers": 8,
    "alcohol": false,
    "restaurant_open_time": 9,
    "Restaurant_close_time": 21
  },
  {
    "image": "fifth",
    "name": "Desi Delight",
    "rating": 4,
    "food_type": "Continental",
    "Price_for_two": 2095,
    "location": "Dewas",
    "distance": 1,
    "offers": 22,
    "alcohol": true,
    "restaurant_open_time": 14,
    "Restaurant_close_time": 2
  },
  {
    "image": "nine",
    "name": "Golden Spoon",
    "rating": 5,
    "food_type": "Street Food",
    "Price_for_two": 2407,
    "location": "Gwalior",
    "distance": 10,
    "offers": 28,
    "alcohol": false,
    "restaurant_open_time": 8,
    "Restaurant_close_time": 20
  },
  {
    "image": "eight",
    "name": "Flavors of India",
    "rating": 1,
    "food_type": "Chinese",
    "Price_for_two": 287,
    "location": "Rewa",
    "distance": 6,
    "offers": 11,
    "alcohol": true,
    "restaurant_open_time": 20,
    "Restaurant_close_time": 8
  },
  {
    "image": "fifth",
    "name": "Flavors of India",
    "rating": 2,
    "food_type": "Street Food",
    "Price_for_two": 798,
    "location": "Satna",
    "distance": 9,
    "offers": 19,
    "alcohol": false,
    "restaurant_open_time": 23,
    "Restaurant_close_time": 11
  },
  {
    "image": "eight",
    "name": "Biryani Blues",
    "rating": 3,
    "food_type": "Japanese",
    "Price_for_two": 1362,
    "location": "Satna",
    "distance": 7,
    "offers": 11,
    "alcohol": false,
    "restaurant_open_time": 12,
    "Restaurant_close_time": 0
  },
  {
    "image": "seventh",
    "name": "Curry House",
    "rating": 3,
    "food_type": "Mexican",
    "Price_for_two": 1970,
    "location": "Ujjain",
    "distance": 9,
    "offers": 3,
    "alcohol": false,
    "restaurant_open_time": 14,
    "Restaurant_close_time": 2
  },
  {
    "image": "third",
    "name": "The Flavor Factory",
    "rating": 4,
    "food_type": "Fast Food",
    "Price_for_two": 2318,
    "location": "Dewas",
    "distance": 10,
    "offers": 23,
    "alcohol": false,
    "restaurant_open_time": 13,
    "Restaurant_close_time": 1
  },
  {
    "image": "fifth",
    "name": "The Food Junction",
    "rating": 5,
    "food_type": "Japanese",
    "Price_for_two": 664,
    "location": "Rewa",
    "distance": 6,
    "offers": 3,
    "alcohol": false,
    "restaurant_open_time": 10,
    "Restaurant_close_time": 22
  },
  {
    "image": "third",
    "name": "Kitchen Stories",
    "rating": 2,
    "food_type": "Street Food",
    "Price_for_two": 808,
    "location": "Dewas",
    "distance": 6,
    "offers": 0,
    "alcohol": false,
    "restaurant_open_time": 8,
    "Restaurant_close_time": 20
  },
  {
    "image": "nine",
    "name": "Masala Magic",
    "rating": 4,
    "food_type": "Continental",
    "Price_for_two": 869,
    "location": "Ujjain",
    "distance": 3,
    "offers": 28,
    "alcohol": true,
    "restaurant_open_time": 8,
    "Restaurant_close_time": 20
  },
  {
    "image": "fifth",
    "name": "The Food Junction",
    "rating": 1,
    "food_type": "Japanese",
    "Price_for_two": 597,
    "location": "Sagar",
    "distance": 2,
    "offers": 29,
    "alcohol": false,
    "restaurant_open_time": 21,
    "Restaurant_close_time": 9
  },
  {
    "image": "second",
    "name": "Urban Tandoor",
    "rating": 1,
    "food_type": "Italian",
    "Price_for_two": 1976,
    "location": "Gwalior",
    "distance": 2,
    "offers": 3,
    "alcohol": false,
    "restaurant_open_time": 14,
    "Restaurant_close_time": 2
  },
  {
    "image": "eight",
    "name": "Urban Tandoor",
    "rating": 5,
    "food_type": "Chinese",
    "Price_for_two": 703,
    "location": "Ujjain",
    "distance": 7,
    "offers": 11,
    "alcohol": false,
    "restaurant_open_time": 23,
    "Restaurant_close_time": 11
  },
  {
    "image": "seventh",
    "name": "Urban Tandoor",
    "rating": 4,
    "food_type": "Fast Food",
    "Price_for_two": 1868,
    "location": "Rewa",
    "distance": 8,
    "offers": 10,
    "alcohol": true,
    "restaurant_open_time": 5,
    "Restaurant_close_time": 17
  },
  {
    "image": "fourth",
    "name": "Golden Spoon",
    "rating": 4,
    "food_type": "Italian",
    "Price_for_two": 2413,
    "location": "Sagar",
    "distance": 5,
    "offers": 28,
    "alcohol": false,
    "restaurant_open_time": 12,
    "Restaurant_close_time": 0
  },
  {
    "image": "tenth",
    "name": "The Dining Room",
    "rating": 1,
    "food_type": "Continental",
    "Price_for_two": 1970,
    "location": "Satna",
    "distance": 4,
    "offers": 12,
    "alcohol": true,
    "restaurant_open_time": 14,
    "Restaurant_close_time": 2
  },
  {
    "image": "second",
    "name": "The Flavor Factory",
    "rating": 5,
    "food_type": "Mexican",
    "Price_for_two": 490,
    "location": "Indore",
    "distance": 3,
    "offers": 18,
    "alcohol": false,
    "restaurant_open_time": 3,
    "Restaurant_close_time": 15
  },
  {
    "image": "sixth",
    "name": "Food Fiesta",
    "rating": 1,
    "food_type": "Street Food",
    "Price_for_two": 1645,
    "location": "Bhopal",
    "distance": 7,
    "offers": 14,
    "alcohol": true,
    "restaurant_open_time": 16,
    "Restaurant_close_time": 4
  },
  {
    "image": "fifth",
    "name": "Flavors of India",
    "rating": 5,
    "food_type": "Chinese",
    "Price_for_two": 1533,
    "location": "Jabalpur",
    "distance": 8,
    "offers": 27,
    "alcohol": false,
    "restaurant_open_time": 21,
    "Restaurant_close_time": 9
  },
  {
    "image": "first",
    "name": "Royal Bites",
    "rating": 5,
    "food_type": "Desserts",
    "Price_for_two": 1666,
    "location": "Gwalior",
    "distance": 6,
    "offers": 4,
    "alcohol": false,
    "restaurant_open_time": 0,
    "Restaurant_close_time": 12
  },
  {
    "image": "sixth",
    "name": "Masala Magic",
    "rating": 2,
    "food_type": "Desserts",
    "Price_for_two": 1850,
    "location": "Indore",
    "distance": 6,
    "offers": 24,
    "alcohol": false,
    "restaurant_open_time": 3,
    "Restaurant_close_time": 15
  },
  {
    "image": "sixth",
    "name": "The Grill Spot",
    "rating": 3,
    "food_type": "Indian",
    "Price_for_two": 1974,
    "location": "Ujjain",
    "distance": 6,
    "offers": 29,
    "alcohol": true,
    "restaurant_open_time": 15,
    "Restaurant_close_time": 3
  },
  {
    "image": "second",
    "name": "Flavors of India",
    "rating": 2,
    "food_type": "Desserts",
    "Price_for_two": 1257,
    "location": "Bhopal",
    "distance": 7,
    "offers": 11,
    "alcohol": false,
    "restaurant_open_time": 7,
    "Restaurant_close_time": 19
  },
  {
    "image": "seventh",
    "name": "Kitchen Stories",
    "rating": 1,
    "food_type": "Chinese",
    "Price_for_two": 2117,
    "location": "Bhopal",
    "distance": 3,
    "offers": 19,
    "alcohol": true,
    "restaurant_open_time": 20,
    "Restaurant_close_time": 8
  },
  {
    "image": "third",
    "name": "Golden Spoon",
    "rating": 1,
    "food_type": "Street Food",
    "Price_for_two": 2482,
    "location": "Ratlam",
    "distance": 4,
    "offers": 22,
    "alcohol": false,
    "restaurant_open_time": 14,
    "Restaurant_close_time": 2
  },
  {
    "image": "first",
    "name": "Curry House",
    "rating": 4,
    "food_type": "Fast Food",
    "Price_for_two": 586,
    "location": "Gwalior",
    "distance": 8,
    "offers": 4,
    "alcohol": false,
    "restaurant_open_time": 10,
    "Restaurant_close_time": 22
  },
  {
    "image": "eight",
    "name": "Taste Town",
    "rating": 3,
    "food_type": "Indian",
    "Price_for_two": 669,
    "location": "Jabalpur",
    "distance": 7,
    "offers": 8,
    "alcohol": true,
    "restaurant_open_time": 8,
    "Restaurant_close_time": 20
  },
  {
    "image": "sixth",
    "name": "Kitchen Stories",
    "rating": 2,
    "food_type": "Street Food",
    "Price_for_two": 699,
    "location": "Ratlam",
    "distance": 10,
    "offers": 28,
    "alcohol": false,
    "restaurant_open_time": 16,
    "Restaurant_close_time": 4
  },
  {
    "image": "eight",
    "name": "The Food Junction",
    "rating": 4,
    "food_type": "Japanese",
    "Price_for_two": 2161,
    "location": "Indore",
    "distance": 9,
    "offers": 8,
    "alcohol": true,
    "restaurant_open_time": 5,
    "Restaurant_close_time": 17
  },
  {
    "image": "third",
    "name": "Desi Delight",
    "rating": 4,
    "food_type": "Japanese",
    "Price_for_two": 747,
    "location": "Dewas",
    "distance": 5,
    "offers": 19,
    "alcohol": true,
    "restaurant_open_time": 3,
    "Restaurant_close_time": 15
  },
  {
    "image": "fourth",
    "name": "The Flavor Factory",
    "rating": 1,
    "food_type": "Indian",
    "Price_for_two": 2212,
    "location": "Satna",
    "distance": 5,
    "offers": 9,
    "alcohol": true,
    "restaurant_open_time": 6,
    "Restaurant_close_time": 18
  },
  {
    "image": "fifth",
    "name": "Urban Tandoor",
    "rating": 5,
    "food_type": "Desserts",
    "Price_for_two": 463,
    "location": "Jabalpur",
    "distance": 6,
    "offers": 24,
    "alcohol": false,
    "restaurant_open_time": 16,
    "Restaurant_close_time": 4
  },
  {
    "image": "third",
    "name": "Flavors of India",
    "rating": 4,
    "food_type": "Mexican",
    "Price_for_two": 2358,
    "location": "Ujjain",
    "distance": 6,
    "offers": 19,
    "alcohol": true,
    "restaurant_open_time": 16,
    "Restaurant_close_time": 4
  },
  {
    "image": "second",
    "name": "The Dining Room",
    "rating": 3,
    "food_type": "Street Food",
    "Price_for_two": 977,
    "location": "Jabalpur",
    "distance": 6,
    "offers": 21,
    "alcohol": false,
    "restaurant_open_time": 5,
    "Restaurant_close_time": 17
  },
  {
    "image": "first",
    "name": "The Flavor Factory",
    "rating": 2,
    "food_type": "Indian",
    "Price_for_two": 503,
    "location": "Ratlam",
    "distance": 1,
    "offers": 2,
    "alcohol": true,
    "restaurant_open_time": 14,
    "Restaurant_close_time": 2
  },
  {
    "image": "nine",
    "name": "Royal Bites",
    "rating": 5,
    "food_type": "Mexican",
    "Price_for_two": 1479,
    "location": "Gwalior",
    "distance": 5,
    "offers": 19,
    "alcohol": false,
    "restaurant_open_time": 4,
    "Restaurant_close_time": 16
  },
  {
    "image": "sixth",
    "name": "Flavors of India",
    "rating": 4,
    "food_type": "Mexican",
    "Price_for_two": 1598,
    "location": "Ujjain",
    "distance": 7,
    "offers": 13,
    "alcohol": false,
    "restaurant_open_time": 6,
    "Restaurant_close_time": 18
  },
  {
    "image": "eight",
    "name": "The Dining Room",
    "rating": 2,
    "food_type": "Indian",
    "Price_for_two": 842,
    "location": "Bhopal",
    "distance": 5,
    "offers": 27,
    "alcohol": false,
    "restaurant_open_time": 21,
    "Restaurant_close_time": 9
  },
  {
    "image": "nine",
    "name": "Taste Town",
    "rating": 3,
    "food_type": "Thai",
    "Price_for_two": 1947,
    "location": "Gwalior",
    "distance": 2,
    "offers": 21,
    "alcohol": false,
    "restaurant_open_time": 15,
    "Restaurant_close_time": 3
  },
  {
    "image": "fourth",
    "name": "Street Eats",
    "rating": 1,
    "food_type": "Fast Food",
    "Price_for_two": 773,
    "location": "Dewas",
    "distance": 8,
    "offers": 16,
    "alcohol": false,
    "restaurant_open_time": 11,
    "Restaurant_close_time": 23
  },
  {
    "image": "tenth",
    "name": "Food Fiesta",
    "rating": 2,
    "food_type": "Mexican",
    "Price_for_two": 1872,
    "location": "Gwalior",
    "distance": 9,
    "offers": 9,
    "alcohol": true,
    "restaurant_open_time": 19,
    "Restaurant_close_time": 7
  },
  {
    "image": "eight",
    "name": "Masala Magic",
    "rating": 3,
    "food_type": "Desserts",
    "Price_for_two": 189,
    "location": "Rewa",
    "distance": 10,
    "offers": 2,
    "alcohol": false,
    "restaurant_open_time": 6,
    "Restaurant_close_time": 18
  },
  {
    "image": "sixth",
    "name": "The Food Junction",
    "rating": 1,
    "food_type": "Japanese",
    "Price_for_two": 2041,
    "location": "Ratlam",
    "distance": 3,
    "offers": 0,
    "alcohol": false,
    "restaurant_open_time": 1,
    "Restaurant_close_time": 13
  },
  {
    "image": "tenth",
    "name": "Street Eats",
    "rating": 2,
    "food_type": "Desserts",
    "Price_for_two": 1653,
    "location": "Indore",
    "distance": 6,
    "offers": 0,
    "alcohol": false,
    "restaurant_open_time": 9,
    "Restaurant_close_time": 21
  },
  {
    "image": "seventh",
    "name": "Food Fiesta",
    "rating": 4,
    "food_type": "Continental",
    "Price_for_two": 833,
    "location": "Jabalpur",
    "distance": 3,
    "offers": 17,
    "alcohol": false,
    "restaurant_open_time": 6,
    "Restaurant_close_time": 18
  },
  {
    "image": "fourth",
    "name": "The Spice Route",
    "rating": 4,
    "food_type": "Chinese",
    "Price_for_two": 1834,
    "location": "Gwalior",
    "distance": 5,
    "offers": 23,
    "alcohol": true,
    "restaurant_open_time": 10,
    "Restaurant_close_time": 22
  },
  {
    "image": "sixth",
    "name": "Kitchen Stories",
    "rating": 4,
    "food_type": "Chinese",
    "Price_for_two": 1401,
    "location": "Gwalior",
    "distance": 7,
    "offers": 4,
    "alcohol": true,
    "restaurant_open_time": 3,
    "Restaurant_close_time": 15
  },
  {
    "image": "eight",
    "name": "Flavors of India",
    "rating": 4,
    "food_type": "Japanese",
    "Price_for_two": 1247,
    "location": "Dewas",
    "distance": 4,
    "offers": 15,
    "alcohol": false,
    "restaurant_open_time": 4,
    "Restaurant_close_time": 16
  },
  {
    "image": "nine",
    "name": "Masala Magic",
    "rating": 1,
    "food_type": "Fast Food",
    "Price_for_two": 1085,
    "location": "Indore",
    "distance": 9,
    "offers": 13,
    "alcohol": true,
    "restaurant_open_time": 11,
    "Restaurant_close_time": 23
  },
  {
    "image": "first",
    "name": "The Flavor Factory",
    "rating": 3,
    "food_type": "Continental",
    "Price_for_two": 1605,
    "location": "Dewas",
    "distance": 10,
    "offers": 25,
    "alcohol": false,
    "restaurant_open_time": 0,
    "Restaurant_close_time": 12
  },
  {
    "image": "tenth",
    "name": "The Food Junction",
    "rating": 3,
    "food_type": "Mexican",
    "Price_for_two": 1734,
    "location": "Sagar",
    "distance": 3,
    "offers": 3,
    "alcohol": false,
    "restaurant_open_time": 22,
    "Restaurant_close_time": 10
  },
  {
    "image": "second",
    "name": "Cafe Cravings",
    "rating": 3,
    "food_type": "Continental",
    "Price_for_two": 1298,
    "location": "Bhopal",
    "distance": 6,
    "offers": 16,
    "alcohol": false,
    "restaurant_open_time": 13,
    "Restaurant_close_time": 1
  },
  {
    "image": "first",
    "name": "Flavors of India",
    "rating": 1,
    "food_type": "Italian",
    "Price_for_two": 243,
    "location": "Rewa",
    "distance": 10,
    "offers": 12,
    "alcohol": true,
    "restaurant_open_time": 16,
    "Restaurant_close_time": 4
  },
  {
    "image": "first",
    "name": "Cafe Cravings",
    "rating": 4,
    "food_type": "Street Food",
    "Price_for_two": 1655,
    "location": "Rewa",
    "distance": 10,
    "offers": 23,
    "alcohol": false,
    "restaurant_open_time": 23,
    "Restaurant_close_time": 11
  },
  {
    "image": "nine",
    "name": "Spice Garden",
    "rating": 1,
    "food_type": "Continental",
    "Price_for_two": 1863,
    "location": "Dewas",
    "distance": 10,
    "offers": 1,
    "alcohol": false,
    "restaurant_open_time": 23,
    "Restaurant_close_time": 11
  },
  {
    "image": "second",
    "name": "The Food Junction",
    "rating": 5,
    "food_type": "Street Food",
    "Price_for_two": 1171,
    "location": "Ujjain",
    "distance": 3,
    "offers": 2,
    "alcohol": false,
    "restaurant_open_time": 8,
    "Restaurant_close_time": 20
  },
  {
    "image": "second",
    "name": "Desi Delight",
    "rating": 5,
    "food_type": "Indian",
    "Price_for_two": 1978,
    "location": "Satna",
    "distance": 5,
    "offers": 1,
    "alcohol": true,
    "restaurant_open_time": 7,
    "Restaurant_close_time": 19
  },
  {
    "image": "first",
    "name": "Cafe Cravings",
    "rating": 1,
    "food_type": "Indian",
    "Price_for_two": 620,
    "location": "Sagar",
    "distance": 8,
    "offers": 29,
    "alcohol": false,
    "restaurant_open_time": 17,
    "Restaurant_close_time": 5
  },
  {
    "image": "fifth",
    "name": "Royal Bites",
    "rating": 2,
    "food_type": "Chinese",
    "Price_for_two": 1323,
    "location": "Satna",
    "distance": 9,
    "offers": 26,
    "alcohol": false,
    "restaurant_open_time": 9,
    "Restaurant_close_time": 21
  },
  {
    "image": "eight",
    "name": "The Spice Route",
    "rating": 2,
    "food_type": "Desserts",
    "Price_for_two": 1192,
    "location": "Gwalior",
    "distance": 1,
    "offers": 17,
    "alcohol": false,
    "restaurant_open_time": 9,
    "Restaurant_close_time": 21
  },
  {
    "image": "tenth",
    "name": "The Dining Room",
    "rating": 2,
    "food_type": "Mexican",
    "Price_for_two": 267,
    "location": "Jabalpur",
    "distance": 7,
    "offers": 8,
    "alcohol": true,
    "restaurant_open_time": 16,
    "Restaurant_close_time": 4
  },
  {
    "image": "fourth",
    "name": "Spice Garden",
    "rating": 2,
    "food_type": "Desserts",
    "Price_for_two": 223,
    "location": "Bhopal",
    "distance": 10,
    "offers": 8,
    "alcohol": true,
    "restaurant_open_time": 9,
    "Restaurant_close_time": 21
  },
  {
    "image": "fifth",
    "name": "Desi Delight",
    "rating": 1,
    "food_type": "Desserts",
    "Price_for_two": 2312,
    "location": "Bhopal",
    "distance": 4,
    "offers": 13,
    "alcohol": true,
    "restaurant_open_time": 23,
    "Restaurant_close_time": 11
  },
  {
    "image": "fourth",
    "name": "Spice Garden",
    "rating": 5,
    "food_type": "Chinese",
    "Price_for_two": 1769,
    "location": "Dewas",
    "distance": 8,
    "offers": 13,
    "alcohol": false,
    "restaurant_open_time": 6,
    "Restaurant_close_time": 18
  },
  {
    "image": "nine",
    "name": "Biryani Blues",
    "rating": 5,
    "food_type": "Street Food",
    "Price_for_two": 1850,
    "location": "Ujjain",
    "distance": 10,
    "offers": 28,
    "alcohol": true,
    "restaurant_open_time": 19,
    "Restaurant_close_time": 7
  },
  {
    "image": "second",
    "name": "The Grill Spot",
    "rating": 4,
    "food_type": "Thai",
    "Price_for_two": 2078,
    "location": "Rewa",
    "distance": 5,
    "offers": 12,
    "alcohol": false,
    "restaurant_open_time": 8,
    "Restaurant_close_time": 20
  },
  {
    "image": "second",
    "name": "Golden Spoon",
    "rating": 2,
    "food_type": "Japanese",
    "Price_for_two": 565,
    "location": "Dewas",
    "distance": 7,
    "offers": 23,
    "alcohol": true,
    "restaurant_open_time": 0,
    "Restaurant_close_time": 12
  },
  {
    "image": "fifth",
    "name": "The Hungry Hub",
    "rating": 4,
    "food_type": "Indian",
    "Price_for_two": 1447,
    "location": "Indore",
    "distance": 9,
    "offers": 7,
    "alcohol": true,
    "restaurant_open_time": 18,
    "Restaurant_close_time": 6
  },
  {
    "image": "seventh",
    "name": "The Flavor Factory",
    "rating": 5,
    "food_type": "Indian",
    "Price_for_two": 1881,
    "location": "Ratlam",
    "distance": 3,
    "offers": 29,
    "alcohol": true,
    "restaurant_open_time": 12,
    "Restaurant_close_time": 0
  },
  {
    "image": "fifth",
    "name": "Royal Bites",
    "rating": 2,
    "food_type": "Chinese",
    "Price_for_two": 1166,
    "location": "Rewa",
    "distance": 5,
    "offers": 24,
    "alcohol": false,
    "restaurant_open_time": 3,
    "Restaurant_close_time": 15
  },
  {
    "image": "fourth",
    "name": "Kitchen Stories",
    "rating": 5,
    "food_type": "Continental",
    "Price_for_two": 1840,
    "location": "Gwalior",
    "distance": 5,
    "offers": 15,
    "alcohol": false,
    "restaurant_open_time": 20,
    "Restaurant_close_time": 8
  }
];
// creating dummy data 
// const images = ["first","second", "third","fourth","fifth","sixth","seventh","eighth","nine","tenth"]
// const rest_name = [
//   "Spice Garden",
//   "Urban Tandoor",
//   "The Food Junction",
//   "Royal Bites",
//   "Flavors of India",
//   "The Hungry Hub",
//   "Taste Town",
//   "Desi Delight",
//   "Curry House",
//   "The Grill Spot",
//   "Masala Magic",
//   "Food Fiesta",
//   "The Dining Room",
//   "Street Eats",
//   "Golden Spoon",
//   "The Spice Route",
//   "Kitchen Stories",
//   "Biryani Blues",
//   "The Flavor Factory",
//   "Cafe Cravings"
// ];

// const foodTypes = ["Indian",
//   "Chinese",
//   "Italian",
//   "Mexican",
//   "Thai",
//   "Japanese",
//   "Continental",
//   "Fast Food",
//   "Street Food",
//   "Desserts"]

//   const location = ["Bhopal",
//   "Indore",
//   "Gwalior",
//   "Jabalpur",
//   "Ujjain",
//   "Sagar",
//   "Rewa",
//   "Satna",
//   "Ratlam",
//   "Dewas"]

// for(let i=0;i<100;i++)
// {
//     const obj = {};
//     obj["image"] = images[Math.floor(Math.random()*10)]
// obj["name"] = rest_name[Math.floor(Math.random()*20)];
// obj['rating'] = Math.floor(Math.random()*5+1);
// obj["food_type"] = foodTypes[Math.floor(Math.random()*10)];
// obj["Price_for_two"] = Math.floor(Math.random()*2401+100);
// obj["location"] = location[Math.floor(Math.random()*10)];
// obj["distance"] = Math.floor(Math.random()*10+1);
// obj["offers"] = Math.floor(Math.random()*30);
// obj["alcohol"] = Math.random() > 0.7;
// obj["restaurant_open_time"] = Math.floor(Math.random()*24);
// obj["Restaurant_close_time"] = (obj["restaurant_open_time"]+12)%24;

// restaurant.push(obj);
// }

// const fs = require("fs");

// const jsonData = JSON.stringify(restaurant, null, 2);

// fs.writeFile("data.json", jsonData, (err) => {
//   if (err) {
//     console.error("Error writing file", err);
//   } else {
//     console.log("File created successfully!");
//   }
// });


function getrestaurant(restaurants){

    const root = document.getElementById('root');

    restaurants.forEach(restaurant => {
        // create a card
        // 1: image
        //2: card content
        // 2(i): card_header(name and rating)
        // 2(ii): card_footer



        const card = document.createElement("div");
        card.classList.add('card');

        // create Image
        const image = document.createElement("img");
        image.src = `images/${restaurant.image}.jpg`;

        // card content
        const Card_content = document.createElement("div");
        Card_content.classList.add('card-content');

        const Card_header = document.createElement("div");
        Card_header.classList.add("card-header");

        const h3 = document.createElement("h3");
        h3.textContent = restaurant.name;

        const rate = document.createElement("span");
        rate.textContent = "Rating: " + restaurant.rating;
        rate.classList.add("rating");

        Card_header.appendChild(h3);
        Card_header.appendChild(rate);


        // card content
        const Card_footer = document.createElement("div");
        Card_footer.classList.add('card-footer');

        const food = document.createElement('span');
        food.textContent = restaurant.food_type;

        const price = document.createElement('span');
        price.textContent = "₹"+restaurant.Price_for_two;

        Card_footer.appendChild(food);
        Card_footer.appendChild(price);

        // card content
        const Card_location = document.createElement("div");
        Card_location.classList.add('card-location');

        const location = document.createElement('span');
        location.textContent = restaurant.location;

        const distance = document.createElement('span');
        distance.textContent = restaurant.distance + "km";

        Card_footer.appendChild(location);
        Card_footer.appendChild(distance);


        Card_content.appendChild(Card_header);
        Card_content.appendChild(Card_footer);
        Card_content.appendChild(Card_location);

        card.appendChild(image);
        card.appendChild(Card_content);


        root.appendChild(card);


    })
}

getrestaurant(restaurants);

document.getElementById("Alcohol").addEventListener('click', ()=>{
      const result = restaurants.filter((obj)=>obj.alcohol);
      document.getElementById('root').replaceChildren();

      getrestaurant(result);


})

document.getElementById("Rating").addEventListener('click', ()=>{
      const r1 = restaurants.filter((obj) => obj.rating > 4.5);
      document.getElementById('root').replaceChildren();

      getrestaurant(r1);
})

document.getElementById('Offers').addEventListener("click",()=>{
const root=document.getElementById('root');
const off=restaurants.filter((obj)=>obj.offers>20);

    root.replaceChildren();
    
    getrestaurant(off);
})

 document.getElementById("Open").addEventListener("click", () => {

   const root = document.getElementById("root");
const hour = new Date().getHours();
    const openRestaurants = restaurants.filter((obj) =>  hour >= obj.restaurant_open_time && hour < obj.Restaurant_close_time);
    root.replaceChildren();
    getrestaurant(openRestaurants);
});


document.getElementById("Filters").addEventListener("click", ()=>{
    document.getElementById("filterPopup").classList.remove("hidden");
})

document.getElementById("applyFilter").addEventListener("click", ()=>{
     const element = document.querySelector('input[name="filterOption"]:checked');
     const answer = element.value;

     if(answer === "rating"){
      restaurants.sort((a,b)=>b.rating-a.rating);
     }

     else if(answer === "highLow"){
      restaurants.sort((a,b)=>b.Price_for_two-a.Price_for_two);
     }

     else if(answer === 'costLowHigh'){
      restaurants.sort((a,b)=>a.Price_for_two-b.Price_for_two);
     }

     else if(answer === "distance"){
      restaurants.sort((a,b)=>a.distance-b.distance)
     }

     document.getElementById('root').replaceChildren();
     document.getElementById("filterPopup").classList.add("hidden");
     getrestaurant(restaurants);

})