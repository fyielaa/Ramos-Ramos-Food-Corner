const products = [
    // TAKOYAKI
    {
        id: 1,
        name: 'Takoyaki (Octobits)',
        category: 'Takoyaki',
        price: 60, desc1: '4 pcs',
        price1: 85, desc2: '6 pcs',
        price2: 110, desc3: '8 pcs',
        price3: 150, desc4: '12 pcs',
        price4: 190, desc5: '16 pcs',
        price5: 270, desc6: '24 pcs',
        img: 'assets/octobits-takoyaki.jpg'
    },
     {
        id: 2,
        name: 'Meatsy- Yaki (Ham & Cheese)',
        category: 'Takoyaki',
        price: 55, desc1: '4 pcs',
        price1: 80, desc2: '6 pcs',
        price2: 100, desc3: '8 pcs',
        price3: 140, desc4: '12 pcs',
        price4: 180, desc5: '16 pcs',
        price5: 250, desc6: '24 pcs',
        img: 'assets/meatsy-yaki-hamandcheese-takoyaki.jpg'
    },
    {
        id: 3,
        name: 'Takoyaki (Crabstick)',
        category: 'Takoyaki',
        price: 55, desc1: '4 pcs',
        price1: 80, desc2: '6 pcs',
        price2: 100, desc3: '8 pcs',
        price3: 140, desc4: '12 pcs',
        price4: 180, desc5: '16 pcs',
        price5: 250, desc6: '24 pcs',
        img: 'assets/crab-sticks-takoyaki.jpg'
    },
   {
        id: 4,
        name: 'Ibiyake (Shrimp)',
        category: 'Takoyaki',
        price: 55, desc1: '4 pcs',
        price1: 80, desc2: '6 pcs',
        price2: 100, desc3: '8 pcs',
        price3: 140, desc4: '12 pcs',
        price4: 180, desc5: '16 pcs',
        price5: 250, desc6: '24 pcs',
        img: 'assets/ibiyake-shrimp-takoyaki.jpg'
    },

    // CHICKEN WINGS
    {
        id: 5,
        name: 'Wings N’ Rice',
        category: 'Wings',
        price: 110, desc: '(With rice)',
        img: 'assets/cw.jpg'
    },
    {
        id: 6,
        name: 'Dozen Wings',
        category: 'Wings',
        price: 349, desc: '12 pieces',
        img: 'assets/dozen-cw.jpg'
    },
    {
        id: 7,
        name: 'Regular Wings',
        category: 'Wings',
        price: 519, desc: '18 pieces',
        img: 'assets/reg-cw.jpg'
    },
    {
        id: 8,
        name: 'Family Wings',
        category: 'Wings',
        price: 649, desc: '24 pieces',
        img: 'assets/fam-cw.jpg'
    },
    {
        id: 9,
        name: 'Party Wings',
        category: 'Wings',
        price: 1249, desc: '48 pieces',
        img: 'assets/party-cw.jpg'
    },


    // RICE MEALS
    {
        id: 10,
        name: 'Pork Sisig with Rice',
        category: 'Meals',
        price: 120, desc: '(With rice)',
        img: 'assets/pork-rm.jpg'
    },
    {
        id: 11,
        name: 'Chicken Sisig with Rice',
        category: 'Meals',
        price: 100, desc: '(With rice)',
        img: 'assets/chicksilog.jpg'
    },
    {
        id: 12,
        name: 'Beef Burger Steak',
        category: 'Meals',
        price: 85, desc: '(With rice)',
        img: 'assets/bs-rm.jpg'
    },
     {
        id: 13,
        name: 'Hungarian Sausage',
        category: 'Meals',
        price: 85, desc: '(With rice)',
        img: 'assets/hungarian-sausage.jpg'
    },
     {
        id: 14,
        name: 'Nuggets',
        category: 'Meals',
        price: 85, desc: '(With rice)',
        img: 'assets/nuggs-rm.jpg'
    },
    {
        id: 15,
        name: 'Tapa Silog',
        category: 'Meals',
        price: 100, desc: '(Silog meal)',
        img: 'assets/tapsilog.jpg'
    },
    {
        id: 16,
        name: 'Tocino Silog',
        category: 'Meals',
        price: 70, desc: '(Silog meal)',
        img: 'assets/tosilog.jpg'
    },
    {
        id: 17,
        name: 'Hotdog Silog',
        category: 'Meals',
        price: 70, desc: '(Silog meal)',
        img: 'assets/hotdog-rm.jpg'
    },
    {
        id: 18,
        name: 'Corn Beef Silog',
        category: 'Meals',
        price: 80, desc: '(Silog meal)',
        img: 'assets/cb-rm.jpg'
    },
    {
        id: 19,
        name: 'Porkchop Silog',
        category: 'Meals',
        price: 70, desc: '(Silog meal)',
        img: 'assets/porksilog-rm.jpg'
    },
    {
        id: 20,
        name: 'Tocino Silog',
        category: 'Meals',
        price: 90, desc: '(Silog meal)',
        img: 'assets/tosilog.jpg'
    },
    {
        id: 21,
        name: 'Chicken Silog',
        category: 'Meals',
        price: 90, desc: '(Silog meal)',
        img: 'assets/chicksilog.jpg'
    },
    {
        id: 22,
        name: 'Spam Silog',
        category: 'Meals',
        price: 80, desc: '(Silog meal)',
        img: 'assets/spam-rm.jpg'
    },


    // BURGERS AND SANDWICHES
    {
        id: 23,
        name: 'Bacon Mushroom Melt',
        category: 'Burgers',
        price: 100, desc1: 'Ala carte burger',
        price1: 110, desc2: 'With Fries',
        price2: 140, desc3: 'With Fries & Milktea',
        img: 'assets/baconcm-.jpg'
    },
     {
        id: 24,
        name: 'Cheesy Beef Burger',
        category: 'Burgers',
        price: 90, desc1: 'Ala carte burger',
        price1: 100, desc2: 'With Fries',
        price2: 130, desc3: 'With Fries & Milktea',
        img: 'assets/cheesy-beef-burger.jpg'
    },
      {
        id: 25,
        name: 'Club House',
        category: 'Burgers',
        price: 90, desc1: 'Ala carte burger',
        price1: 100, desc2: 'With Fries',
        price2: 130, desc3: 'With Fries & Milktea',
        img: 'assets/clubhouse-with-fries (1).jpg'
    },
      {
        id: 26,
        name: 'Tuna',
        category: 'Burgers',
        price: 60, desc1: 'Ala carte burger',
        price1: 70, desc2: 'With Fries',
        price2: 100, desc3: 'With Fries & Milktea',
        img: 'assets/tunab.jpg'
    },
     {
        id: 27,
        name: 'Ham & Cheese',
        category: 'Burgers',
        price: 60, desc1: 'Ala carte burger',
        price1: 70, desc2: 'With Fries',
        price2: 100, desc3: 'With Fries & Milktea',
        img: 'assets/hamandcheese.jpg'
    },
     {
        id: 28,
        name: 'Hotdog',
        category: 'Burgers',
        price: 60, desc1: 'Ala carte burger',
        price1: 70, desc2: 'With Fries',
        price2: 100, desc3: 'With Fries & Milktea',
        img: 'assets/hotdog.jpg'
    },
     {
        id: 29,
        name: 'Hungarian Sandwitch',
        category: 'Burgers',
        price: 60, desc1: 'Ala carte burger',
        price1: 70, desc2: 'With Fries',
        price2: 100, desc3: 'With Fries & Milktea',
        img: 'assets/hungarian.jpg'
    },


    // FINGER FOODS
    {
        id: 32,
        name: 'French Fries',
        category: 'Snacks',
        price: 30, desc1: 'Solo serving',
        price1: 60, desc2: 'Duo',
        price2: 30, desc3: 'Group',
        img: 'assets/flavored-fries.jpg'
    },
     {
        id: 33,
        name: 'Hash Brown',
        category: 'Snacks',
        price: 29, desc1: 'Solo serving',
        price1: 58, desc2: 'Duo',
        price2: 110, desc3: 'Group',
        img: 'assets/hash-brown-duo-finger-food.jpg'
    },
     {
        id: 34,
        name: 'Cheese Sticks',
        category: 'Snacks',
        price: 35, desc1: 'Solo serving',
        price1: 50, desc2: 'Duo',
        price2: 70, desc3: 'Group',
        img: 'assets/cheese-sticks-solo.jpg'
    },
  {
        id: 35,
        name: 'Cheese Overload',
        category: 'Snacks',
        price: 80, desc1: 'Duo',
        price1: 125, desc2: 'Group',
        img: 'assets/cheese-overload-duo.jpg'
    },
  {
        id: 36,
        name: 'Beef N Cheese',
        category: 'Snacks',
        price: 90, desc1: 'Duo',
        price1: 135, desc1: 'Group',
        img: 'assets/.jpg'
    },
    {
        id: 37,
        name: 'Garlic Parmesan',
        category: 'Snacks',
        price: 90, desc1: 'Duo',
        price1: 135, desc1: 'Group',
        img: 'assets/finger-foods.jpg'
    },
    {
        id: 38,
        name: 'Chicken Nuggets',
        category: 'Snacks',
        price: 69, desc1: 'Duo',
        price1: 110, desc1: 'Group',
        img: 'assets/.jpg'
    },
     {
        id: 39,
        name: 'Potato Wedge',
        category: 'Snacks',
        price: 75, desc1: 'Duo',
        price1: 110, desc1: 'Group',
        img: 'assets/potato-wedge-duo.jpg'
    },
    {
        id: 40,
        name: 'Nachos Overload',
        category: 'Snacks',
        price: 130, desc1: 'Group',
        img: 'assets/nachos-overload-group.jpg'
    },
    // DRINKS
    {
    //Milktea
        id: 41,
        name: 'Okinawa',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/okinawa-milktea.jpg'
    },
    {
        id: 42,
        name: 'Wintermelon',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/wintermelon-milktea.jpg'
    },
    {
        id: 43,
        name: 'Hokkaido',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/hokkaido-milktea.jpg'
    },
    {
        id: 44,
        name: 'Matcha',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/matcha-milktea.jpg'
    },
    {
        id: 45,
        name: 'Taro',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/taro-milktea.jpg'
    },
    {
        id: 46,
        name: 'Salted Caramel',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/salted-caramel-milktea.jpg'
    },
    {
        id: 47,
        name: 'Red Velvet',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/red-velvet-milktea.jpg'
    },
    {
        id: 48,
        name: 'Chocolate',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/choc-milktea.jpg'
    },
     {
        id: 49,
        name: 'Dark Chocolate',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/dark-choc-milktea.jpg'
    },
 {
        id: 50,
        name: 'Cheese Cake',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/cheesecake-milktea.jpg'
    },
    {
     id: 51,
        name: 'Nutella',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/nutella-milktea.jpg'
    },
      {
     id: 52,
        name: 'Creamy Avocado',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/creamy-avo-milktea.jpg'
    },

    //Frappe
      {
     id: 53,
        name: 'Chocolate',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/chocolate-frappe.jpg'
    },
    {
     id: 54,
        name: 'Double Dutch',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/double-dutch-frappe.jpg'
    },
    {
     id: 55,
        name: 'Cookies and Cream',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/cookies-and-cream-frappe.jpg'
    },
    {
     id: 56,
        name: 'Matcha',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/matcha-frappe.jpg'
    },
    {
     id: 57,
        name: 'Red Velvet',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/red-velvet-frappe.jpg'
    },
    {
     id: 58,
        name: 'Black Forest',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/black-forest-frappe.jpg'
    },
    {
     id: 59,
        name: 'Java Chip',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/java-chip-f.jpg'
    },
    {
     id: 60,
        name: 'Strawberry',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/strawberry-frappe.jpg'
    },
    {
     id: 61,
        name: 'Blueberry',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/blueberry-frappe.jpg'
    },
    {
     id: 62,
        name: 'Creamy Avocado',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 80, desc2: '16 oz',
        price2: 100, desc3: '22 oz',
        img: 'assets/creamy-avocado-frappe.jpg'
    },
    //BEVERAGE
    //Milk series
    {
     id: 63,
        name: 'Strawberry Milk',
        category: 'Drinks',
        price: 75, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/straw-s.jpg'
    },
     {
     id: 64,
        name: 'Blueberry Milk',
        category: 'Drinks',
        price: 75, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/blueb-milk.jpg'
    },
     {
     id: 65,
        name: 'Matcha Milk',
        category: 'Drinks',
        price: 75, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/matcha-milk.jpg'
    },
     {
     id: 66,
        name: 'Mango Milk',
        category: 'Drinks',
        price: 75, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/mango-milk.jpg'
    },
     {
     id: 67,
        name: 'Choco Oreo Milk',
        category: 'Drinks',
        price: 75, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/choco-o-s.jpg'
    },
     {
     id: 68,
        name: 'Oreo Milk',
        category: 'Drinks',
        price: 75, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/oreo-milk-series.jpg'
    },
    //Summer coolers
     {
     id: 69,
        name: 'Blue Lemonade',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 70, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
    {
     id: 70,
        name: 'Lemon Cucumber',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 70, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
    {
     id: 71,
        name: 'Mango Graham Shake',
        category: 'Drinks',
        price: 80, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
    {
     id: 72,
        name: 'Oreo Cheesecake Shake',
        category: 'Drinks',
        price: 80, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
    //milk series
     {
     id: 73,
        name: 'Strawberry Matcha',
        category: 'Drinks',
        price: 75, desc1: '12 oz',
        price1: 90, desc2: '16 oz',
        price2: 110, desc3: '22 oz',
        img: 'assets/iced-coffee.jpg'
    },
    //Hot drinks
     {
     id: 74,
        name: 'Americano',
        category: 'Drinks',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 75,
        name: 'Capuccino',
        category: 'Drinks',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 76,
        name: 'Latte',
        category: 'Drinks',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 77,
        name: 'Mocha',
        category: 'Drinks',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 78,
        name: 'Caramel',
        category: 'Drinks',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 79,
        name: 'Matcha',
        category: 'Drinks',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 80,
        name: 'Spanish Latte',
        category: 'Drinks',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 81,
        name: 'Vanilla Latte',
        category: 'Drinks',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
         {
     id: 82,
        name: 'Sakura Latte',
        category: 'Drinks',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
    {
     id: 83,
        name: 'Dark Choco',
        category: 'Drinks',
        price: 50, desc1: '8 oz',
        price1: 60, desc2: '12 oz',
        img: 'assets/iced-coffee.jpg'
    },
    //Soda pop
    {
     id: 84,
        name: 'Lemon',
        category: 'Drinks',
        price: 49, desc1: '16 oz',
        price1: 69, desc2: '22 oz',
        img: 'assets/lemon-sp.jpg'
    },
    {
     id: 85,
        name: 'Blueberry',
        category: 'Drinks',
        price: 49, desc1: '16 oz',
        price1: 69, desc2: '22 oz',
        img: 'assets/blueb-sp.jpg'
    },
    {
     id: 86,
        name: 'Mango',
        category: 'Drinks',
        price: 49, desc1: '16 oz',
        price1: 69, desc2: '22 oz',
        img: 'assets/mango-sp.jpg'
    },
    {
     id: 87,
        name: 'Green Apple',
        category: 'Drinks',
        price: 49, desc1: '16 oz',
        price1: 69, desc2: '22 oz',
        img: 'assets/apple-sp.jpg'
    },
    {
     id: 88,
        name: 'Strawberry',
        category: 'Drinks',
        price: 49, desc1: '16 oz',
        price1: 69, desc2: '22 oz',
        img: 'assets/strawb-sp.jpg'
    },
    {
     id: 89,
        name: 'Lychee',
        category: 'Drinks',
        price: 49, desc1: '16 oz',
        price1: 69, desc2: '22 oz',
        img: 'assets/lychee-sp.jpg'
    },
    {
     id: 90,
        name: 'Kiwi',
        category: 'Drinks',
        price: 49, desc1: '16 oz',
        price1: 69, desc2: '22 oz',
        img: 'assets/kiwi-sp.jpg'
    },


    //Yakult tea
    {
     id: 73,
        name: 'Lemon',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/lemon-ytea.jpg'
    },
     {
     id: 73,
        name: 'Blueberry',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/blue-ytea.jpg'
    },
     {
     id: 73,
        name: 'Mango',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/mango-ytea.jpg'
    },
     {
     id: 73,
        name: 'Green Apple',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/gapple-ytea.jpg'
    },
     {
     id: 73,
        name: 'Strawberry',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/straw-ytea.jpg'
    },
     {
     id: 73,
        name: 'Lychee',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/lychee-ytea.jpg'
    },
     {
     id: 73,
        name: 'Kiwi',
        category: 'Drinks',
        price: 60, desc1: '12 oz',
        price1: 70, desc2: '16 oz',
        price2: 90, desc3: '22 oz',
        img: 'assets/kiwi-ytea.jpg'
    },

    //Fruit tea
    {
     id: 73,
        name: 'Lemon',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 80, desc3: '22 oz',
        img: 'assets/lemon-ft.jpg'
    },
     {
     id: 73,
        name: 'Blueberry',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 80, desc3: '22 oz',
        img: 'assets/blueberry-ft.jpg'
    },
     {
     id: 73,
        name: 'Mango',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 80, desc3: '22 oz',
        img: 'assets/mango-ft.jpg'
    },
     {
     id: 73,
        name: 'Green Apple',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 80, desc3: '22 oz',
        img: 'assets/gapple-ft.jpg'
    },
     {
     id: 73,
        name: 'Strawberry',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 80, desc3: '22 oz',
        img: 'assets/strawberry-ft.jpg'
    },
     {
     id: 73,
        name: 'Lychee',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 80, desc3: '22 oz',
        img: 'assets/lychee-ft.jpg'
    },
     {
     id: 73,
        name: 'Kiwi',
        category: 'Drinks',
        price: 50, desc1: '12 oz',
        price1: 60, desc2: '16 oz',
        price2: 80, desc3: '22 oz',
        img: 'assets/kiwi-ft.jpg'
    },
    ];
   

// PRICE FORMAT

const money = number => {
    return '₱' + number.toLocaleString('en-PH', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
};


// MENU ELEMENT//
let currentCategory = 'All';
let displayedProducts = products;

async function getWebsiteProducts() {
    const client = window.supabaseClient;
    if (!client) return products;
    const { data, error } = await client.from('products').select('*').eq('is_available', true).order('created_at', { ascending: false });
    if (error) { console.warn('Supabase products unavailable; showing local menu.', error.message); return products; }
    if (!data || data.length === 0) return products;
    return data.map(row => ({
        id: row.id, name: row.name, category: row.category || 'Others',
        price: Number(row.price || 0), img: row.image_url || 'assets/logo.jpg',
        desc: row.description || '', priceOptions: Array.isArray(row.price_options) ? row.price_options : []
    }));
}

const menuGrid = document.getElementById('menuGrid');
const menuSearch = document.getElementById('menuSearch');


// DISPLAY MENU

function renderMenu() {

    const list = currentCategory === 'All'
        ? displayedProducts
        : displayedProducts.filter(product => product.category === currentCategory);

    menuGrid.innerHTML = list.map(product => `

        <article class="menu-card">

            <img
                loading="lazy"
                src="${product.img}"
                alt="${product.name}"
                onerror="this.src='assets/logo.jpg'"
            >

            <div class="menu-card-body">

                <span class="tag">
                    ${product.category}
                </span>

                <h3>
                    ${product.name}
                </h3>

             <div class="price-options">
                    ${(product.priceOptions && product.priceOptions.length ? product.priceOptions : [
                    { size: product.desc, price: product.price },
                    { size: product.desc1, price: product.price },
                    { size: product.desc2, price: product.price1 },
                    { size: product.desc3, price: product.price2 },
                    { size: product.desc4, price: product.price3 },
                    { size: product.desc5, price: product.price4 },
                    { size: product.desc6, price: product.price5 }
                ]).filter(item => item.size && item.price != null)
                .map(item => `
                    <div class="price-line">
                        <span class="item-quantity">${item.size}</span>
                        <span>${money(item.price)}</span>
                    </div>
                `).join('')}
            </div>


            </div>

        </article>

    `).join('');
}

 renderMenu();

getWebsiteProducts().then(items => { displayedProducts = items; renderMenu(); });

/* CAROUSEL */

(function () {
    const carousel = document.getElementById('storyCarousel');
    if (!carousel) return;

    const track = carousel.querySelector('.carousel-track');
    const slides = track.querySelectorAll('.carousel-slide');
    const total = slides.length;           // 3
    const INTERVAL = 3000;

    // Clone the first slide to the end for a seamless loop
    track.appendChild(slides[0].cloneNode(true));
    track.lastElementChild.setAttribute('aria-hidden', 'true');

    let index = 0;
    let timer = null;

    function goTo(i, animate) {
        track.style.transition = animate ? '' : 'none';
        track.style.transform = 'translateX(' + (-i * 100) + '%)';
    }

    function next() {
        index++;
        goTo(index, true);
    }

    // After sliding onto the clone, jump back to the real first slide without animation
    track.addEventListener('transitionend', function (e) {
        if (e.target !== track || e.propertyName !== 'transform') return;
        if (index >= total) {
            index = 0;
            goTo(0, false);
            void track.offsetWidth;        // force reflow so the jump is not animated
            track.style.transition = '';
        }
    });

    function start() { if (!timer) timer = setInterval(next, INTERVAL); }
    function stop()  { clearInterval(timer); timer = null; }

    // Pause on hover (desktop)
    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);

    // Pause while the tab is hidden so slides don't pile up
    document.addEventListener('visibilitychange', function () {
        document.hidden ? stop() : start();
    });

    start();
})();


// CATEGORY FILTER

document.getElementById('categoryRow')
    .addEventListener('click', event => {

        const button = event.target.closest('[data-category]');

        if (!button) return;

        currentCategory = button.dataset.category;

        document.querySelectorAll('.chip')
            .forEach(chip => {

                chip.classList.toggle(
                    'active',
                    chip === button
                );
            });

        renderMenu();

    });

    // CATEGORY FILTER


// DRINKS DROPDOWN ELEMENTS

const drinkDropdownToggle =
    document.getElementById('drinkDropdownToggle');

const drinkSubmenu =
    document.getElementById('drinkSubmenu');


// OPEN AND CLOSE DROPDOWN

if (drinkDropdownToggle && drinkSubmenu) {

    drinkDropdownToggle.addEventListener('click', function () {

        const isOpen = drinkSubmenu.classList.toggle('show');

        drinkDropdownToggle.setAttribute(
            'aria-expanded',
            isOpen
        );

        drinkDropdownToggle.innerHTML = isOpen ? '▲' : '▼';

    });


    // DRINK SUBCATEGORY FILTER

    drinkSubmenu.addEventListener('click', function (event) {

        const button = event.target.closest('[data-subcategory]');

        if (!button) return;

        currentCategory = 'Drinks';

        currentDrinkSubcategory = button.dataset.subcategory.toLowerCase();

        // Activate Drinks category
        document.querySelectorAll('.chip').forEach(chip => {

            chip.classList.toggle(
                'active',
                chip.dataset.category === 'Drinks'
            );

        });

        // Highlight selected subcategory
        document.querySelectorAll('.drink-subchip').forEach(chip => {

            chip.classList.toggle(
                'active',
                chip === button
            );

        });

        renderMenu();

        // Close dropdown after selecting
        drinkSubmenu.classList.remove('show');

        drinkDropdownToggle.setAttribute(
            'aria-expanded',
            'false'
        );

        drinkDropdownToggle.innerHTML = '▼';

    });


    // MAIN CATEGORY FILTER

    document.getElementById('categoryRow')
        .addEventListener('click', event => {

            const button = event.target.closest('[data-category]');

            if (!button) return;

            currentCategory = button.dataset.category;

            // Reset drink subcategory
            currentDrinkSubcategory = 'All';

            // Remove selected subcategory
            document.querySelectorAll('.drink-subchip')
                .forEach(chip => chip.classList.remove('active'));

            // Update main category active state
            document.querySelectorAll('.chip')
                .forEach(chip => {

                    chip.classList.toggle(
                        'active',
                        chip === button
                    );

                });

            // Close dropdown
            drinkSubmenu.classList.remove('show');

            drinkDropdownToggle.setAttribute(
                'aria-expanded',
                'false'
            );

            drinkDropdownToggle.innerHTML = '▼';

            renderMenu();

        });


    // CLOSE DROPDOWN WHEN CLICKING OUTSIDE

    document.addEventListener('click', function (event) {

        const dropdown = document.querySelector('.drink-dropdown');

        if (dropdown && !dropdown.contains(event.target)) {

            drinkSubmenu.classList.remove('show');

            drinkDropdownToggle.setAttribute(
                'aria-expanded',
                'false'
            );

            drinkDropdownToggle.innerHTML = '▼';

        }

    });

}

// FOOTER YEAR
document.getElementById('year').textContent =
    new Date().getFullYear();

    // Removed an old misspelled renderMernu() call that stopped the script.