/* KCAL — Kerala food database.
   Values are per typical home serving (cooked weights where relevant),
   compiled from standard Indian food composition ranges (IFCT-style)
   adjusted for home recipes. Treat as honest estimates, not lab data. */
window.KCAL_FOODS = [
  /* ── Breakfast ─────────────────────────────── */
  {id:"puttu", name:"Puttu", ml:"പുട്ട്", cat:"Breakfast", serving:"1 puttu · 100 g", grams:100, kcal:165, p:3, c:30, f:4, fibre:2, tone:0, desc:"Steamed rice flour layered with coconut. Best with kadala curry or a ripe pazham."},
  {id:"kadala", name:"Kadala Curry", ml:"കടല കറി", cat:"Breakfast", serving:"1 serving · 150 g", grams:150, kcal:185, p:8, c:24, f:7, fibre:5, tone:2, desc:"Black chickpeas in roasted coconut gravy — the classic partner to puttu and appam."},
  {id:"appam", name:"Appam", ml:"അപ്പം", cat:"Breakfast", serving:"1 large appam", kcal:125, p:3, c:22, f:3, fibre:1, tone:4, desc:"Lace-edged fermented rice hopper, soft in the middle. Made for stews."},
  {id:"vegstew", name:"Vegetable Stew", ml:"വെജ് സ്റ്റ്യൂ", cat:"Breakfast", serving:"1 serving · 180 g", grams:180, kcal:135, p:3, c:12, f:8, fibre:3, tone:1, desc:"Coconut-milk stew with potato, carrot, beans and whole spices. Gentle, fragrant."},
  {id:"idiyappam", name:"Idiyappam", ml:"ഇടിയപ്പം", cat:"Breakfast", serving:"2 pieces", kcal:145, p:3, c:29, f:2, fibre:2, tone:4, desc:"String hoppers steamed soft. Lovely with egg curry or sweetened coconut milk."},
  {id:"dosa", name:"Dosa (plain)", ml:"ദോശ", cat:"Breakfast", serving:"1 medium dosa", kcal:115, p:3, c:20, f:3, fibre:1, tone:3, desc:"Fermented rice-and-urad crepe, crisp at the edges. Add sambar for balance."},
  {id:"idli", name:"Idli", ml:"ഇഡ്ഡലി", cat:"Breakfast", serving:"2 idlis · 90 g", grams:90, kcal:110, p:3, c:24, f:1, fibre:1, sugar:0, sodium:90, tone:4, desc:"Steamed rice cakes, soft and fluffy. Light, filling, easy on the stomach — add sambar separately if you like."},
  {id:"eggcurry", grams:180, name:"Egg Curry (Kerala style)", ml:"മുട്ട കറി", cat:"Breakfast", serving:"1 egg with gravy · 180 g", kcal:165, p:9, c:8, f:11, fibre:1, tone:2, desc:"Boiled eggs in onion-tomato-coconut gravy. The loyal friend of idiyappam."},

  /* ── Lunch / Thali ─────────────────────────── */
  {id:"mattarice", name:"Matta Rice (cooked)", ml:"മട്ട അരി", cat:"Lunch", serving:"1 cup cooked · 150 g", grams:150, kcal:185, p:4, c:38, f:1, fibre:3, tone:2, desc:"Red parboiled rice — the pride of every Kerala lunch plate. Fibre-rich and nutty."},
  {id:"parippu", name:"Parippu Curry", ml:"പരിപ്പ് കറി", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:130, p:6, c:16, f:5, fibre:4, tone:1, desc:"Moong dal simmered soft with coconut and a tempering of mustard and curry leaves."},
  {id:"avial", name:"Avial", ml:"അവിയൽ", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:125, p:3, c:14, f:7, fibre:4, tone:1, desc:"Mixed vegetables in coconut, curd and curry leaves. A sadhya essential."},
  {id:"thoran", name:"Beans Thoran", ml:"ബീൻസ് തോരൻ", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:85, p:3, c:9, f:5, fibre:3, tone:1, desc:"Finely chopped beans stir-fried with coconut, turmeric and mustard seeds."},
  {id:"koottu", name:"Koottu Curry", ml:"കൂട്ടുകറി", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:145, p:5, c:18, f:6, fibre:5, tone:0, desc:"Black chana and yam mashed with roasted coconut — hearty and deeply savoury."},
  {id:"sambar", name:"Sambar", ml:"സാമ്പാർ", cat:"Lunch", serving:"1 cup · 200 ml", kcal:95, p:4, c:13, f:3, fibre:3, tone:2, desc:"Toor dal with vegetables, tamarind and sambar masala. The soul of the thali."},
  {id:"morucurry", name:"Moru Curry", ml:"മോരു കറി", cat:"Lunch", serving:"1 serving · 180 g", grams:180, kcal:70, p:3, c:7, f:4, fibre:1, tone:4, desc:"Spiced buttermilk curry with ash gourd. Cooling, light, unmistakably Malayali."},
  {id:"chicken", name:"Kerala Chicken Curry", ml:"ചിക്കൻ കറി", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:230, p:22, c:7, f:12, fibre:1, tone:2, desc:"Home-style chicken in coconut-onion masala with curry leaves and black pepper."},
  {id:"beef", name:"Beef Fry", ml:"ബീഫ് ഫ്രൈ", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:245, p:24, c:6, f:14, fibre:2, tone:5, desc:"Small beef pieces fried crisp with shallots, curry leaves and crushed pepper."},
  {id:"fish", name:"Meen Mulakittathu", ml:"മീൻ മുളകിട്ടത്", cat:"Lunch", serving:"1 piece · 120 g", grams:120, kcal:155, p:18, c:4, f:8, fibre:1, tone:5, desc:"Ayala or mathi cooked in a fiery chilli-tamarind gravy. Better on day two."},
  {id:"eggthoran", name:"Egg Thoran", ml:"മുട്ട തോരൻ", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:150, p:9, c:6, f:10, fibre:2, tone:3, desc:"Scrambled egg tossed with coconut, onion, green chilli and curry leaves."},
  {id:"kappa", name:"Kappa Puzhukku", ml:"കപ്പ പുഴുക്ക്", cat:"Lunch", serving:"1 serving · 180 g", grams:180, kcal:205, p:2, c:42, f:2, fibre:4, tone:3, desc:"Mashed tapioca with coconut and shallots. Made to be eaten with fish curry."},

  /* ── Evening snacks ────────────────────────── */
  {id:"pazham", name:"Pazham Pori", ml:"പഴം പൊരി", cat:"Snacks", serving:"1 large piece", kcal:170, p:2, c:28, f:6, fibre:2, tone:3, desc:"Ripe plantain dipped in maida batter and fried golden. Tea-time royalty."},
  {id:"pappadam", name:"Pappadam (fried)", ml:"പപ്പടം", cat:"Snacks", serving:"1 pappadam", kcal:48, p:1, c:7, f:2, fibre:0, tone:1, desc:"Crisp urad cracker. Small, salty, dangerously easy to finish."},
  {id:"unnakaya", name:"Unnakaya", ml:"ഉന്നക്കായ", cat:"Snacks", serving:"1 piece", kcal:225, p:5, c:32, f:9, fibre:2, tone:2, desc:"Sweet banana-and-coconut fried snack from Malabar. A celebration in itself."},
  {id:"neyyappam", name:"Neyyappam", ml:"നെയ്യപ്പം", cat:"Snacks", serving:"1 piece", kcal:135, p:2, c:21, f:5, fibre:1, tone:3, desc:"Rice-flour and jaggery fritters fried in ghee, flavoured with cardamom."},
  {id:"achappam", name:"Achappam", ml:"അച്ചപ്പം", cat:"Snacks", serving:"1 piece", kcal:95, p:1, c:14, f:4, fibre:0, tone:1, desc:"Delicate rose cookies, crisp and lightly sweet. Handle with care — they shatter."},
  {id:"kozhukatta", name:"Kozhukatta", ml:"കൊഴുക്കട്ട", cat:"Snacks", serving:"1 piece (sweet)", kcal:115, p:2, c:22, f:3, fibre:1, tone:4, desc:"Steamed rice-flour shells with sweet coconut-jaggery filling."},
  {id:"chips", name:"Banana Chips", ml:"വാഴക്ക ചിപ്സ്", cat:"Snacks", serving:"Small handful · 30 g", grams:30, kcal:155, p:1, c:16, f:10, fibre:1, tone:3, desc:"Thin coconut-oil fried banana chips. The tin never stays full for long."},

  /* ── Drinks ────────────────────────────────── */
  {id:"kattan", name:"Kattan Chaya", ml:"കട്ടൻ ചായ", cat:"Drinks", serving:"1 glass, with sugar", kcal:28, p:0, c:7, f:0, fibre:0, tone:5, desc:"Strong black tea, just as it should be. Without sugar it is nearly zero."},
  {id:"milktea", name:"Tea with Milk", ml:"പാൽ ചായ", cat:"Drinks", serving:"1 cup, with sugar", kcal:65, p:2, c:11, f:2, fibre:0, tone:3, desc:"Homemade milk tea — the pause button between work and evening."},
  {id:"chukku", name:"Chukku Coffee", ml:"ചുക്ക് കാപ്പി", cat:"Drinks", serving:"1 cup", kcal:18, p:0, c:4, f:0, fibre:0, tone:5, desc:"Dry-ginger spiced coffee. Warming, clearing, grandmother-approved."},
  {id:"neermoru", name:"Neer Moru", ml:"നീർ മോര്", cat:"Drinks", serving:"1 glass · 250 ml", kcal:55, p:3, c:6, f:2, fibre:0, tone:4, desc:"Spiced buttermilk with curry leaves and a whisper of ginger. Summer’s saviour."},
  {id:"elaneer", name:"Tender Coconut Water", ml:"ഇളനീർ", cat:"Drinks", serving:"1 tender coconut · 300 ml", kcal:60, p:1, c:14, f:0, fibre:1, tone:1, desc:"Nature’s own energy drink, straight from the shell."},

  /* ── Dinner ────────────────────────────────── */
  {id:"pathiri", name:"Pathiri", ml:"പത്തിരി", cat:"Dinner", serving:"2 pathiris", kcal:130, p:3, c:26, f:2, fibre:1, tone:4, desc:"Soft rice-flour flatbreads from Malabar, made to scoop up any curry."},
  {id:"meenpollichathu", name:"Meen Pollichathu", ml:"മീൻ പൊള്ളിച്ചത്", cat:"Dinner", serving:"1 serving · 150 g", grams:150, kcal:195, p:20, c:6, f:10, fibre:1, tone:5, desc:"Fish marinated in spices, wrapped in banana leaf and roasted. Fragrant and fiery."},
  {id:"chickenstew", name:"Chicken Stew (Kerala style)", ml:"ചിക്കൻ സ്റ്റ്യൂ", cat:"Dinner", serving:"1 serving · 220 g", grams:220, kcal:215, p:16, c:11, f:12, fibre:2, sugar:3, sodium:520, tone:0, desc:"Chicken simmered in coconut milk with potato, carrot and whole spices."},
  {id:"parotta", name:"Kerala Parotta", ml:"പറോട്ട", cat:"Dinner", serving:"1 parotta", kcal:285, p:6, c:38, f:12, fibre:2, tone:3, desc:"Flaky, layered, unapologetic. Best shared, best with beef or egg curry."},

  /* ── India & beyond ──────────────────────────── */
  {id:"butterchicken", name:"Butter Chicken", ml:"बटर चिकन", cat:"Indian", serving:"1 serving · 250 g", grams:250, kcal:490, p:28, c:14, f:36, fibre:3, sugar:8, sodium:1050, tone:2, desc:"Tandoor chicken folded into tomato-butter-cream makhani. Rich, silky, iconic."},
  {id:"dal", name:"Dal Tadka", ml:"दाल तड़का", cat:"Indian", serving:"1 serving · 200 g", grams:200, kcal:210, p:10, c:24, f:8, fibre:7, sugar:3, sodium:620, tone:1, desc:"Yellow dal finished with ghee, garlic and red chillies. Home in a bowl."},
  {id:"paneer", name:"Paneer Butter Masala", ml:"पनीर बटर मसाला", cat:"Indian", serving:"1 serving · 220 g", grams:220, kcal:420, p:16, c:16, f:32, fibre:3, sugar:7, sodium:980, tone:2, desc:"Paneer cubes in a creamy tomato-cashew gravy. Best with butter naan."},
  {id:"biryani", name:"Chicken Biryani", ml:"चिकन बिरयानी", cat:"Biriyani", serving:"1 plate · 300 g", grams:300, kcal:640, p:26, c:78, f:24, fibre:5, sugar:5, sodium:1250, tone:2, desc:"Layered basmati with spiced chicken, saffron and fried onions. A full celebration."},
  {id:"chole", name:"Chole (Chickpea Curry)", ml:"छोले", cat:"Indian", serving:"1 serving · 200 g", grams:200, kcal:245, p:9, c:32, f:8, fibre:9, sugar:3, sodium:640, tone:3, desc:"Spiced chickpea curry with onion-tomato masala. The hearty half of the famous plate."},
  {id:"bhature", name:"Bhature", ml:"भटूरे", cat:"Indian", serving:"1 bhature · 80 g", grams:80, kcal:245, p:5, c:34, f:11, fibre:2, sugar:1, sodium:380, tone:3, desc:"Puffy deep-fried leavened bread, golden and pillowy. Made for chole."},
  {id:"rajma", name:"Rajma Curry", ml:"राजमा", cat:"Indian", serving:"1 serving · 200 g", grams:200, kcal:235, p:11, c:30, f:7, fibre:9, sugar:3, sodium:560, tone:1, desc:"Kidney beans simmered in a tomato-onion gravy. Comfort, North Indian style — pair with rice if you like."},
  {id:"pavbhaji", name:"Bhaji (Mixed Vegetable Masala)", ml:"भाजी", cat:"Indian", serving:"1 serving · 220 g", grams:220, kcal:245, p:6, c:28, f:11, fibre:6, sugar:5, sodium:720, tone:2, desc:"Mashed vegetables simmered in butter and pav bhaji masala. Scoop it with pav, logged separately."},
  {id:"pav", name:"Pav (Bread Roll)", ml:"पाव", cat:"Indian", serving:"1 roll · 60 g", grams:60, kcal:165, p:5, c:30, f:3, fibre:1, sugar:2, sodium:300, tone:3, desc:"Soft buttered bread roll. The vehicle for bhaji, misal and keema alike."},
  {id:"jeerarice", name:"Jeera Rice", ml:"जीरा चावल", cat:"Indian", serving:"1 cup cooked · 180 g", grams:180, kcal:230, p:5, c:44, f:3, fibre:2, sugar:0, sodium:380, tone:4, desc:"Basmati tempered with cumin in ghee. Simple, fragrant, endlessly pairable."},
  {id:"masaladosa", name:"Mysore Masala Dosa", ml:"ಮಸಾಲ ದೋಸೆ", cat:"Indian", serving:"1 stuffed dosa · 180 g", grams:180, kcal:380, p:8, c:54, f:14, fibre:4, sugar:4, sodium:720, tone:3, desc:"Crisp dosa smeared with spicy garlic chutney, stuffed with potato masala."},

  {id:"carbonara", name:"Spaghetti Carbonara", ml:"Carbonara", cat:"Italian", serving:"1 serving · 320 g", grams:320, kcal:640, p:24, c:72, f:26, fibre:3, sugar:4, sodium:980, tone:2, desc:"Pasta with egg, pecorino, guanciale and black pepper. Rome on a plate."},
  {id:"pizza", name:"Margherita Pizza", ml:"Margherita", cat:"Italian", serving:"1 slice · 125 g", grams:125, kcal:285, p:12, c:36, f:9, fibre:2, sugar:5, sodium:640, tone:2, desc:"Wood-fired crust, San Marzano tomato, fior di latte mozzarella, basil."},
  {id:"alfredo", name:"Chicken Alfredo Pasta", ml:"Alfredo", cat:"Italian", serving:"1 serving · 280 g", grams:280, kcal:720, p:32, c:68, f:34, fibre:3, sugar:6, sodium:1050, tone:4, desc:"Fettuccine in parmesan cream sauce with grilled chicken. Indulgent and proud of it."},
  {id:"bruschetta", name:"Bruschetta", ml:"Bruschetta", cat:"Italian", serving:"2 pieces", kcal:180, p:5, c:24, f:7, fibre:2, sugar:4, sodium:380, tone:2, desc:"Grilled bread rubbed with garlic, topped with tomato, basil and olive oil."},
  {id:"lasagna", name:"Beef Lasagna", ml:"Lasagna", cat:"Italian", serving:"1 serving · 250 g", grams:250, kcal:520, p:26, c:45, f:26, fibre:4, sugar:7, sodium:920, tone:5, desc:"Layered pasta, slow beef ragù and béchamel, baked until bubbling."},
  {id:"caesar", name:"Caesar Salad", ml:"Caesar", cat:"Italian", serving:"1 bowl · 220 g", grams:220, kcal:340, p:14, c:18, f:24, fibre:3, sugar:3, sodium:780, tone:1, desc:"Romaine, parmesan, croutons and anchovy dressing. Add chicken for a full meal."},

  {id:"sushi", name:"Salmon Sushi Rolls", ml:"鮨", cat:"Japanese", serving:"8 pieces", kcal:360, p:14, c:58, f:7, fibre:2, sugar:9, sodium:720, tone:5, desc:"Salmon maki with sushi-seasoned rice. Clean, delicate, precise."},
  {id:"miso", name:"Miso Soup with Tofu", ml:"味噌汁", cat:"Japanese", serving:"1 bowl · 250 ml", kcal:85, p:5, c:6, f:4, fibre:1, sugar:2, sodium:900, tone:4, desc:"Fermented soybean broth with soft tofu and wakame. Light but deeply savoury."},
  {id:"ramen", name:"Chicken Ramen", ml:"ラーメン", cat:"Japanese", serving:"1 bowl · 450 g", grams:450, kcal:520, p:28, c:68, f:14, fibre:4, sugar:6, sodium:2100, tone:2, desc:"Noodles in rich broth with chashu-style chicken, egg and spring onion."},
  {id:"teriyaki", name:"Teriyaki Chicken Donburi", ml:"照り焼き", cat:"Japanese", serving:"1 bowl · 350 g", grams:350, kcal:610, p:30, c:74, f:20, fibre:4, sugar:14, sodium:1180, tone:3, desc:"Glazed teriyaki chicken over steamed rice with sesame. Sweet-savoury balance."},
  {id:"edamame", name:"Edamame", ml:"枝豆", cat:"Japanese", serving:"1 cup shelled · 120 g", grams:120, kcal:190, p:17, c:14, f:7, fibre:8, sugar:2, sodium:15, tone:1, desc:"Steamed green soybeans with a pinch of salt. Protein-packed snacking."},

  {id:"hakka", name:"Veg Hakka Noodles", ml:"炒面", cat:"Chinese", serving:"1 plate · 280 g", grams:280, kcal:480, p:11, c:68, f:16, fibre:5, sugar:7, sodium:980, tone:2, desc:"Wok-tossed noodles with crunchy vegetables and soy-garlic seasoning."},
  {id:"friedrice", name:"Chicken Fried Rice", ml:"炒飯", cat:"Chinese", serving:"1 plate · 300 g", grams:300, kcal:560, p:22, c:72, f:18, fibre:4, sugar:5, sodium:1100, tone:3, desc:"Smoky wok rice with egg, chicken, peas and spring onion."},
  {id:"manchurian", name:"Chicken Manchurian", ml:"炸鸡", cat:"Chinese", serving:"1 serving with gravy", kcal:380, p:20, c:28, f:20, fibre:3, sugar:9, sodium:1250, tone:2, desc:"Crisp chicken balls in a garlic-soy Indo-Chinese glaze. Made for fried rice."},
  {id:"springrolls", name:"Vegetable Spring Rolls", ml:"春卷", cat:"Chinese", serving:"2 rolls, fried", kcal:260, p:5, c:30, f:13, fibre:3, sugar:4, sodium:620, tone:3, desc:"Crackly rolls stuffed with glass noodles and vegetables, sweet chilli dip."},
  {id:"kungpao", name:"Kung Pao Chicken", ml:"宫保鸡丁", cat:"Chinese", serving:"1 serving · 240 g", grams:240, kcal:420, p:28, c:22, f:24, fibre:4, sugar:10, sodium:1050, tone:5, desc:"Sichuan-pepper chicken with peanuts, dried chillies and scallions."},
  {id:"hotsour", name:"Hot & Sour Soup", ml:"酸辣汤", cat:"Chinese", serving:"1 bowl · 300 ml", kcal:140, p:8, c:16, f:5, fibre:2, sugar:4, sodium:1300, tone:4, desc:"Peppery, tangy broth with mushrooms, tofu and bamboo shoots."},

  {id:"burrito", name:"Chicken Burrito", ml:"Burrito", cat:"Mexican", serving:"1 large burrito", kcal:680, p:32, c:78, f:26, fibre:8, sugar:5, sodium:1240, tone:1, desc:"Flour tortilla with chicken, rice, beans, salsa and cheese. A meal in hand."},
  {id:"tacos", name:"Beef Tacos", ml:"Tacos", cat:"Mexican", serving:"2 soft tacos", kcal:460, p:22, c:38, f:24, fibre:5, sugar:4, sodium:880, tone:2, desc:"Seasoned beef, lettuce, pico de gallo and cheese in warm tortillas."},
  {id:"quesadilla", name:"Cheese Quesadilla", ml:"Quesadilla", cat:"Mexican", serving:"1 quesadilla", kcal:520, p:19, c:42, f:31, fibre:3, sugar:2, sodium:980, tone:3, desc:"Griddled tortilla melted through with cheese. Simple and unstoppable."},
  {id:"guac", name:"Guacamole", ml:"Guacamole", cat:"Mexican", serving:"1 serving · 120 g", grams:120, kcal:165, p:2, c:9, f:14, fibre:7, sugar:1, sodium:320, tone:1, desc:"Smashed avocado with lime, onion and coriander. Chips logged separately."},
  {id:"tortillachips", name:"Tortilla Chips", ml:"Totopos", cat:"Mexican", serving:"1 handful · 30 g", grams:30, kcal:150, p:2, c:19, f:7, fibre:2, sugar:0, sodium:200, tone:3, desc:"Crisp fried corn chips for scooping guacamole and salsas."},
  {id:"nachos", name:"Loaded Nachos", ml:"Nachos", cat:"Mexican", serving:"1 serving · 200 g", grams:200, kcal:620, p:18, c:52, f:38, fibre:6, sugar:4, sodium:1150, tone:3, desc:"Chips layered with cheese sauce, beans, jalapeño and sour cream. Party food."},

  {id:"burger", name:"Classic Cheeseburger", ml:"Burger", cat:"American", serving:"1 burger · 240 g", grams:240, kcal:550, p:26, c:40, f:30, fibre:2, sugar:8, sodium:1050, tone:5, desc:"Beef patty, cheddar, lettuce, tomato and sauce in a toasted bun."},
  {id:"fries", name:"French Fries", ml:"Fries", cat:"American", serving:"Medium · 117 g", grams:117, kcal:365, p:5, c:48, f:17, fibre:5, sugar:1, sodium:420, tone:3, desc:"Golden, salted, crisp outside and fluffy inside. The universal side."},
  {id:"pancakes", grams:140, name:"Pancakes with Syrup", ml:"Pancakes", cat:"American", serving:"2 medium pancakes · 140 g", kcal:520, p:8, c:86, f:14, fibre:2, sugar:28, sodium:620, tone:3, desc:"Fluffy buttermilk pancakes drowned — lovingly — in maple syrup."},
  {id:"chickensand", name:"Grilled Chicken Sandwich", ml:"Sandwich", cat:"American", serving:"1 sandwich", kcal:480, p:30, c:42, f:20, fibre:3, sugar:6, sodium:1100, tone:1, desc:"Marinated grilled chicken, slaw and garlic mayo in a brioche bun."},
  {id:"maccheese", name:"Mac & Cheese", ml:"Mac & Cheese", cat:"American", serving:"1 cup · 200 g", grams:200, kcal:430, p:15, c:44, f:21, fibre:2, sugar:6, sodium:980, tone:3, desc:"Elbow pasta baked in a molten cheddar sauce. Pure comfort."},

  {id:"shawarma", name:"Chicken Shawarma Wrap", ml:"شاورما", cat:"Middle Eastern", serving:"1 wrap", kcal:520, p:30, c:52, f:20, fibre:5, sugar:5, sodium:1150, tone:2, desc:"Marinated chicken shaved off the spit with garlic sauce and pickles."},
  {id:"falafel", name:"Falafel Wrap", ml:"فلافل", cat:"Middle Eastern", serving:"1 wrap", kcal:460, p:13, c:58, f:19, fibre:10, sugar:5, sodium:820, tone:1, desc:"Crisp falafel, tahini, salad and herbs in a soft wrap. Plant-fuelled and filling."},
  {id:"hummus", name:"Hummus", ml:"حمص", cat:"Middle Eastern", serving:"1 serving · 150 g", grams:150, kcal:235, p:7, c:24, f:12, fibre:6, sugar:1, sodium:420, tone:4, desc:"Silky chickpea-tahini dip with lemon and olive oil. Pita logged separately."},
  {id:"pita", name:"Pita Bread", ml:"خبز", cat:"Middle Eastern", serving:"1 pita · 60 g", grams:60, kcal:170, p:6, c:33, f:3, fibre:2, sugar:1, sodium:320, tone:3, desc:"Soft pocket bread for scooping hummus and wrapping falafel."},
  {id:"tabbouleh", name:"Tabbouleh", ml:"تبولة", cat:"Middle Eastern", serving:"1 cup · 180 g", grams:180, kcal:170, p:4, c:22, f:8, fibre:5, sugar:2, sodium:480, tone:1, desc:"Parsley, mint, bulgur, tomato and lemon — bright and herbaceous."},

  {id:"padthai", name:"Pad Thai", ml:"ผัดไทย", cat:"Thai", serving:"1 plate · 300 g", grams:300, kcal:580, p:24, c:72, f:22, fibre:4, sugar:14, sodium:1400, tone:2, desc:"Rice noodles with egg, tamarind, peanuts and chives. Bangkok street classic."},
  {id:"greencurry", name:"Thai Green Curry", ml:"แกงเขียวหวาน", cat:"Thai", serving:"1 serving · 280 g curry", grams:280, kcal:345, p:20, c:14, f:20, fibre:4, sugar:6, sodium:1100, tone:1, desc:"Coconut green curry with Thai basil. Jasmine rice logged separately if you like."},
  {id:"tomyum", name:"Tom Yum Soup", ml:"ต้มยำกุ้ง", cat:"Thai", serving:"1 bowl · 300 ml", kcal:180, p:14, c:12, f:9, fibre:2, sugar:4, sodium:1600, tone:5, desc:"Hot-sour prawn broth with lemongrass, galangal and lime leaf."},

  {id:"bibimbap", name:"Bibimbap", ml:"비빔밥", cat:"Korean", serving:"1 bowl · 380 g", grams:380, kcal:560, p:24, c:70, f:18, fibre:7, sugar:10, sodium:1180, tone:2, desc:"Rice topped with seasoned vegetables, beef, fried egg and gochujang."},
  {id:"kimchirice", name:"Kimchi Fried Rice", ml:"김치볶음밥", cat:"Korean", serving:"1 plate · 300 g", grams:300, kcal:480, p:16, c:66, f:16, fibre:6, sugar:5, sodium:1350, tone:2, desc:"Aged kimchi fried with rice, sesame oil and a fried egg on top."},

  {id:"greek", name:"Greek Salad", ml:"Χωριάτικη", cat:"Mediterranean", serving:"1 bowl · 260 g", grams:260, kcal:280, p:8, c:12, f:22, fibre:4, sugar:6, sodium:720, tone:1, desc:"Tomato, cucumber, olives and feta under oregano and good olive oil."},
  {id:"paella", name:"Seafood Paella", ml:"Paella", cat:"Mediterranean", serving:"1 plate · 320 g", grams:320, kcal:590, p:26, c:72, f:20, fibre:5, sugar:5, sodium:1250, tone:2, desc:"Saffron rice with prawns, mussels and calamari, socarrat crust intact."},
  {id:"batterfish", name:"Batter-Fried Fish Fillet", ml:"Fried Fish", cat:"Seafood", serving:"1 fillet · 150 g", grams:150, kcal:325, p:20, c:18, f:16, fibre:1, sugar:1, sodium:640, tone:5, desc:"Beer-battered fish, crisp outside and flaky within. Chips logged separately."},

  /* ── Kerala — second helping ─────────────────── */
  {id:"vendakka", name:"Vendakka Mezhukkupuratti", ml:"വെണ്ടയ്ക്ക മെഴുക്കുപുരട്ടി", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:115, p:3, c:10, f:7, fibre:4, sugar:2, sodium:340, tone:1, desc:"Okra stir-fried crisp with shallots, mustard and curry leaves. A lunch-table constant."},
  {id:"cabbagethoran", name:"Cabbage Thoran", ml:"കാബേജ് തോരൻ", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:80, p:2, c:9, f:4, fibre:3, sugar:3, sodium:250, tone:1, desc:"Cabbage tossed with coconut, turmeric and green chilli. Light, fresh, everyday."},
  {id:"beetrootthoran", name:"Beetroot Thoran", ml:"ബീറ്റ്റൂട്ട് തോരൻ", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:95, p:2, c:12, f:4, fibre:3, sugar:6, sodium:260, tone:2, desc:"Sweet-earthy beetroot with coconut — the pink jewel of the thali."},
  {id:"erissery", name:"Erissery", ml:"എരിശ്ശേരി", cat:"Lunch", serving:"1 serving · 180 g", grams:180, kcal:155, p:5, c:18, f:7, fibre:5, sugar:4, sodium:360, tone:3, desc:"Pumpkin and black-eyed peas mashed with coconut and a crackling tempering."},
  {id:"olan", name:"Olan", ml:"ഓലൻ", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:95, p:2, c:10, f:5, fibre:3, sugar:3, sodium:300, tone:4, desc:"Ash gourd and cowpeas simmered in coconut milk — the quiet Onam dish."},
  {id:"kalan", name:"Kalan", ml:"കാളൻ", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:115, p:3, c:12, f:5, fibre:2, sugar:4, sodium:330, tone:4, desc:"Raw banana and yam in sour curd-coconut gravy. Cooling and tangy."},
  {id:"pachadi", name:"Beetroot Pachadi", ml:"പച്ചടി", cat:"Lunch", serving:"1 serving · 100 g", grams:100, kcal:80, p:2, c:9, f:4, fibre:2, sugar:5, sodium:280, tone:2, desc:"Beetroot in curd with mustard tempering — sweet, sour, blushing pink."},
  {id:"kichadi", name:"Kichadi", ml:"കിച്ചടി", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:90, p:3, c:8, f:6, fibre:2, sugar:3, sodium:300, tone:4, desc:"Cucumber and curd with green chilli and curry-leaf tempering."},
  {id:"chemmeencurry", grams:180, name:"Chemmeen Curry", ml:"ചെമ്മീൻ കറി", cat:"Lunch", serving:"1 serving · 180 g", kcal:185, p:18, c:8, f:9, fibre:2, sugar:3, sodium:620, tone:5, desc:"Prawns in a coconut-tamarind curry with kudam puli. Coastal Kerala in a bowl."},
  {id:"karimeen", name:"Karimeen Pollichathu", ml:"കരിമീൻ പൊള്ളിച്ചത്", cat:"Dinner", serving:"1 serving, banana-leaf roasted", kcal:215, p:22, c:6, f:11, fibre:1, sugar:3, sodium:560, tone:5, desc:"Pearl-spot fish smeared with masala and roasted in a banana leaf. Alappuzha’s pride."},
  {id:"ayalafry", name:"Ayala Fry", ml:"അയല പൊരിച്ചത്", cat:"Lunch", serving:"1 piece · 130 g", grams:130, kcal:175, p:19, c:3, f:9, fibre:1, sugar:1, sodium:480, tone:5, desc:"Mackerel marinated in chilli, turmeric and salt, shallow-fried crisp."},
  {id:"beefcurry", name:"Kerala Beef Curry", ml:"ബീഫ് കറി", cat:"Lunch", serving:"1 serving · 180 g", grams:180, kcal:245, p:24, c:9, f:12, fibre:2, sugar:3, sodium:540, tone:5, desc:"Beef slow-cooked with onion, tomato and garam masala. Sunday-special energy."},
  {id:"porkfry", name:"Kerala Pork Fry", ml:"പോർക്ക് ഫ്രൈ", cat:"Dinner", serving:"1 serving · 150 g", grams:150, kcal:285, p:23, c:7, f:17, fibre:2, sugar:2, sodium:520, tone:2, desc:"Pork pieces roasted with shallots, pepper and curry leaves until caramelised."},
  {id:"duckroast", name:"Duck Roast", ml:"താറാവ് റോസ്റ്റ്", cat:"Dinner", serving:"1 serving · 180 g", grams:180, kcal:255, p:24, c:9, f:13, fibre:2, sugar:4, sodium:560, tone:5, desc:"Slow-roasted duck in a dark, peppery onion masala. A Kottayam celebration."},
  {id:"malabarbiri", name:"Malabar Biryani", ml:"മലബാർ ബിരിയാണി", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:655, p:25, c:80, f:24, fibre:5, sugar:5, sodium:1250, tone:2, desc:"Short-grain rice layered with spiced chicken, fried onions and mint. Calicut royalty."},
  {id:"neychoru", name:"Neychoru", ml:"നെയ്ച്ചോറ്", cat:"Lunch", serving:"1 cup cooked · 180 g", grams:180, kcal:265, p:5, c:40, f:9, fibre:2, sugar:0, sodium:320, tone:3, desc:"Ghee rice with cashew, raisins and whole spices. Biryani’s elegant partner."},
  {id:"pidi", name:"Pidi (Rice Dumplings)", ml:"പിടി", cat:"Dinner", serving:"1 serving · 170 g", grams:170, kcal:255, p:4, c:48, f:5, fibre:2, sugar:1, sodium:260, tone:1, desc:"Hand-made rice dumplings from Malabar. Dunk them in chicken curry, logged separately."},
  {id:"vattayappam", name:"Vattayappam", ml:"വട്ടയപ്പം", cat:"Breakfast", serving:"1 large piece", kcal:135, p:2, c:27, f:2, fibre:1, sugar:8, sodium:80, tone:4, desc:"Steamed fermented rice cake, soft and spongy, lightly sweet with coconut."},
  {id:"elaada", name:"Ela Ada", ml:"ഇലയട", cat:"Snacks", serving:"1 ada", kcal:155, p:2, c:29, f:3, fibre:2, sugar:10, sodium:40, tone:1, desc:"Rice-flour parcels with jaggery-coconut filling steamed in banana leaf."},
  {id:"unniappam", name:"Unniappam", ml:"ഉണ്ണിയപ്പം", cat:"Snacks", serving:"2 pieces", kcal:95, p:1, c:16, f:3, fibre:1, sugar:7, sodium:35, tone:3, desc:"Mini rice-jaggery fritters, crisp outside and soft within. Neyyappam’s little sibling."},
  {id:"kumbalappam", name:"Kumbalappam", ml:"കുമ്പളയപ്പം", cat:"Snacks", serving:"1 piece", kcal:145, p:2, c:27, f:3, fibre:2, sugar:9, sodium:45, tone:3, desc:"Ash-gourd rice cakes steamed in a woven basket of palm leaves."},
  {id:"avalmilk", name:"Avalum Milum", ml:"അവലും മിലും", cat:"Snacks", serving:"1 bowl · 200 g soaked in milk", grams:200, kcal:185, p:5, c:31, f:4, fibre:2, sugar:12, sodium:110, tone:4, desc:"Beaten rice softened in milk with banana, coconut and jaggery. Onam-morning comfort."},
  {id:"pazhamnirachathu", name:"Pazham Nirachathu", ml:"പഴം നിറച്ചത്", cat:"Snacks", serving:"1 stuffed banana", kcal:195, p:4, c:31, f:6, fibre:3, sugar:14, sodium:70, tone:2, desc:"Ripe plantain stuffed with sweet coconut and fried. Malabar’s beloved iftar treat."},
  {id:"parippuvada", name:"Parippu Vada", ml:"പരിപ്പുവട", cat:"Snacks", serving:"2 pieces", kcal:185, p:6, c:21, f:8, fibre:4, sugar:2, sodium:340, tone:3, desc:"Crisp chana-dal fritters with shallots and curry leaves. Made for evening tea."},
  {id:"uzhunnuvada", name:"Uzhunnu Vada", ml:"ഉഴുന്നുവട", cat:"Snacks", serving:"2 pieces", kcal:195, p:5, c:25, f:8, fibre:3, sugar:1, sodium:380, tone:4, desc:"Fluffy urad-dal doughnuts, golden and savoury. Sambar’s best friend."},
  {id:"bondaa", name:"Vazhakkai Bonda", ml:"വാഴക്ക ബോണ്ട", cat:"Snacks", serving:"2 pieces", kcal:165, p:3, c:20, f:8, fibre:3, sugar:2, sodium:320, tone:3, desc:"Raw-banana fritters in spiced besan batter. Rainy-day nostalgia."},
  {id:"murukku", name:"Kerala Murukku", ml:"മുറുക്ക്", cat:"Snacks", serving:"Small handful · 35 g", grams:35, kcal:155, p:3, c:18, f:8, fibre:1, sugar:0, sodium:260, tone:3, desc:"Crisp spiral rice-flour snack with sesame and cumin. Impossible to eat one."},
  {id:"sharkaraupperi", name:"Sharkara Upperi", ml:"ശർക്കര ഉപ്പേരി", cat:"Snacks", serving:"Small handful · 40 g", grams:40, kcal:165, p:1, c:25, f:7, fibre:2, sugar:11, sodium:60, tone:5, desc:"Banana chips coated in molten jaggery — the Onam sadhya star."},
  {id:"chakkachips", name:"Chakka Chips", ml:"ചക്ക ചിപ്സ്", cat:"Snacks", serving:"Small handful · 30 g", grams:30, kcal:150, p:1, c:17, f:9, fibre:2, sugar:3, sodium:130, tone:3, desc:"Jackfruit sliced thin and fried in coconut oil. Seasonal and short-lived."},
  {id:"chakkacurry", name:"Chakka Curry", ml:"ചക്കക്കറി", cat:"Lunch", serving:"1 serving · 180 g", grams:180, kcal:145, p:4, c:17, f:7, fibre:5, sugar:2, sodium:380, tone:1, desc:"Raw jackfruit curry with coconut and chillies. The meat of the poor, richly spiced."},
  {id:"idichakka", name:"Idichakka Thoran", ml:"ഇടിച്ചക്ക തോരൻ", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:120, p:3, c:15, f:5, fibre:5, sugar:2, sodium:330, tone:1, desc:"Tender jackfruit shredded and stir-fried with coconut. A Kuttanadan favourite."},
  {id:"mangacurry", name:"Manga Curry", ml:"മാങ്ങാക്കറി", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:95, p:1, c:11, f:5, fibre:2, sugar:4, sodium:340, tone:3, desc:"Raw mango cooked in coconut with mustard tempering. Sour, fresh, summery."},
  {id:"injicurry", name:"Inji Curry", ml:"ഇഞ്ചിക്കറി", cat:"Lunch", serving:"1 serving · 80 g", grams:80, kcal:75, p:1, c:11, f:3, fibre:1, sugar:6, sodium:340, tone:2, desc:"Ginger and jaggery curry — the Onam sadhya’s fiery palate cleanser."},
  {id:"muringa", name:"Muringa Curry", ml:"മുരിങ്ങക്കറി", cat:"Lunch", serving:"1 serving · 160 g", grams:160, kcal:100, p:2, c:11, f:5, fibre:3, sugar:3, sodium:360, tone:1, desc:"Drumsticks simmered in coconut gravy with dal. Nutty, wholesome, papad-friendly."},
  {id:"chemmeenthoran", grams:150, name:"Chemmeen Thoran", ml:"ചെമ്മീൻ തോരൻ", cat:"Lunch", serving:"1 serving · 150 g", kcal:165, p:16, c:7, f:8, fibre:2, sugar:2, sodium:480, tone:5, desc:"Small prawns tossed dry with coconut, turmeric and curry leaves."},
  {id:"njanducurry", name:"Njandu Curry", ml:"ഞണ്ടുകറി", cat:"Dinner", serving:"1 serving · crab curry", kcal:195, p:18, c:10, f:10, fibre:2, sugar:3, sodium:640, tone:5, desc:"Backwater crab in a peppery coconut gravy. Worth every minute of picking."},
  {id:"kalumakaya", name:"Kallummakaya Fry", ml:"കല്ലുമ്മക്കായ ഫ്രൈ", cat:"Snacks", serving:"1 serving · mussels fry", kcal:175, p:15, c:9, f:8, fibre:1, sugar:2, sodium:520, tone:5, desc:"Malabar mussels fried with onion, chilli and curry leaves."},
  {id:"koonthal", name:"Koonthal Fry", ml:"കൂന്തൽ ഫ്രൈ", cat:"Snacks", serving:"1 serving · squid fry", kcal:185, p:16, c:12, f:9, fibre:1, sugar:3, sodium:540, tone:5, desc:"Squid rings in a spicy masala fry. The toddy-shop classic, home version."},
  {id:"chattipathiri", grams:200, name:"Chatti Pathiri", ml:"ചട്ടിപ്പത്തിരി", cat:"Dinner", serving:"1 serving · 200 g", kcal:325, p:10, c:39, f:14, fibre:2, sugar:5, sodium:460, tone:3, desc:"Malabar’s layered pancake bake with spicy chicken or beef filling."},
  {id:"surka", name:"Surka", ml:"സുർക്ക", cat:"Breakfast", serving:"2 sweet rice cakes · 140 g", grams:140, kcal:215, p:3, c:35, f:7, fibre:1, sugar:10, sodium:60, tone:3, desc:"Sweet fermented rice cakes, soft and spongy. Pairs with mutta roast, logged separately."},
  {id:"thengachammanthi", name:"Thenga Chammanthi", ml:"തേങ്ങാ ചമ്മന്തി", cat:"Lunch", serving:"2 tbsp · 60 g", grams:60, kcal:65, p:1, c:3, f:5, fibre:1, sugar:1, sodium:180, tone:4, desc:"Fresh coconut chutney with shallots and chilli — kappa’s soulmate."},
  {id:"eggrokast", name:"Egg Roast", ml:"മുട്ട റോസ്റ്റ്", cat:"Breakfast", serving:"1 egg, dry roast", kcal:155, p:8, c:7, f:11, fibre:1, sugar:4, sodium:420, tone:2, desc:"Boiled eggs roasted down in a thick onion-pepper masala. Idiyappam’s partner."},

  /* ── India, the whole thali ──────────────────── */
  {id:"alooparatha", grams:150, name:"Aloo Paratha with Butter", ml:"आलू पराठा", cat:"Indian", serving:"1 paratha · 150 g", kcal:330, p:7, c:44, f:14, fibre:4, sugar:2, sodium:560, tone:3, desc:"Whole-wheat flatbread stuffed with spiced potato, griddled in ghee."},
  {id:"poha", name:"Poha", ml:"पोहा", cat:"Indian", serving:"1 plate · 200 g", grams:200, kcal:225, p:4, c:37, f:6, fibre:3, sugar:3, sodium:480, tone:3, desc:"Beaten rice with peanuts, turmeric, onion and a squeeze of lemon."},
  {id:"upma", name:"Upma", ml:"उपमा", cat:"Indian", serving:"1 serving · 220 g", grams:220, kcal:245, p:6, c:36, f:8, fibre:4, sugar:2, sodium:520, tone:4, desc:"Roasted semolina with vegetables and curry leaves. Soft, savoury morning food."},
  {id:"pongal", name:"Ven Pongal", ml:"பொங்கல்", cat:"Indian", serving:"1 serving · 240 g", grams:240, kcal:285, p:9, c:41, f:9, fibre:4, sugar:1, sodium:540, tone:3, desc:"Rice and moong dal with pepper, cumin and a generous ghee tempering."},
  {id:"meduvada", name:"Medu Vada", ml:"மெது வடை", cat:"Indian", serving:"2 pieces", kcal:215, p:6, c:27, f:9, fibre:3, sugar:1, sodium:400, tone:4, desc:"Crisp-outside, fluffy-inside urad doughnuts. Dipped in sambar, always."},
  {id:"uttapam", name:"Onion Tomato Uttapam", ml:"उत्तपम", cat:"Indian", serving:"1 large uttapam", kcal:305, p:8, c:45, f:10, fibre:4, sugar:4, sodium:620, tone:3, desc:"Thick dosa pancake topped with onion, tomato and green chilli."},
  {id:"samosa", name:"Vegetable Samosa", ml:"समोसा", cat:"Indian", serving:"2 pieces", kcal:305, p:6, c:37, f:15, fibre:4, sugar:3, sodium:620, tone:3, desc:"Crisp pastry triangles with spiced potato-pea filling and tamarind chutney."},
  {id:"pakora", name:"Onion Pakora", ml:"पकौड़ा", cat:"Indian", serving:"1 plate · 120 g", grams:120, kcal:230, p:5, c:22, f:13, fibre:3, sugar:3, sodium:480, tone:3, desc:"Besan-battered onion fritters with ajwain. Monsoon’s official snack."},
  {id:"dhokla", name:"Dhokla", ml:"ढोकला", cat:"Indian", serving:"4 pieces", kcal:185, p:6, c:31, f:4, fibre:2, sugar:4, sodium:540, tone:3, desc:"Steamed fermented gram-flour cake, spongy and tangy, mustard tempering on top."},
  {id:"vegmomos", name:"Veg Momos (steamed)", ml:"मोमोज़", cat:"Indian", serving:"8 pieces", kcal:245, p:7, c:43, f:4, fibre:5, sugar:4, sodium:580, tone:4, desc:"Nepali-style steamed dumplings with cabbage-carrot filling and sesame chutney."},
  {id:"chickenmomos", name:"Chicken Momos (steamed)", ml:"मोमोज़", cat:"Indian", serving:"8 pieces", kcal:305, p:16, c:41, f:8, fibre:3, sugar:3, sodium:640, tone:2, desc:"Juicy minced-chicken dumplings with ginger and spring onion."},
  {id:"tandoorimomos", name:"Tandoori Chicken Momos", ml:"तंदूरी मोमोज़", cat:"Indian", serving:"8 pieces", kcal:365, p:18, c:43, f:14, fibre:3, sugar:5, sodium:860, tone:2, desc:"Steamed momos finished in tandoori masala and butter. Street-food theatre."},
  {id:"kathiroll", name:"Egg Kathi Roll", ml:"काठी रोल", cat:"Indian", serving:"1 roll", kcal:385, p:14, c:41, f:16, fibre:3, sugar:3, sodium:780, tone:3, desc:"Flaky paratha wrapped around egg, onion and mint chutney. Kolkata street legend."},
  {id:"vadapav", name:"Vada Pav", ml:"वड़ा पाव", cat:"Indian", serving:"1 vada pav", kcal:295, p:7, c:45, f:10, fibre:4, sugar:3, sodium:640, tone:3, desc:"Batata vada in a soft roll with garlic chutney and a fried green chilli."},
  {id:"misalpav", name:"Misal", ml:"मिसळ", cat:"Indian", serving:"1 serving · 220 g", grams:220, kcal:265, p:10, c:34, f:9, fibre:9, sugar:4, sodium:760, tone:2, desc:"Fiery sprouted-bean curry with farsan, onion and lemon. Add pav separately if you like."},
  {id:"dabeli", name:"Kutchi Dabeli", ml:"डबेली", cat:"Indian", serving:"1 dabeli", kcal:265, p:6, c:41, f:9, fibre:4, sugar:7, sodium:560, tone:2, desc:"Sweet-spicy potato in a bun with pomegranate, peanuts and masala."},
  {id:"poori", name:"Poori", ml:"पूरी", cat:"Indian", serving:"3 pooris · 90 g", grams:90, kcal:265, p:5, c:37, f:10, fibre:2, sugar:1, sodium:300, tone:3, desc:"Puffed deep-fried whole-wheat breads, golden and light."},
  {id:"aloobhaji", name:"Aloo Bhaji", ml:"आलू भाजी", cat:"Indian", serving:"1 serving · 170 g", grams:170, kcal:145, p:3, c:20, f:6, fibre:3, sugar:2, sodium:440, tone:3, desc:"Turmeric-tempered potato bhaji with mustard and curry leaves."},
  {id:"kulcha", name:"Amritsari Kulcha", ml:"कुलचा", cat:"Indian", serving:"1 kulcha · 140 g", grams:140, kcal:345, p:9, c:48, f:12, fibre:3, sugar:2, sodium:620, tone:3, desc:"Tandoor-baked stuffed bread, crisp outside and soft within. Serve with chole, logged separately."},
  {id:"sarson", name:"Sarson da Saag", ml:"सरसों साग", cat:"Indian", serving:"1 serving · 200 g", grams:200, kcal:185, p:7, c:14, f:11, fibre:8, sugar:2, sodium:520, tone:1, desc:"Mustard greens slow-cooked with white butter. Punjab winter in a bowl."},
  {id:"makkiroti", name:"Makki Roti", ml:"मक्की रोटी", cat:"Indian", serving:"2 rotis · 120 g", grams:120, kcal:235, p:5, c:39, f:7, fibre:4, sugar:1, sodium:240, tone:3, desc:"Golden cornmeal rotis, crisp-edged and earthy. Sarson’s classic partner."},
  {id:"aloogobi", name:"Aloo Gobi", ml:"आलू गोबी", cat:"Indian", serving:"1 serving · 200 g", grams:200, kcal:165, p:4, c:19, f:8, fibre:5, sugar:4, sodium:480, tone:3, desc:"Potato and cauliflower with turmeric, ginger and cumin. Humble perfection."},
  {id:"bhindi", name:"Bhindi Masala", ml:"भिंडी मसाला", cat:"Indian", serving:"1 serving · 180 g", grams:180, kcal:155, p:3, c:13, f:10, fibre:5, sugar:4, sodium:460, tone:1, desc:"Okra in a tangy onion-tomato masala, cooked until just crisp-tender."},
  {id:"baingan", name:"Baingan Bharta", ml:"बैंगन भरता", cat:"Indian", serving:"1 serving · 200 g", grams:200, kcal:145, p:3, c:12, f:10, fibre:5, sugar:5, sodium:440, tone:5, desc:"Smoked eggplant mashed with tomato, onion and garam masala."},
  {id:"palakpaneer", name:"Palak Paneer", ml:"पालक पनीर", cat:"Indian", serving:"1 serving · 220 g", grams:220, kcal:265, p:11, c:13, f:18, fibre:4, sugar:3, sodium:620, tone:1, desc:"Cottage cheese simmered in garlicky spinach purée. Green and glorious."},
  {id:"malaikofta", grams:220, name:"Malai Kofta", ml:"मलाई कोफ्ता", cat:"Indian", serving:"1 serving · 220 g", kcal:385, p:10, c:25, f:26, fibre:3, sugar:8, sodium:840, tone:2, desc:"Paneer-potato dumplings in a creamy cashew gravy. The restaurant showpiece."},
  {id:"dumaloo", name:"Dum Aloo", ml:"दम आलू", cat:"Indian", serving:"1 serving · 220 g", grams:220, kcal:245, p:5, c:29, f:12, fibre:4, sugar:5, sodium:580, tone:3, desc:"Baby potatoes slow-braised in a spiced curd gravy, Kashmiri style."},
  {id:"chickentikka", name:"Chicken Tikka (starter)", ml:"चिकन टिक्का", cat:"Indian", serving:"1 serving · 150 g", grams:150, kcal:225, p:26, c:6, f:10, fibre:1, sugar:2, sodium:780, tone:2, desc:"Char-grilled marinated chicken pieces with mint chutney and onion rings."},
  {id:"tandoorichicken", name:"Tandoori Chicken", ml:"तंदूरी चिकन", cat:"Indian", serving:"½ chicken · 220 g meat", grams:220, kcal:425, p:38, c:6, f:24, fibre:1, sugar:2, sodium:980, tone:2, desc:"Yogurt-and-spice marinated chicken roasted in the clay oven, lemon on top."},
  {id:"chicken65", name:"Chicken 65", ml:"चिकन 65", cat:"Indian", serving:"1 serving · 180 g", grams:180, kcal:325, p:22, c:15, f:18, fibre:2, sugar:4, sodium:920, tone:2, desc:"Fiery deep-fried chicken tossed with curry leaves. Chennai’s gift to late nights."},
  {id:"roghanjosh", name:"Mutton Rogan Josh", ml:"रोगन जोश", cat:"Indian", serving:"1 serving · 220 g", grams:220, kcal:385, p:26, c:12, f:25, fibre:3, sugar:4, sodium:820, tone:5, desc:"Kashmiri-style mutton curry in a deep red chilli gravy. Slow food, bold flavour."},
  {id:"keema", name:"Chicken Keema", ml:"कीमा", cat:"Indian", serving:"1 serving · 200 g", grams:200, kcal:305, p:22, c:10, f:19, fibre:3, sugar:4, sodium:780, tone:2, desc:"Spiced minced chicken with peas. Mumbai Irani-café comfort — pav logged separately."},
  {id:"eggbhurji", name:"Egg Bhurji", ml:"अंडा भुर्जी", cat:"Indian", serving:"1 serving · 2 eggs", kcal:235, p:13, c:8, f:16, fibre:2, sugar:4, sodium:520, tone:3, desc:"Soft-scrambled eggs with onion, tomato and green chilli — pav’s best friend."},
  {id:"goanfish", name:"Goan Fish Curry", ml:"गोवन फिश करी", cat:"Indian", serving:"1 serving · 240 g", grams:240, kcal:275, p:20, c:12, f:15, fibre:2, sugar:3, sodium:820, tone:5, desc:"Coconut-tamarind fish curry, tangy and fiery. Add rice separately if you like."},
  {id:"prawnmasala", name:"Prawn Masala", ml:"झींगा मसाला", cat:"Indian", serving:"1 serving · 200 g", grams:200, kcal:265, p:21, c:12, f:15, fibre:3, sugar:5, sodium:780, tone:5, desc:"Prawns in a tomato-onion masala with coriander. Best with neer dosa or rice."},
  {id:"bisibele", name:"Bisi Bele Bath", ml:"ಬಿಸಿಬೇಳೆಬಾತ್", cat:"Indian", serving:"1 serving · 280 g", grams:280, kcal:425, p:12, c:59, f:14, fibre:7, sugar:5, sodium:820, tone:3, desc:"Karnataka’s hot lentil-rice with vegetables and bisi bele bath masala, ghee on top."},
  {id:"lemonrice", name:"Lemon Rice", ml:"निम्बू चावल", cat:"Indian", serving:"1 cup cooked · 200 g", grams:200, kcal:265, p:5, c:43, f:8, fibre:3, sugar:1, sodium:520, tone:3, desc:"Turmeric rice with lemon, peanuts and curry leaves. Tangy travel food."},
  {id:"curdrice", name:"Curd Rice", ml:"दही चावल", cat:"Indian", serving:"1 cup · 220 g", grams:220, kcal:245, p:7, c:39, f:7, fibre:1, sugar:3, sodium:460, tone:4, desc:"Rice folded into curd with pomegranate and a mustard tempering. The gentlest comfort."},
  {id:"rasam", name:"Tomato Rasam", ml:"ரசம்", cat:"Indian", serving:"1 cup · 200 ml", kcal:75, p:2, c:10, f:2, fibre:2, sugar:4, sodium:540, tone:2, desc:"Peppery tamarind-tomato broth with curry leaves. A cold-and-cough classic."},
  {id:"vegbiryani", name:"Vegetable Biryani", ml:"वेज बिरयानी", cat:"Biriyani", serving:"1 plate · 300 g", grams:300, kcal:585, p:13, c:85, f:18, fibre:7, sugar:6, sodium:1180, tone:1, desc:"Basmati layered with spiced vegetables and saffron, raita alongside."},
  {id:"muttonbiryani", name:"Mutton Biryani", ml:"मटन बिरयानी", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:705, p:28, c:81, f:28, fibre:5, sugar:5, sodium:1320, tone:2, desc:"Slow-cooked mutton sealed under fragrant rice. The dum does the talking."},
  {id:"eggbiryani", name:"Egg Biryani", ml:"अंडा बिरयानी", cat:"Biriyani", serving:"1 plate · 300 g", grams:300, kcal:565, p:18, c:75, f:19, fibre:4, sugar:5, sodium:1140, tone:3, desc:"Masala-roasted eggs layered through spiced rice with mint and lime."},

  /* ── India — sweet & sips ─────────────────────── */
  {id:"gulabjamun", name:"Gulab Jamun", ml:"गुलाब जामुन", cat:"Desserts", serving:"2 pieces with syrup", kcal:320, p:6, c:52, f:12, fibre:1, sugar:38, sodium:120, tone:5, desc:"Warm khoya dumplings soaked in cardamom-rose syrup. Festival essential."},
  {id:"jalebi", name:"Jalebi", ml:"जलेबी", cat:"Desserts", serving:"3 pieces · 60 g", grams:60, kcal:240, p:2, c:38, f:9, fibre:0, sugar:24, sodium:60, tone:3, desc:"Crisp fermented spirals drowned in saffron syrup. Best eaten hot and still crackling."},
  {id:"rasmalai", name:"Rasmalai", ml:"रस मलाई", cat:"Desserts", serving:"2 discs in saffron milk · 180 g", grams:180, kcal:340, p:10, c:44, f:14, fibre:0, sugar:32, sodium:140, tone:4, desc:"Cloud-soft cheese discs floating in saffron milk with pistachio."},
  {id:"mysorepak", name:"Mysore Pak", ml:"ಮೈಸೂರು ಪಾಕ್", cat:"Desserts", serving:"1 piece · 50 g", grams:50, kcal:220, p:2, c:28, f:12, fibre:0, sugar:20, sodium:45, tone:3, desc:"Ghee-drenched gram-flour fudge that melts on the tongue. Karnataka pride."},
  {id:"kheer", name:"Rice Kheer", ml:"खीर", cat:"Desserts", serving:"1 bowl · 200 ml", kcal:260, p:7, c:40, f:8, fibre:1, sugar:22, sodium:90, tone:4, desc:"Slow-cooked rice pudding with cardamom, saffron and nuts."},
  {id:"kulfi", name:"Kulfi", ml:"कुल्फ़ी", cat:"Desserts", serving:"1 stick · 80 g", grams:80, kcal:190, p:5, c:24, f:9, fibre:0, sugar:18, sodium:70, tone:4, desc:"Dense, creamy frozen milk with pistachio — India’s original ice cream."},
  {id:"lassi", name:"Sweet Punjabi Lassi", ml:"लस्सी", cat:"Drinks", serving:"1 glass · 300 ml", kcal:230, p:8, c:32, f:8, fibre:0, sugar:24, sodium:160, tone:4, desc:"Thick churned yogurt with a malai top. Made to follow a heavy lunch."},
  {id:"filtercoffee", name:"Filter Coffee", ml:"ಫಿಲ್ಟರ್ ಕಾಫಿ", cat:"Drinks", serving:"1 tumbler, with sugar", kcal:85, p:3, c:13, f:3, fibre:0, sugar:11, sodium:45, tone:5, desc:"Frothy davara-tumbler coffee with boiled milk. South India’s morning ritual."},
  {id:"masalachai", name:"Masala Chai", ml:"मसाला चाय", cat:"Drinks", serving:"1 cup, with sugar", kcal:70, p:2, c:12, f:2, fibre:0, sugar:10, sodium:35, tone:5, desc:"Spiced, milky, fiercely comforting tea with ginger and cardamom."},

  /* ── Around the world, second lap ─────────────── */
  {id:"bolognese", name:"Spaghetti Bolognese", ml:"Bolognese", cat:"Italian", serving:"1 serving · 340 g", grams:340, kcal:640, p:28, c:76, f:24, fibre:5, sugar:9, sodium:1020, tone:2, desc:"Slow beef-and-tomato ragù over pasta with parmesan snow."},
  {id:"pesto", name:"Pesto Pasta", ml:"Pesto", cat:"Italian", serving:"1 serving · 300 g", grams:300, kcal:610, p:18, c:70, f:28, fibre:5, sugar:3, sodium:880, tone:1, desc:"Basil, pine nuts and parmesan blitzed with olive oil through hot pasta."},
  {id:"risotto", name:"Mushroom Risotto", ml:"Risotto", cat:"Italian", serving:"1 serving · 300 g", grams:300, kcal:520, p:12, c:72, f:18, fibre:4, sugar:4, sodium:940, tone:4, desc:"Arborio rice stirred silky with mushrooms, stock and parmesan."},
  {id:"focaccia", name:"Focaccia", ml:"Focaccia", cat:"Italian", serving:"1 square · 90 g", grams:90, kcal:230, p:6, c:34, f:8, fibre:2, sugar:1, sodium:520, tone:3, desc:"Thick olive-oil bread dimpled with rosemary and flaky salt."},
  {id:"caprese", name:"Caprese Salad", ml:"Caprese", cat:"Italian", serving:"1 plate · 220 g", grams:220, kcal:290, p:12, c:10, f:22, fibre:2, sugar:6, sodium:480, tone:1, desc:"Tomato, mozzarella and basil with balsamic and olive oil. Italy’s flag, edible."},
  {id:"arancini", name:"Arancini", ml:"Arancini", cat:"Italian", serving:"2 balls", kcal:340, p:9, c:38, f:16, fibre:2, sugar:2, sodium:680, tone:3, desc:"Crisp risotto balls with a molten cheese heart. Sicily’s golden snack."},
  {id:"tiramisu", name:"Tiramisu", ml:"Tiramisù", cat:"Desserts", serving:"1 slice · 120 g", grams:120, kcal:360, p:7, c:38, f:20, fibre:1, sugar:26, sodium:120, tone:5, desc:"Espresso-soaked ladyfingers layered with mascarpone and cocoa dust."},
  {id:"gelato", name:"Gelato (single scoop)", ml:"Gelato", cat:"Desserts", serving:"1 scoop · 90 g", grams:90, kcal:180, p:4, c:24, f:8, fibre:0, sugar:20, sodium:55, tone:4, desc:"Dense Italian ice cream, churned slow for silkiness."},

  {id:"tonkatsu", grams:180, name:"Tonkatsu", ml:"とんかつ", cat:"Japanese", serving:"1 cutlet · 180 g", kcal:435, p:26, c:24, f:22, fibre:2, sugar:6, sodium:920, tone:5, desc:"Panko-crumbed pork cutlet with tonkatsu sauce, shredded cabbage and rice."},
  {id:"karaage", name:"Chicken Karaage", ml:"唐揚げ", cat:"Japanese", serving:"1 serving · 6 pieces", kcal:420, p:24, c:22, f:25, fibre:2, sugar:3, sodium:940, tone:3, desc:"Ginger-soy marinated chicken fried to a shattering crunch."},
  {id:"gyoza", name:"Pork Gyoza", ml:"餃子", cat:"Japanese", serving:"6 pieces, pan-fried", kcal:320, p:12, c:36, f:14, fibre:2, sugar:3, sodium:860, tone:3, desc:"Crispy-bottomed dumplings with juicy pork filling and ponzu dip."},
  {id:"onigiri", name:"Salmon Onigiri", ml:"おにぎり", cat:"Japanese", serving:"1 rice ball · 110 g", grams:110, kcal:180, p:7, c:32, f:3, fibre:1, sugar:0, sodium:480, tone:1, desc:"Hand-shaped rice ball with salted salmon and a nori wrap. Japan’s original grab-and-go."},
  {id:"tempura", grams:120, name:"Shrimp Tempura", ml:"天ぷら", cat:"Japanese", serving:"4 pieces · 120 g", kcal:340, p:13, c:34, f:16, fibre:2, sugar:5, sodium:780, tone:3, desc:"Feather-light battered prawns with hot tentsuyu dip and grated daikon."},
  {id:"udon", name:"Chicken Udon", ml:"うどん", cat:"Japanese", serving:"1 bowl · 480 g", grams:480, kcal:470, p:22, c:72, f:9, fibre:4, sugar:7, sodium:1850, tone:4, desc:"Thick chewy noodles in a dashi-soy broth with chicken and scallion."},
  {id:"mochiice", name:"Mochi Ice Cream", ml:"餅", cat:"Desserts", serving:"2 pieces", kcal:180, p:2, c:30, f:5, fibre:0, sugar:20, sodium:35, tone:4, desc:"Soft rice-cake mochi wrapped around a bite of ice cream. Bouncy and sweet."},
  {id:"matchalatte", name:"Matcha Latte", ml:"抹茶", cat:"Drinks", serving:"1 cup · 200 ml", kcal:150, p:5, c:20, f:5, fibre:1, sugar:16, sodium:80, tone:1, desc:"Stone-ground green tea whisked into steamed milk. Calm in a cup."},

  {id:"hargow", name:"Shrimp Dim Sum (Har Gow)", ml:"蝦餃", cat:"Chinese", serving:"4 pieces steamed", kcal:210, p:10, c:24, f:7, fibre:1, sugar:2, sodium:620, tone:4, desc:"Translucent wheat-starch skins around snappy prawn filling."},
  {id:"mapotofu", name:"Mapo Tofu", ml:"麻婆豆腐", cat:"Chinese", serving:"1 serving · 260 g", grams:260, kcal:340, p:20, c:18, f:20, fibre:4, sugar:5, sodium:1280, tone:5, desc:"Silken tofu in a mala-spiced, chilli-laden sauce with minced pork."},
  {id:"sweetsour", name:"Sweet & Sour Chicken", ml:"糖醋鸡", cat:"Chinese", serving:"1 serving with sauce", kcal:480, p:22, c:54, f:18, fibre:4, sugar:22, sodium:980, tone:2, desc:"Crisp chicken glazed in a glossy pineapple-pepper sweet-sour sauce."},
  {id:"bao", name:"Char Siu Bao", ml:"叉燒包", cat:"Chinese", serving:"1 steamed bun", kcal:230, p:8, c:34, f:7, fibre:1, sugar:9, sodium:520, tone:4, desc:"Pillow-soft bun with sweet barbecued pork heart. Cantonese bakery icon."},
  {id:"wontonsoup", name:"Pork Wonton Soup", ml:"馄饨汤", cat:"Chinese", serving:"1 bowl · 320 ml", kcal:210, p:12, c:24, f:7, fibre:2, sugar:3, sodium:1420, tone:4, desc:"Delicate wontons floating in clear ginger-scallion broth."},
  {id:"szechuanchicken", name:"Szechuan Dry Chicken", ml:"干锅鸡", cat:"Chinese", serving:"1 serving · 240 g", grams:240, kcal:450, p:28, c:20, f:28, fibre:5, sugar:6, sodium:1360, tone:5, desc:"Chicken wok-fried with dried chillies and numbing Sichuan pepper."},

  {id:"fishtacos", name:"Fish Tacos", ml:"Tacos de Pescado", cat:"Mexican", serving:"2 tacos", kcal:440, p:20, c:38, f:22, fibre:5, sugar:4, sodium:840, tone:3, desc:"Baja-style battered fish with cabbage slaw and chipotle crema."},
  {id:"enchiladas", grams:260, name:"Chicken Enchiladas", ml:"Enchiladas", cat:"Mexican", serving:"2 enchiladas · 260 g", kcal:560, p:28, c:44, f:29, fibre:6, sugar:5, sodium:1240, tone:2, desc:"Corn tortillas rolled with chicken, smothered in red chile sauce and cheese."},
  {id:"elote", name:"Elote (street corn)", ml:"Elote", cat:"Mexican", serving:"1 cob", kcal:240, p:6, c:30, f:12, fibre:4, sugar:7, sodium:520, tone:3, desc:"Grilled corn with mayo, cotija, chilli and lime. Butter on a stick, basically."},
  {id:"churros", grams:90, name:"Churros with Chocolate", ml:"Churros", cat:"Desserts", serving:"3 churros · 90 g", kcal:330, p:4, c:48, f:14, fibre:1, sugar:20, sodium:180, tone:3, desc:"Cinnamon-sugar fried dough ridges for plunging into thick hot chocolate."},

  {id:"buffalowings", name:"Buffalo Wings", ml:"Wings", cat:"American", serving:"6 wings with dip", kcal:480, p:32, c:10, f:34, fibre:1, sugar:4, sodium:1560, tone:5, desc:"Fried wings lacquered in cayenne butter sauce, blue-cheese dip alongside."},
  {id:"bbqribs", name:"BBQ Pork Ribs", ml:"Ribs", cat:"American", serving:"½ rack · 220 g", grams:220, kcal:620, p:34, c:18, f:44, fibre:1, sugar:14, sodium:1380, tone:5, desc:"Slow-smoked ribs glazed sticky-sweet. Fall-off-the-bone weekend food."},
  {id:"hotdog", name:"Classic Hot Dog", ml:"Hot Dog", cat:"American", serving:"1 hot dog", kcal:420, p:13, c:28, f:27, fibre:1, sugar:5, sodium:1280, tone:5, desc:"Grilled frank in a toasted bun with mustard, onions and relish."},
  {id:"grilledcheese", name:"Grilled Cheese Sandwich", ml:"Grilled Cheese", cat:"American", serving:"1 sandwich", kcal:440, p:15, c:36, f:26, fibre:2, sugar:3, sodium:980, tone:3, desc:"Golden buttered bread around molten cheddar. Diner poetry."},
  {id:"applepie", name:"Apple Pie", ml:"Apple Pie", cat:"Desserts", serving:"1 slice · 140 g", grams:140, kcal:380, p:3, c:52, f:17, fibre:3, sugar:24, sodium:320, tone:3, desc:"Flaky double crust with cinnamon-spiced apples. À la mode, always."},
  {id:"choccookies", name:"Chocolate Chip Cookies", ml:"Cookies", cat:"Desserts", serving:"2 cookies · 60 g", grams:60, kcal:290, p:3, c:38, f:14, fibre:1, sugar:22, sodium:220, tone:5, desc:"Brown-butter cookies with puddles of dark chocolate and flaky salt."},
  {id:"brownie", name:"Chocolate Brownie", ml:"Brownie", cat:"Desserts", serving:"1 square · 70 g", grams:70, kcal:300, p:4, c:38, f:16, fibre:2, sugar:26, sodium:120, tone:5, desc:"Dense, fudgy, crackly-topped chocolate square. Sharp edges required."},
  {id:"donut", name:"Glazed Donut", ml:"Donut", cat:"Desserts", serving:"1 donut", kcal:260, p:4, c:32, f:13, fibre:1, sugar:13, sodium:260, tone:3, desc:"Pillow-soft ring under a shiny sugar glaze that cracks when you bite."},
  {id:"cinnamonroll", name:"Cinnamon Roll", ml:"Cinnamon Roll", cat:"Desserts", serving:"1 roll with icing", kcal:410, p:6, c:58, f:17, fibre:2, sugar:26, sodium:380, tone:3, desc:"Swirled cinnamon dough under cream-cheese frosting. Breakfast dessert."},

  {id:"babaganoush", grams:150, name:"Baba Ghanoush", ml:"بابا غنوج", cat:"Middle Eastern", serving:"1 serving · 150 g", kcal:155, p:4, c:11, f:10, fibre:6, sugar:3, sodium:380, tone:5, desc:"Smoky roasted eggplant mashed with tahini and lemon. Fire-friendly dip."},
  {id:"fattoush", name:"Fattoush", ml:"فتوش", cat:"Middle Eastern", serving:"1 bowl · 240 g", grams:240, kcal:230, p:5, c:26, f:12, fibre:6, sugar:5, sodium:520, tone:1, desc:"Lebanese chopped salad with sumac dressing and crisp pita chips."},
  {id:"kunafa", name:"Kunafa", ml:"كنافة", cat:"Desserts", serving:"1 piece · 150 g", grams:150, kcal:420, p:10, c:48, f:21, fibre:1, sugar:28, sodium:340, tone:3, desc:"Crisp shredded pastry over molten cheese, syrup and pistachio. Levantine theatre."},
  {id:"baklava", name:"Pistachio Baklava", ml:"بقلاوة", cat:"Desserts", serving:"2 pieces · 80 g", grams:80, kcal:350, p:5, c:42, f:19, fibre:2, sugar:24, sodium:140, tone:3, desc:"Forty layers of filo, honey syrup and green pistachio crunch."},

  {id:"somtam", name:"Som Tam (Papaya Salad)", ml:"ส้มตำ", cat:"Thai", serving:"1 serving · 200 g", grams:200, kcal:150, p:5, c:18, f:7, fibre:5, sugar:9, sodium:980, tone:1, desc:"Green papaya pounded with chilli, lime, peanuts and dried shrimp. Fiercely fresh."},
  {id:"padkrapao", grams:300, name:"Pad Kra Pao (Thai Basil Chicken)", ml:"ผัดกะเพรา", cat:"Thai", serving:"1 serving · 300 g", kcal:425, p:28, c:18, f:24, fibre:4, sugar:8, sodium:1250, tone:1, desc:"Holy-basil stir-fry over rice with a crispy-edged fried egg. Bangkok’s everyday hero."},
  {id:"tomkha", name:"Tom Kha Gai (Coconut Soup)", ml:"ต้มข่าไก่", cat:"Thai", serving:"1 bowl · 300 ml", kcal:240, p:15, c:10, f:16, fibre:2, sugar:4, sodium:1150, tone:4, desc:"Galangal coconut soup with chicken and lime — rich yet bright."},
  {id:"mangosticky", name:"Mango Sticky Rice", ml:"ข้าวเหนียวมะม่วง", cat:"Desserts", serving:"1 serving", kcal:380, p:5, c:62, f:12, fibre:3, sugar:26, sodium:220, tone:3, desc:"Coconut-soaked glutinous rice with ripe mango and sesame crunch."},

  {id:"koreanfried", name:"Korean Fried Chicken", ml:"치킨", cat:"Korean", serving:"1 serving · 6 pieces", kcal:560, p:30, c:28, f:36, fibre:2, sugar:10, sodium:1240, tone:2, desc:"Double-fried chicken glazed in sweet-spicy yangnyeom sauce. Twice-fried, twice nice."},
  {id:"japchae", name:"Japchae", ml:"잡채", cat:"Korean", serving:"1 serving · 260 g", grams:260, kcal:430, p:12, c:58, f:16, fibre:5, sugar:10, sodium:980, tone:4, desc:"Glass noodles with beef, vegetables and sesame-soy gloss."},
  {id:"tteokbokki", name:"Tteokbokki", ml:"떡볶이", cat:"Korean", serving:"1 serving · 280 g", grams:280, kcal:460, p:11, c:78, f:10, fibre:3, sugar:14, sodium:1320, tone:2, desc:"Chewy rice cakes in fiery gochujang sauce with fish cake and egg."},
  {id:"bulgogi", name:"Beef Bulgogi Bowl", ml:"불고기", cat:"Korean", serving:"1 bowl with rice", kcal:590, p:28, c:66, f:21, fibre:4, sugar:13, sodium:1280, tone:5, desc:"Marinated pear-sweetened beef with vegetables over steamed rice."},

  {id:"shakshuka", name:"Shakshuka", ml:"شكشوكة", cat:"Mediterranean", serving:"1 serving · eggs in tomato", kcal:280, p:13, c:18, f:17, fibre:4, sugar:9, sodium:680, tone:2, desc:"Eggs poached in spiced tomato-pepper sauce. Brunch, North-African style."},
  {id:"spanakopita", name:"Spanakopita", ml:"Σπανακόπιτα", cat:"Mediterranean", serving:"2 triangles", kcal:300, p:8, c:24, f:19, fibre:3, sugar:2, sodium:560, tone:1, desc:"Crisp filo triangles with spinach and feta. Greece, hand-held."},
  {id:"tzatziki", name:"Tzatziki", ml:"Τζατζίκι", cat:"Mediterranean", serving:"1 serving · 120 g", grams:120, kcal:95, p:6, c:6, f:4, fibre:1, sugar:3, sodium:280, tone:4, desc:"Cucumber-yogurt dip with garlic and dill. Pita logged separately."},
  {id:"moussaka", name:"Moussaka", ml:"Μουσακάς", cat:"Mediterranean", serving:"1 serving · 280 g", grams:280, kcal:490, p:22, c:34, f:28, fibre:5, sugar:9, sodium:920, tone:5, desc:"Layered eggplant, spiced lamb and béchamel, baked deep-golden."},
  {id:"croissant", name:"Butter Croissant", ml:"Croissant", cat:"Mediterranean", serving:"1 croissant · 70 g", grams:70, kcal:280, p:6, c:32, f:14, fibre:2, sugar:5, sodium:320, tone:3, desc:"Laminated layers shattering into butter flakes. Paris by way of your bakery."},
  {id:"quiche", name:"Quiche Lorraine", ml:"Quiche", cat:"Mediterranean", serving:"1 slice · 130 g", grams:130, kcal:370, p:12, c:24, f:25, fibre:1, sugar:2, sodium:640, tone:3, desc:"Buttery crust with egg, cream, lardons and gruyère."},
  {id:"ceviche", grams:200, name:"Peruvian Ceviche", ml:"Ceviche", cat:"Seafood", serving:"1 serving · 200 g", kcal:210, p:22, c:14, f:6, fibre:3, sugar:4, sodium:980, tone:1, desc:"Sea bass cured in lime juice with red onion, chilli and sweet potato."},
  {id:"empanadas", name:"Beef Empanadas", ml:"Empanadas", cat:"Mexican", serving:"2 empanadas", kcal:420, p:14, c:40, f:22, fibre:3, sugar:2, sodium:780, tone:3, desc:"Crisp pastries with seasoned beef filling and chimichurri."},
  {id:"jollof", name:"Jollof Rice", ml:"Jollof", cat:"Mediterranean", serving:"1 plate · 320 g", grams:320, kcal:560, p:15, c:78, f:18, fibre:6, sugar:8, sodium:1180, tone:2, desc:"West African party rice in a smoky tomato-pepper base. One-pot, all flavour."},

  /* ── Soups ─────────────────────────────────────── */
  {id:"tomatosoup", name:"Tomato Soup", ml:"Tomato Soup", cat:"Soups", serving:"1 bowl · 280 ml", kcal:160, p:4, c:24, f:6, fibre:4, sugar:12, sodium:720, tone:2, desc:"Silky tomato bisque with basil oil. Grilled cheese’s soulmate."},
  {id:"lentilsoup", name:"Lentil Soup", ml:"Lentil Soup", cat:"Soups", serving:"1 bowl · 300 ml", kcal:200, p:11, c:32, f:4, fibre:11, sugar:4, sodium:640, tone:3, desc:"Red lentils with carrot, cumin and lemon. Fibre-rich and warming."},
  {id:"chowder", name:"Corn Chowder", ml:"Chowder", cat:"Soups", serving:"1 bowl · 300 ml", kcal:320, p:9, c:36, f:16, fibre:4, sugar:7, sodium:880, tone:3, desc:"Creamy sweetcorn soup with potato and smoked paprika."},
  {id:"minestrone", name:"Minestrone", ml:"Minestrone", cat:"Soups", serving:"1 bowl · 320 ml", kcal:210, p:8, c:34, f:5, fibre:8, sugar:7, sodium:780, tone:1, desc:"Italian vegetable and bean soup with small pasta and parmesan."},
  {id:"mushroomsoup", name:"Cream of Mushroom Soup", ml:"Mushroom Soup", cat:"Soups", serving:"1 bowl · 280 ml", kcal:230, p:6, c:18, f:15, fibre:2, sugar:4, sodium:820, tone:4, desc:"Earthy mushrooms blended into a velvety cream soup with thyme."},

  /* ── Seafood ───────────────────────────────────── */
  {id:"grilledsalmon", name:"Grilled Salmon Fillet", ml:"Salmon", cat:"Seafood", serving:"1 fillet · 180 g", grams:180, kcal:360, p:34, c:2, f:22, fibre:0, sugar:0, sodium:180, tone:5, desc:"Omega-rich salmon with crisp skin, lemon and herbs. Quietly excellent."},
  {id:"shrimpscampi", name:"Shrimp Scampi Pasta", ml:"Scampi", cat:"Seafood", serving:"1 serving · 300 g", grams:300, kcal:560, p:26, c:64, f:20, fibre:3, sugar:3, sodium:1080, tone:5, desc:"Garlicky shrimp tossed through linguine in white-wine butter."},
  {id:"calamari", name:"Fried Calamari", ml:"Calamari", cat:"Seafood", serving:"1 serving · 150 g", grams:150, kcal:380, p:17, c:28, f:21, fibre:1, sugar:2, sodium:960, tone:3, desc:"Golden squid rings with lemon aioli. Salty, crisp, gone in minutes."},
  {id:"crabcakes", name:"Crab Cakes", ml:"Crab Cakes", cat:"Seafood", serving:"2 crab cakes", kcal:340, p:18, c:20, f:20, fibre:2, sugar:2, sodium:780, tone:5, desc:"Maryland-style cakes with lump crab, remoulade and lemon."},
  {id:"tunasteak", name:"Seared Tuna Steak", ml:"Tuna", cat:"Seafood", serving:"1 steak · 180 g", grams:180, kcal:290, p:36, c:1, f:14, fibre:0, sugar:0, sodium:220, tone:5, desc:"Rare-centred tuna with sesame crust and ponzu. Clean protein, big flavour."},

  /* ── Healthy bowl ──────────────────────────────── */
  {id:"avocadotoast", name:"Avocado Toast", ml:"Avocado Toast", cat:"Healthy", serving:"1 slice, sourdough", kcal:240, p:6, c:26, f:13, fibre:7, sugar:1, sodium:340, tone:1, desc:"Smashed avocado, chilli flakes and lemon on thick toasted sourdough."},
  {id:"quinoasalad", name:"Quinoa Salad", ml:"Quinoa Salad", cat:"Healthy", serving:"1 bowl · 260 g", grams:260, kcal:340, p:11, c:44, f:13, fibre:8, sugar:4, sodium:420, tone:1, desc:"Fluffy quinoa with cucumber, herbs, chickpeas and lemon-olive dressing."},
  {id:"buddhabowl", name:"Buddha Bowl", ml:"Buddha Bowl", cat:"Healthy", serving:"1 bowl · 380 g", grams:380, kcal:480, p:16, c:58, f:20, fibre:11, sugar:8, sodium:640, tone:1, desc:"Grains, roasted chickpeas, vegetables and tahini — colour you can eat."},
  {id:"yogurtparfait", name:"Greek Yogurt Parfait", ml:"Parfait", cat:"Healthy", serving:"1 cup · 220 g", grams:220, kcal:260, p:17, c:30, f:8, fibre:3, sugar:16, sodium:90, tone:4, desc:"Thick Greek yogurt layered with berries and crunchy granola."},
  {id:"oats", name:"Oatmeal Porridge", ml:"Oats", cat:"Healthy", serving:"1 bowl · 240 g cooked", grams:240, kcal:220, p:7, c:38, f:5, fibre:5, sugar:8, sodium:120, tone:4, desc:"Slow oats with cinnamon and fruit. Steady morning fuel."},
  {id:"smoothie", name:"Protein Smoothie", ml:"Smoothie", cat:"Healthy", serving:"1 glass · 350 ml", kcal:280, p:22, c:34, f:7, fibre:5, sugar:20, sodium:140, tone:1, desc:"Banana, yogurt, protein and greens blended thick. Post-workout ready."},
  {id:"boiledegg", name:"Boiled Eggs", ml:"Boiled Egg", cat:"Healthy", serving:"2 eggs", kcal:155, p:13, c:1, f:11, fibre:0, sugar:1, sodium:140, tone:4, desc:"Perfectly boiled, salted simply. The original portable protein."},
  {id:"tunasandwich", name:"Tuna Salad Sandwich", ml:"Tuna Sandwich", cat:"Healthy", serving:"1 sandwich", kcal:380, p:24, c:34, f:15, fibre:3, sugar:4, sodium:720, tone:4, desc:"Tuna, celery and light mayo on whole-grain bread. Desk-lunch champion."},
  {id:"pbsandwich", name:"Peanut Butter Sandwich", ml:"PB Sandwich", cat:"Healthy", serving:"1 sandwich", kcal:390, p:13, c:40, f:20, fibre:5, sugar:10, sodium:380, tone:5, desc:"Natural peanut butter on whole-grain toast. Energy that sticks around."},
  {id:"almonds", name:"Almonds", ml:"Almonds", cat:"Healthy", serving:"Small handful · 28 g", grams:28, kcal:165, p:6, c:6, f:14, fibre:3, sugar:1, sodium:0, tone:5, desc:"A fistful of almonds — healthy fats, fibre and staying power."},
  {id:"walnuts", name:"Walnuts", ml:"Walnuts", cat:"Healthy", serving:"Small handful · 28 g", grams:28, kcal:185, p:4, c:4, f:18, fibre:2, sugar:1, sodium:0, tone:5, desc:"Omega-3 rich walnut halves. Brain food, literally brain-shaped."},
  {id:"granola", name:"Granola Bowl with Milk", ml:"Granola", cat:"Healthy", serving:"1 bowl · 180 g with milk", grams:180, kcal:360, p:11, c:52, f:12, fibre:6, sugar:18, sodium:160, tone:3, desc:"Clustered oats, nuts and honey under cold milk. Crunch guaranteed."},

  /* ── Fruits ────────────────────────────────────── */
  {id:"apple", name:"Apple", ml:"Apple", cat:"Fruits", serving:"1 medium · 180 g", grams:180, kcal:95, p:0, c:25, f:0, fibre:4, sugar:19, sodium:2, tone:2, desc:"Crisp, sweet-tart and endlessly portable. Nature’s snack bar."},
  {id:"banana", name:"Banana", ml:"Banana", cat:"Fruits", serving:"1 medium · 120 g", grams:120, kcal:105, p:1, c:27, f:0, fibre:3, sugar:14, sodium:1, tone:3, desc:"Pre-workout energy in a peel. Potassium included."},
  {id:"mango", name:"Mango", ml:"മാമ്പഴം", cat:"Fruits", serving:"1 cup slices · 165 g", grams:165, kcal:100, p:1, c:25, f:1, fibre:3, sugar:23, sodium:2, tone:3, desc:"Alphonso season is a state of mind. Sweet, fragrant, unhurried."},
  {id:"watermelon", name:"Watermelon", ml:"തണ്ണിമത്തൻ", cat:"Fruits", serving:"1 cup cubes · 150 g", grams:150, kcal:45, p:1, c:11, f:0, fibre:1, sugar:9, sodium:2, tone:1, desc:"Ice-cold watermelon with a pinch of salt. Summer, solved."},
  {id:"papaya", name:"Papaya", ml:"പപ്പായ", cat:"Fruits", serving:"1 cup cubes · 145 g", grams:145, kcal:60, p:1, c:15, f:0, fibre:2, sugar:11, sodium:12, tone:3, desc:"Buttery ripe papaya — gentle on the stomach, generous in flavour."},
  {id:"guava", name:"Guava", ml:"പേരയ്ക്ക", cat:"Fruits", serving:"1 medium · 150 g", grams:150, kcal:68, p:3, c:14, f:1, fibre:6, sugar:9, sodium:3, tone:1, desc:"Kerala’s roadside guava with a dusting of salt-chilli. Fibre champion."},
  {id:"grapes", name:"Grapes", ml:"മുന്തിരി", cat:"Fruits", serving:"1 cup · 150 g", grams:150, kcal:105, p:1, c:27, f:0, fibre:1, sugar:23, sodium:3, tone:5, desc:"A cool handful of grapes straight from the fridge. Hydration that pops."},
  {id:"dates", name:"Medjool Dates", ml:"Dates", cat:"Fruits", serving:"2 dates · 50 g", grams:50, kcal:135, p:1, c:36, f:0, fibre:3, sugar:32, sodium:0, tone:5, desc:"Caramel-sweet dates — nature’s energy gels, iftar approved."},
  {id:"orange", name:"Orange", ml:"Orange", cat:"Fruits", serving:"1 medium · 150 g", grams:150, kcal:70, p:1, c:18, f:0, fibre:3, sugar:12, sodium:0, tone:3, desc:"Bright, juicy vitamin C. Peel, segment, exhale."},
  {id:"pineapple", name:"Pineapple", ml:"കൈതച്ചക്ക", cat:"Fruits", serving:"1 cup chunks · 165 g", grams:165, kcal:80, p:1, c:21, f:0, fibre:2, sugar:16, sodium:2, tone:3, desc:"Golden pineapple with a salt-chilli dusting, Kerala roadside style."},
  {id:"cheesecake", name:"NY Cheesecake", ml:"Cheesecake", cat:"Desserts", serving:"1 slice · 120 g", grams:120, kcal:420, p:8, c:38, f:26, fibre:0, sugar:28, sodium:320, tone:4, desc:"Dense baked cheesecake on a buttery biscuit base. New York royalty."},
  {id:"icecream", name:"Vanilla Ice Cream", ml:"Ice Cream", cat:"Desserts", serving:"2 scoops · 140 g", grams:140, kcal:290, p:5, c:34, f:15, fibre:0, sugar:28, sodium:90, tone:4, desc:"Classic vanilla bean scoops. Best shared, rarely is."},

  /* ── Kerala seconds ─────────────────── */
  {id:"meenpeera", name:"Chala Peera", ml:"ചാള പീര", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:175, p:16, c:6, f:9, fibre:2, sugar:2, sodium:520, tone:5, desc:"Sardines poached with coconut, green chilli and kudampuli. Backwater comfort."},
  {id:"prawnfry", name:"Chemmeen Varuthathu", ml:"ചെമ്മീൻ വറുത്തത്", cat:"Snacks", serving:"1 serving · 140 g", grams:140, kcal:215, p:18, c:8, f:12, fibre:2, sugar:3, sodium:560, tone:5, desc:"Prawns roasted crisp with shallots, pepper and curry leaves."},
  {id:"beefularthu", name:"Beef Ularthiyathu", ml:"ബീഫ് ഉലർത്തിയത്", cat:"Dinner", serving:"1 serving · 160 g", grams:160, kcal:265, p:25, c:9, f:14, fibre:2, sugar:3, sodium:540, tone:5, desc:"Beef cooked down dry with coconut pieces and black pepper. Deep and dark."},
  {id:"chickenularthu", name:"Chicken Ularthiyathu", ml:"ചിക്കൻ ഉലർത്തിയത്", cat:"Dinner", serving:"1 serving · 170 g", grams:170, kcal:245, p:23, c:9, f:12, fibre:2, sugar:4, sodium:560, tone:2, desc:"Chicken roasted semi-dry in onion and garam masala. Porotta’s favourite dance partner."},
  {id:"muttonstew", name:"Mutton Stew (Kerala style)", ml:"മട്ടൻ സ്റ്റ്യൂ", cat:"Dinner", serving:"1 serving · 220 g", grams:220, kcal:285, p:20, c:10, f:18, fibre:2, sugar:3, sodium:580, tone:0, desc:"Tender mutton in coconut-milk stew with vegetables and spices."},

  /* ── Quick breakfasts & smart snacks ─────────── */
  {id:"maggi", name:"Masala Maggi", ml:"मैगी", cat:"Indian", serving:"1 plate · 200 g cooked", grams:200, kcal:325, p:8, c:45, f:12, fibre:3, sugar:5, sodium:1120, tone:3, desc:"The 2-minute noodle, masala masala. Hostel legend, upgraded with veggies and egg."},
  {id:"masalaomelette", name:"Masala Omelette", ml:"ऑमलेट", cat:"Indian", serving:"1 omelette · 2 eggs, 160 g", grams:160, kcal:215, p:12, c:6, f:14, fibre:1, sugar:3, sodium:480, tone:3, desc:"Mumbai-style omelette with onion, tomato and chilli. Bread logged separately if you like."},
  {id:"cornflakes", name:"Cornflakes with Milk", ml:"Cornflakes", cat:"Breakfast", serving:"1 bowl · 200 g with milk", grams:200, kcal:285, p:8, c:49, f:6, fibre:2, sugar:17, sodium:280, tone:3, desc:"The everyday quick bowl. Add banana for a slower burn."},
  {id:"gobiparatha", grams:150, name:"Gobi Paratha", ml:"गोभी पराठा", cat:"Indian", serving:"1 paratha · 150 g", kcal:345, p:8, c:45, f:14, fibre:6, sugar:3, sodium:580, tone:1, desc:"Cauliflower-spiced whole-wheat paratha, winter-morning warmth."},
  {id:"sprouts", name:"Sprouts Salad", ml:"Sprouts", cat:"Healthy", serving:"1 bowl · 180 g", grams:180, kcal:185, p:9, c:25, f:5, fibre:7, sugar:5, sodium:320, tone:1, desc:"Moong sprouts with onion, tomato, lemon and chaat masala. Crunchy protein."},
  {id:"makhana", name:"Roasted Makhana", ml:"मखाना", cat:"Healthy", serving:"1 handful · 30 g", grams:30, kcal:145, p:4, c:19, f:6, fibre:2, sugar:1, sodium:140, tone:4, desc:"Popped lotus seeds tossed with salt and pepper. The smart binge snack."},
  {id:"peanuts", name:"Roasted Peanuts", ml:"मूंगफली", cat:"Healthy", serving:"1 handful · 30 g", grams:30, kcal:170, p:7, c:6, f:14, fibre:2, sugar:1, sodium:90, tone:5, desc:"Simple roasted peanuts — protein, healthy fats, train-journey fuel."},
  {id:"proteinbar", name:"Protein Bar", ml:"Protein Bar", cat:"Healthy", serving:"1 bar · 60 g", grams:60, kcal:205, p:15, c:23, f:7, fibre:2, sugar:9, sodium:180, tone:5, desc:"Shelf-stable protein for desk drawers and gym bags. Check the label sugar."},
  {id:"wheyshake", name:"Whey Protein Shake", ml:"Whey", cat:"Healthy", serving:"1 shake · 300 ml with water", kcal:165, p:24, c:7, f:3, fibre:0, sugar:3, sodium:95, tone:4, desc:"One scoop in water: fast, lean protein straight after training."},
  {id:"boiledcorn", name:"Boiled Sweet Corn", ml:"Boiled Corn", cat:"Healthy", serving:"1 cob · 150 g kernels", grams:150, kcal:135, p:4, c:29, f:2, fibre:3, sugar:5, sodium:15, tone:3, desc:"Steamed corn with a squeeze of lime and salt. Street-stall simple."},
  {id:"popcorn", name:"Buttered Popcorn", ml:"Popcorn", cat:"Snacks", serving:"3 cups popped · 45 g", grams:45, kcal:185, p:3, c:25, f:8, fibre:4, sugar:0, sodium:260, tone:3, desc:"Movie-night popcorn with a light butter coat. Air-popped saves ~80 kcal."},
  {id:"potatochips", name:"Potato Chips", ml:"Chips", cat:"Snacks", serving:"Small handful · 30 g", grams:30, kcal:160, p:2, c:16, f:10, fibre:1, sugar:0, sodium:220, tone:3, desc:"Crisp salted potato chips. One handful is a serving; the bag is not."},
  {id:"darkchoc", name:"Dark Chocolate", ml:"Dark Chocolate", cat:"Desserts", serving:"4 squares · 30 g, 70%", grams:30, kcal:165, p:2, c:14, f:11, fibre:3, sugar:11, sodium:5, tone:5, desc:"70% dark chocolate — intense, slower to finish, richer in cocoa."},
  {id:"trailmix", name:"Trail Mix", ml:"Trail Mix", cat:"Healthy", serving:"1 handful · 35 g", grams:35, kcal:185, p:5, c:15, f:12, fibre:3, sugar:8, sodium:60, tone:5, desc:"Nuts, seeds and raisins. Dense energy — a handful really is the serving."},
  {id:"chiapudding", name:"Chia Pudding", ml:"Chia Pudding", cat:"Healthy", serving:"1 jar · 220 g", grams:220, kcal:245, p:7, c:29, f:12, fibre:10, sugar:10, sodium:90, tone:4, desc:"Chia soaked overnight in coconut milk with berries. Make-ahead breakfast."},
  {id:"eggwhiteomelette", grams:130, name:"Egg White Omelette", ml:"Egg White Omelette", cat:"Healthy", serving:"1 omelette · 130 g", kcal:125, p:14, c:3, f:5, fibre:1, sugar:1, sodium:320, tone:4, desc:"High-protein, low-fat omelette with spinach and tomato. Gym-breakfast standard."},

  /* ── Fast food & drinks people actually log ──── */
  {id:"pepperonipizza", name:"Pepperoni Pizza Slice", ml:"Pepperoni", cat:"American", serving:"1 large slice · 140 g", grams:140, kcal:325, p:13, c:37, f:14, fibre:2, sugar:3, sodium:780, tone:2, desc:"Cheesy slice with crisped pepperoni cups. Fold it, obviously."},
  {id:"friedchicken", name:"Fried Chicken (2 pc)", ml:"Fried Chicken", cat:"American", serving:"2 pieces · 220 g", grams:220, kcal:435, p:28, c:17, f:27, fibre:1, sugar:1, sodium:1180, tone:3, desc:"Battered, pressure-fried golden. Skin on, flavour maxed."},
  {id:"nuggets", name:"Chicken Nuggets", ml:"Nuggets", cat:"American", serving:"6 pieces · 100 g", grams:100, kcal:285, p:15, c:17, f:16, fibre:1, sugar:1, sodium:800, tone:3, desc:"Six nuggets with dip. The dip adds ~50 kcal — log it if you can."},
  {id:"cola", name:"Cola Soda", ml:"Cola", cat:"Drinks", serving:"1 can · 330 ml", kcal:140, p:0, c:35, f:0, fibre:0, sugar:35, sodium:15, tone:5, desc:"Liquid sugar, zero nutrition. The easiest 140 kcal to swap out."},
  {id:"coldmilkshake", name:"Chocolate Milkshake", ml:"Milkshake", cat:"Drinks", serving:"1 small · 300 ml", kcal:385, p:8, c:53, f:15, fibre:1, sugar:44, sodium:160, tone:5, desc:"Thick chocolate shake — dessert and drink in one very committed glass."},
  {id:"coldcoffee", name:"Cold Coffee", ml:"Cold Coffee", cat:"Drinks", serving:"1 glass · 300 ml, sweetened", kcal:225, p:6, c:35, f:8, fibre:0, sugar:28, sodium:110, tone:5, desc:"Blended cold coffee with milk and sugar. Café comfort, calorie-aware."},
  {id:"orangejuice", name:"Fresh Orange Juice", ml:"Orange Juice", cat:"Drinks", serving:"1 glass · 200 ml, no sugar", kcal:110, p:1, c:26, f:0, fibre:1, sugar:21, sodium:5, tone:3, desc:"Fresh-squeezed and unsweetened. Whole fruit still wins on fibre."},
  {id:"icedtea", name:"Sweet Iced Tea", ml:"Iced Tea", cat:"Drinks", serving:"1 glass · 250 ml", kcal:95, p:0, c:23, f:0, fibre:0, sugar:22, sodium:10, tone:5, desc:"Lemon iced tea, sweetened. Ask for half-sugar and save 45 kcal."},

  /* ── More world plates ────────────────────────── */
  {id:"pho", name:"Beef Pho", ml:"Phở", cat:"Chinese", serving:"1 large bowl · 550 g", grams:550, kcal:485, p:26, c:65, f:10, fibre:4, sugar:6, sodium:1950, tone:4, desc:"Vietnamese aromatic beef broth with rice noodles, herbs and lime. Slurp loudly."},
  {id:"laksa", name:"Curry Laksa", ml:"Laksa", cat:"Thai", serving:"1 bowl · 500 g", grams:500, kcal:625, p:24, c:69, f:25, fibre:5, sugar:7, sodium:1680, tone:2, desc:"Spicy coconut noodle soup with prawns, fish cake and bean sprouts. Singapore soul food."},
  {id:"padseeew", name:"Pad See Ew", ml:"ผัดซีอิ๊ว", cat:"Thai", serving:"1 plate · 320 g", grams:320, kcal:585, p:22, c:75, f:20, fibre:4, sugar:12, sodium:1380, tone:5, desc:"Wide rice noodles charred in dark soy with Chinese broccoli and egg."},
  {id:"dandannoodles", name:"Dan Dan Noodles", ml:"担担面", cat:"Chinese", serving:"1 serving · 300 g", grams:300, kcal:545, p:18, c:71, f:20, fibre:5, sugar:6, sodium:1450, tone:2, desc:"Sichuan noodles with sesame-chilli sauce and spiced pork crumble."},
  {id:"shepherdpie", name:"Shepherd’s Pie", ml:"Shepherd’s Pie", cat:"European", serving:"1 serving · 300 g", grams:300, kcal:525, p:24, c:43, f:27, fibre:5, sugar:5, sodium:920, tone:5, desc:"Minced lamb under buttery mash, baked to a golden crust. British comfort."},
  {id:"bangers", name:"Pork Sausages", ml:"Bangers", cat:"European", serving:"2 sausages · 160 g", grams:160, kcal:385, p:16, c:6, f:30, fibre:1, sugar:2, sodium:980, tone:5, desc:"Juicy pork bangers, browned well. Mash logged separately."},
  {id:"mashpotato", name:"Mashed Potatoes", ml:"Mash", cat:"European", serving:"1 serving · 180 g", grams:180, kcal:195, p:4, c:28, f:8, fibre:2, sugar:2, sodium:420, tone:4, desc:"Buttery mashed potatoes, smooth and comforting. Onion gravy is in the plan, not the plate count."},
  {id:"goulash", name:"Beef Goulash", ml:"Gulyás", cat:"European", serving:"1 serving stew · 320 g", grams:320, kcal:425, p:28, c:29, f:20, fibre:5, sugar:8, sodium:980, tone:2, desc:"Hungarian paprika beef stew with potatoes. Deep red and warming."},
  {id:"schnitzel", name:"Chicken Schnitzel", ml:"Schnitzel", cat:"European", serving:"1 cutlet · 220 g", grams:220, kcal:485, p:32, c:31, f:24, fibre:2, sugar:2, sodium:860, tone:3, desc:"Golden crumbed chicken, pan-fried and lemon-squeezed. Vienna via your kitchen."},
  {id:"pierogi", name:"Potato & Cheese Pierogi", ml:"Pierogi", cat:"European", serving:"6 pierogi with sour cream", kcal:385, p:10, c:53, f:14, fibre:3, sugar:3, sodium:640, tone:4, desc:"Polish dumplings with potato-cheese filling, pan-fried in butter."},
  {id:"poutine", name:"Poutine", ml:"Poutine", cat:"European", serving:"1 serving · 350 g", grams:350, kcal:725, p:18, c:63, f:43, fibre:5, sugar:3, sodium:1650, tone:3, desc:"Canadian fries under cheese curds and gravy. Unhinged, beloved."},
  {id:"paneertikka", name:"Paneer Tikka", ml:"पनीर टिक्का", cat:"Indian", serving:"1 starter · 150 g", grams:150, kcal:245, p:14, c:11, f:16, fibre:2, sugar:4, sodium:720, tone:1, desc:"Charred paneer cubes in spiced yogurt marinade with peppers and onion."},
  {id:"stirfryrice", name:"Stir-Fried Vegetables with Tofu", ml:"Stir-Fry", cat:"Healthy", serving:"1 serving · 280 g", grams:280, kcal:265, p:14, c:20, f:14, fibre:7, sugar:7, sodium:880, tone:1, desc:"Wok vegetables and tofu in a light soy-ginger sauce. Rice logged separately if you like."},

  /* ── Traditional Kerala variety ──────────────── */
  {id:"muringatheeyal", name:"Muringa Theeyal", ml:"മുരിങ്ങാ തീയൽ", cat:"Lunch", serving:"1 serving · 180 g", grams:180, kcal:135, p:3, c:11, f:8, fibre:4, sugar:3, sodium:420, tone:1, desc:"Drumstick cooked in roasted coconut and tamarind gravy — deep, dark and smoky."},
  {id:"vendakkatheeyal", name:"Vendakka Theeyal", ml:"വെണ്ടയ്ക്ക തീയൽ", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:125, p:3, c:10, f:8, fibre:4, sugar:3, sodium:400, tone:1, desc:"Okra in a roasted-coconut theeyal masala. The sadhya’s earthy note."},
  {id:"carrotthoran", name:"Carrot Thoran", ml:"കാരറ്റ് തോരൻ", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:85, p:2, c:11, f:4, fibre:3, sugar:5, sodium:250, tone:3, desc:"Grated carrot with coconut and mustard — sweet, simple, everyday."},
  {id:"vazhakathoran", name:"Vazhakka Thoran", ml:"വാഴക്ക തോരൻ", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:140, p:3, c:20, f:6, fibre:4, sugar:2, sodium:340, tone:1, desc:"Raw banana chopped fine and tossed with coconut, turmeric and green chilli."},
  {id:"chembumezhukku", name:"Chembu Mezhukkupuratti", ml:"ചേമ്പ് മെഴുക്കുപുരട്ടി", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:170, p:3, c:24, f:7, fibre:4, sugar:2, sodium:360, tone:3, desc:"Taro roasted crisp with shallots, chillies and curry leaves. A quiet thali star."},
  {id:"chenaupperi", name:"Chena Upperi", ml:"ചേന ഉപ്പേരി", cat:"Snacks", serving:"Small handful · 30 g", grams:30, kcal:150, p:1, c:17, f:9, fibre:2, sugar:1, sodium:150, tone:3, desc:"Yam fried in coconut oil, golden at the edges. Onam sadhyas are incomplete without it."},
  {id:"ottada", name:"Ottada", ml:"ഓട്ടട", cat:"Snacks", serving:"1 ada · 130 g", grams:130, kcal:150, p:2, c:28, f:4, fibre:2, sugar:9, sodium:40, tone:1, desc:"Rice-flour ada with coconut-jaggery filling steamed in a banana leaf."},
  {id:"kinnathappam", name:"Kinnathappam", ml:"കിണ്ണത്താപ്പം", cat:"Snacks", serving:"1 slice · 100 g", grams:100, kcal:160, p:4, c:26, f:4, fibre:1, sugar:11, sodium:70, tone:4, desc:"Soft baked rice-flour snack with coconut and jaggery. Malabar tea-time classic."},
  {id:"semiyaupma", name:"Semiya Upma", ml:"സേമിയ ഉപ്മാവ്", cat:"Breakfast", serving:"1 serving · 220 g", grams:220, kcal:240, p:6, c:36, f:8, fibre:3, sugar:3, sodium:520, tone:3, desc:"Vermicelli upma with vegetables, ginger and curry leaves. Light morning food."},
  {id:"chemmeenmoilee", name:"Chemmeen Moiley", ml:"ചെമ്മീൻ മൊയ്‌ലി", cat:"Lunch", serving:"1 serving · 220 g", grams:220, kcal:230, p:17, c:9, f:14, fibre:2, sugar:4, sodium:620, tone:5, desc:"Prawns poached in turmeric coconut-milk moilee with curry leaves."},
  {id:"meenmoilee", name:"Meen Moiley", ml:"മീൻ മൊയ്‌ലി", cat:"Lunch", serving:"1 serving · 220 g", grams:220, kcal:245, p:19, c:9, f:15, fibre:2, sugar:3, sodium:600, tone:5, desc:"Fish in a golden coconut-milk moilee. Gentle, fragrant, vellappam-ready."},
  {id:"porkcurry", name:"Kerala Pork Curry", ml:"പോർക്ക് കറി", cat:"Dinner", serving:"1 serving · 180 g", grams:180, kcal:260, p:22, c:9, f:13, fibre:2, sugar:3, sodium:540, tone:5, desc:"Pork cooked with onion, tomato and garam masala — rich and warming."},
  {id:"cheeracurry", name:"Cheera Curry", ml:"ചീരക്കറി", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:105, p:4, c:9, f:6, fibre:4, sugar:2, sodium:380, tone:1, desc:"Spinach/red amaranth leaves in coconut gravy, tempered with mustard and lentils."},
  {id:"kanji", name:"Kanji (Rice Porridge)", ml:"കഞ്ഞി", cat:"Breakfast", serving:"1 bowl · 250 g", grams:250, kcal:150, p:3, c:29, f:2, fibre:1, sugar:0, sodium:120, tone:4, desc:"Soft-cooked rice porridge, traditionally with coconut milk and a chammanthi alongside."},
  {id:"pakkavada", name:"Pakkavada", ml:"പക്കവട", cat:"Snacks", serving:"Small handful · 40 g", grams:40, kcal:170, p:4, c:18, f:9, fibre:2, sugar:2, sodium:380, tone:2, desc:"Crisp onion fritters with besan batter — Kerala’s rainy-evening staple."},
  {id:"cheeda", name:"Cheeda", ml:"ചീട", cat:"Snacks", serving:"Small handful · 35 g", grams:35, kcal:155, p:3, c:20, f:7, fibre:1, sugar:3, sodium:140, tone:3, desc:"Crisp rice-flour balls with sesame and cumin. Tea-time nostalgia in every bite."},
  {id:"panagam", name:"Panagam", ml:"പാനകം", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:110, p:0, c:27, f:0, fibre:0, sugar:24, sodium:40, tone:3, desc:"Jaggery water spiced with ginger, cardamom and pepper. Temple-cool refreshment."},
  {id:"adapradhaman", name:"Ada Pradhaman", ml:"അടപ്രഥമം", cat:"Desserts", serving:"1 bowl · 200 ml", grams:200, kcal:280, p:5, c:44, f:9, fibre:1, sugar:24, sodium:110, tone:4, desc:"Rice ada strips in jaggery-coconut payasam — the sadhya’s crown dessert."},
  {id:"parippupradhaman", name:"Parippu Pradhaman", ml:"പരിപ്പ് പ്രഥമം", cat:"Desserts", serving:"1 bowl · 200 ml", grams:200, kcal:260, p:6, c:38, f:9, fibre:4, sugar:22, sodium:100, tone:3, desc:"Moong dal and jaggery payasam with coconut and cardamom. Onam essential."},
  {id:"pazhampradhaman", name:"Pazham Pradhaman", ml:"പഴം പ്രഥമം", cat:"Desserts", serving:"1 bowl · 200 ml", grams:200, kcal:250, p:4, c:42, f:8, fibre:3, sugar:26, sodium:90, tone:3, desc:"Ripe plantain simmered in jaggery-coconut payasam. Deep, caramel sweetness."},
  {id:"chakkupradhaman", name:"Chakka Pradhaman", ml:"ചക്ക പ്രഥമം", cat:"Desserts", serving:"1 bowl · 200 ml", grams:200, kcal:275, p:4, c:46, f:9, fibre:4, sugar:28, sodium:95, tone:3, desc:"Jackfruit bulbs in jaggery-coconut payasam. Summer’s richest dessert."},
  {id:"muttamala", name:"Mutta Mala", ml:"മുട്ടമാല", cat:"Desserts", serving:"2 pieces · 70 g", grams:70, kcal:190, p:6, c:22, f:9, fibre:0, sugar:18, sodium:90, tone:3, desc:"Golden egg-yolk strands in sugar syrup — Malabar’s wedding-sweet garland."},
  {id:"ayalapolli", name:"Ayala Pollichathu", ml:"അയല പൊള്ളിച്ചത്", cat:"Dinner", serving:"1 serving · 160 g", grams:160, kcal:205, p:20, c:7, f:10, fibre:2, sugar:3, sodium:540, tone:5, desc:"Mackerel smeared with masala and roasted in banana leaf until fragrant."},
  {id:"njanduroast", name:"Njandu Roast", ml:"ഞണ്ട് റോസ്റ്റ്", cat:"Dinner", serving:"1 serving · 180 g", grams:180, kcal:215, p:18, c:10, f:11, fibre:2, sugar:4, sodium:660, tone:5, desc:"Backwater crab roasted dry in peppery coconut masala. Finger-licking work."},

  /* ── Regional India ────────────────────────────── */
  {id:"dalmakhani", name:"Dal Makhani", ml:"दाल मखानी", cat:"Indian", serving:"1 serving · 220 g", grams:220, kcal:280, p:10, c:28, f:13, fibre:8, sugar:4, sodium:720, tone:5, desc:"Black lentils simmered overnight with butter and cream. Delhi’s slow-cooked icon."},
  {id:"alootikki", name:"Aloo Tikki", ml:"आलू टिक्की", cat:"Indian", serving:"2 tikkis · 120 g", grams:120, kcal:240, p:4, c:32, f:11, fibre:3, sugar:2, sodium:560, tone:3, desc:"Crisp potato patties with chutneys. Chaat’s crunchy foundation."},
  {id:"amritsarifish", name:"Amritsari Fish Fry", ml:"अमृतसरी फिश", cat:"Indian", serving:"1 serving · 180 g", grams:180, kcal:290, p:22, c:14, f:15, fibre:2, sugar:2, sodium:780, tone:5, desc:"Ajwain-batter fish fried crisp, Punjabi-style with lemon and onions."},
  {id:"litti", name:"Litti", ml:"लिट्टी", cat:"Indian", serving:"2 littis · 140 g", grams:140, kcal:260, p:8, c:38, f:8, fibre:5, sugar:2, sodium:520, tone:3, desc:"Bihar’s wheat balls stuffed with sattu and spices, roasted over coals."},
  {id:"methithepla", name:"Methi Thepla", ml:"मेथी थेपला", cat:"Indian", serving:"2 theplas · 90 g", grams:90, kcal:210, p:6, c:32, f:7, fibre:4, sugar:1, sodium:480, tone:1, desc:"Gujarati fenugreek flatbreads — the great Indian travel snack."},
  {id:"undhiyu", name:"Undhiyu", ml:"उंधियू", cat:"Indian", serving:"1 serving · 220 g", grams:220, kcal:250, p:8, c:30, f:12, fibre:8, sugar:5, sodium:680, tone:1, desc:"Surti mixed-vegetable winter casserole with muthiya dumplings."},
  {id:"sabudanavada", name:"Sabudana Vada", ml:"साबूदाना वड़ा", cat:"Indian", serving:"2 vadas · 110 g", grams:110, kcal:230, p:3, c:34, f:9, fibre:2, sugar:2, sodium:460, tone:3, desc:"Crisp tapioca-peanut patties, Maharashtrian fasting favourite."},
  {id:"sabudanakhichdi", name:"Sabudana Khichdi", ml:"साबूदाना खिचड़ी", cat:"Indian", serving:"1 serving · 220 g", grams:220, kcal:300, p:5, c:48, f:9, fibre:3, sugar:3, sodium:580, tone:4, desc:"Pearl tapioca with peanuts, potato and green chilli. Soft, chewy, vrat-friendly."},
  {id:"puranpoli", name:"Puran Poli", ml:"पुरण पोळी", cat:"Indian", serving:"1 poli · 110 g", grams:110, kcal:240, p:6, c:40, f:7, fibre:4, sugar:12, sodium:260, tone:3, desc:"Maharashtrian sweet dal-stuffed flatbread with ghee. Holi’s hero."},
  {id:"solkadhi", name:"Solkadhi", ml:"सोलकढ़ी", cat:"Drinks", serving:"1 glass · 200 ml", grams:200, kcal:90, p:2, c:8, f:5, fibre:0, sugar:3, sodium:180, tone:4, desc:"Kokum-coconut digestive drink from the Konkan coast, served after seafood."},
  {id:"rasgulla", name:"Rasgulla", ml:"रसगुल्ला", cat:"Desserts", serving:"2 pieces with syrup · 120 g", grams:120, kcal:250, p:5, c:44, f:6, fibre:0, sugar:36, sodium:90, tone:4, desc:"Springy chhena balls in light syrup — Bengal’s spongy pride, best cold."},
  {id:"sandesh", name:"Sandesh", ml:"संदेश", cat:"Desserts", serving:"2 pieces · 60 g", grams:60, kcal:170, p:6, c:24, f:6, fibre:0, sugar:18, sodium:70, tone:4, desc:"Bengali fresh-paneer sweets, delicately flavoured and barely sweet."},
  {id:"shukto", name:"Shukto", ml:"শুক্তো", cat:"Indian", serving:"1 serving · 180 g", grams:180, kcal:150, p:4, c:16, f:8, fibre:5, sugar:4, sodium:480, tone:1, desc:"Bengali bitter-sweet vegetable stew with posto and panch phoron."},
  {id:"chingrimalai", name:"Chingri Malai Curry", ml:"চিংড়ি মালাই", cat:"Seafood", serving:"1 serving · 200 g", grams:200, kcal:280, p:18, c:12, f:17, fibre:2, sugar:5, sodium:720, tone:5, desc:"Bengali prawns in rich coconut-milk malai curry. Festive and creamy."},
  {id:"hilsafry", name:"Hilsa Fry (Ilish Bhaja)", ml:"ইলিশ ভাজা", cat:"Seafood", serving:"1 piece · 150 g", grams:150, kcal:230, p:19, c:4, f:15, fibre:0, sugar:1, sodium:520, tone:5, desc:"Turmeric-marinated hilsa fried in mustard oil. Bengal’s river king."},
  {id:"machherjhol", name:"Machher Jhol", ml:"মাছের ঝোল", cat:"Seafood", serving:"1 serving · 240 g", grams:240, kcal:240, p:19, c:14, f:12, fibre:3, sugar:4, sodium:780, tone:5, desc:"Bengali fish curry with potato in a light ginger-tomato jhol."},
  {id:"dalma", name:"Dalma", ml:"ଡାଲମା", cat:"Indian", serving:"1 serving · 220 g", grams:220, kcal:210, p:9, c:28, f:7, fibre:8, sugar:4, sodium:620, tone:3, desc:"Odia dal simmered with vegetables and raw banana, mild and wholesome."},
  {id:"pakhalabhata", name:"Pakhala Bhata", ml:"ପଖାଳ ଭାତ", cat:"Indian", serving:"1 serving · 250 g", grams:250, kcal:220, p:5, c:42, f:3, fibre:2, sugar:1, sodium:380, tone:4, desc:"Odisha’s fermented rice with curd and lemon — summer’s coolest comfort."},
  {id:"masortenga", name:"Masor Tenga", ml:"মাছোর টেঙা", cat:"Seafood", serving:"1 serving · 240 g", grams:240, kcal:210, p:17, c:12, f:10, fibre:2, sugar:4, sodium:840, tone:5, desc:"Assamese fish curry soured with tenga — light and tangy."},
  {id:"chettinadchicken", name:"Chettinad Chicken Curry", ml:"செட்டிநாடு சிக்கன்", cat:"Indian", serving:"1 serving · 220 g", grams:220, kcal:330, p:26, c:12, f:20, fibre:3, sugar:4, sodium:920, tone:2, desc:"Tamil pepper-and-spice chicken curry, dark and fiery. A Chettinad legend."},
  {id:"gongurapachadi", name:"Gongura Pachadi", ml:"గోంగూర పచ్చడి", cat:"Indian", serving:"2 tbsp · 80 g", grams:80, kcal:70, p:2, c:8, f:4, fibre:3, sugar:2, sodium:420, tone:1, desc:"Andhra sorrel-leaf chutney — tangy, spicy, unmistakably Rayalaseema."},
  {id:"guttivankaya", name:"Gutti Vankaya Kura", ml:"గుట్టి వంకాయ", cat:"Indian", serving:"1 serving · 180 g", grams:180, kcal:190, p:5, c:16, f:12, fibre:6, sugar:5, sodium:640, tone:1, desc:"Andhra stuffed brinjals in peanut-sesame masala. Small eggplants, big flavour."},
  {id:"mirchikasalan", name:"Mirchi ka Salan", ml:"مرچی کا سالن", cat:"Indian", serving:"1 serving · 120 g", grams:120, kcal:150, p:3, c:12, f:10, fibre:4, sugar:4, sodium:680, tone:1, desc:"Hyderabadi chilli-and-peanut curry, biryani’s classic companion."},
  {id:"joladarotti", name:"Jolada Rotti", ml:"ಜೋಳದ ರೊಟ್ಟಿ", cat:"Indian", serving:"2 rotis · 110 g", grams:110, kcal:210, p:6, c:40, f:4, fibre:6, sugar:1, sodium:260, tone:3, desc:"North Karnataka jowar flatbreads, puffed on the tawa. Millet pride."},
  {id:"neerdosa", name:"Neer Dosa", ml:"ನೀರ್ ದೋಸೆ", cat:"Indian", serving:"3 dosas · 120 g", grams:120, kcal:160, p:3, c:34, f:2, fibre:1, sugar:0, sodium:280, tone:4, desc:"Mangalore’s watery lace-thin rice dosas, feather-soft and delicate."},
  {id:"mangalorechicken", name:"Mangalore Chicken Curry", ml:"ಕೋಳಿ ರೋಟಿ ಕರಿ", cat:"Indian", serving:"1 serving · 220 g", grams:220, kcal:320, p:25, c:11, f:19, fibre:3, sugar:4, sodium:880, tone:5, desc:"Kori rotti’s curry half — coastal chicken curry with roasted coconut masala."},
  {id:"porkvindaloo", name:"Pork Vindaloo", ml:"Vindaloo", cat:"Indian", serving:"1 serving · 200 g", grams:200, kcal:340, p:24, c:14, f:20, fibre:3, sugar:6, sodium:980, tone:5, desc:"Goan vinegar-chilli pork curry, fiery and tangy. Goa’s most famous export."},
  {id:"prawnbalchao", name:"Prawn Balchao", ml:"Balchao", cat:"Seafood", serving:"1 serving · 170 g", grams:170, kcal:260, p:17, c:12, f:15, fibre:3, sugar:5, sodium:1020, tone:5, desc:"Goan prawns in a spicy-sour pickle masala. Bold by design."},
  {id:"chickenkathiroll", name:"Chicken Kathi Roll", ml:"रोल", cat:"Indian", serving:"1 roll · 190 g", grams:190, kcal:430, p:20, c:44, f:17, fibre:4, sugar:4, sodium:920, tone:2, desc:"Flaky paratha wrapped around spicy chicken and onions. Kolkata street icon, single-hand food."},

  /* ── Kerala — deep cuts ──────────────────────── */
  {id:"kappabiryani", name:"Beef Kappa Biryani", ml:"കപ്പ ബിരിയാണി", cat:"Biriyani", serving:"1 serving · 300 g", grams:300, kcal:540, p:24, c:58, f:20, fibre:5, sugar:4, sodium:980, tone:3, desc:"Mashed kappa layered with beef fry masala — Malabar’s rugged festival plate."},
  {id:"kantharichammanthi", name:"Kanthari Mulaku Chammanthi", ml:"കാന്താരി മുളക് ചമ്മന്തി", cat:"Lunch", serving:"2 tbsp · 50 g", grams:50, kcal:55, p:1, c:4, f:4, fibre:1, sugar:1, sodium:260, tone:2, desc:"Bird-chilli coconut chutney with shallots. Small spoon, big fire — kappa’s best friend."},
  {id:"muringailathoran", name:"Muringa Ilai Thoran", ml:"മുരിങ്ങയില തോരൻ", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:90, p:4, c:8, f:5, fibre:4, sugar:2, sodium:300, tone:1, desc:"Drumstick leaves stir-fried with coconut. Iron-rich and deeply traditional."},
  {id:"vazhakkaiFry", name:"Vazhakkai Varuthathu", ml:"വാഴക്ക വറുത്തത്", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:170, p:2, c:22, f:9, fibre:3, sodium:340, sugar:2, tone:3, desc:"Raw banana slices fried crisp with turmeric and salt."},
  {id:"chenathoran", name:"Chena Thoran", ml:"ചേന തോരൻ", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:155, p:4, c:21, f:7, fibre:5, sugar:3, sodium:360, tone:3, desc:"Yam grated fine and tossed with coconut, chilli and curry leaves."},
  {id:"karimeenfry", name:"Karimeen Fry", ml:"കരിമീൻ വറുത്തത്", cat:"Dinner", serving:"1 fish · 160 g", grams:160, kcal:210, p:21, c:3, f:12, fibre:1, sugar:1, sodium:480, tone:5, desc:"Pearl-spot marinated in chilli-turmeric and shallow fried whole."},
  {id:"ayalacurry", name:"Ayala Curry", ml:"അയല കറി", cat:"Lunch", serving:"1 serving · 200 g", grams:200, kcal:190, p:18, c:8, f:9, fibre:2, sugar:3, sodium:560, tone:5, desc:"Mackerel in coconut-tamarind curry with kudampuli tang."},
  {id:"chemmeenroast", name:"Chemmeen Roast", ml:"ചെമ്മീൻ റോസ്റ്റ്", cat:"Dinner", serving:"1 serving · 180 g", grams:180, kcal:240, p:18, c:10, f:14, fibre:2, sugar:4, sodium:640, tone:5, desc:"Prawns roasted down in a dark onion-pepper masala until the oil shines."},
  {id:"chickenperalan", name:"Kozhi Peralan", ml:"കോഴി പെരലൻ", cat:"Dinner", serving:"1 serving · 220 g", grams:220, kcal:300, p:24, c:12, f:15, fibre:3, sugar:4, sodium:760, tone:2, desc:"Malabar chicken cooked semi-dry with coconut slivers and whole spices."},
  {id:"beefperalan", name:"Beef Peralan", ml:"ബീഫ് പെരലൻ", cat:"Dinner", serving:"1 serving · 220 g", grams:220, kcal:320, p:26, c:11, f:17, fibre:3, sugar:4, sodium:800, tone:5, desc:"Beef peralan with coconut pieces and black pepper — pathiri’s bold partner."},
  {id:"chakkavattayappam", name:"Chakka Vattayappam", ml:"ചക്ക വട്ടയപ്പം", cat:"Snacks", serving:"1 piece · 120 g", grams:120, kcal:170, p:3, c:32, f:4, fibre:3, sugar:10, sodium:60, tone:3, desc:"Steamed rice cake folded with ripe jackfruit. Summer in a slice."},
  {id:"neypathiri", name:"Neypathiri", ml:"നെയ്പത്തിരി", cat:"Breakfast", serving:"2 pieces · 110 g", grams:110, kcal:230, p:4, c:30, f:10, fibre:2, sugar:1, sodium:300, tone:3, desc:"Deep-fried puffy pathiris, crisp outside and soft within. Malabar breakfast icon."},
  {id:"arikadu", name:"Arikkadukka", ml:"അരിക്കടുക്ക", cat:"Snacks", serving:"3 pieces · 180 g", grams:180, kcal:310, p:14, c:36, f:11, fibre:3, sugar:3, sodium:620, tone:5, desc:"Mussels stuffed with spicy rice batter and steamed — Malabar’s seaside snack."},
  {id:"kozhikodanhalwa", name:"Kozhikodan Halwa", ml:"കോഴിക്കോടൻ ഹൽവ", cat:"Desserts", serving:"1 slice · 60 g", grams:60, kcal:210, p:2, c:34, f:8, fibre:1, sugar:22, sodium:80, tone:2, desc:"Dark, glossy wheat halwa with coconut and ghee. Kozhikode’s sweet signature."},
  {id:"avalupma", name:"Aval Upma", ml:"അവൽ ഉപ്മാവ്", cat:"Breakfast", serving:"1 serving · 200 g", grams:200, kcal:230, p:5, c:38, f:6, fibre:3, sugar:3, sodium:480, tone:4, desc:"Beaten-rice upma with coconut, onion and curry leaves. Light and quick."},
  {id:"morukanji", name:"Moru Kanji", ml:"മോര് കഞ്ഞി", cat:"Breakfast", serving:"1 bowl · 250 g", grams:250, kcal:140, p:4, c:24, f:3, fibre:1, sugar:2, sodium:320, tone:4, desc:"Buttermilk rice porridge tempered with mustard and curry leaves. Summer saver."},
  {id:"padavalangathoran", name:"Padavalanga Thoran", ml:"പടവലങ്ങ തോരൻ", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:80, p:2, c:9, f:4, fibre:3, sugar:3, sodium:280, tone:1, desc:"Snake gourd with coconut and green chilli. Delicate and homely."},
  {id:"kayamezhukku", name:"Kaya Mezhukkupuratti", ml:"കായ മെഴുക്കുപുരട്ടി", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:165, p:2, c:24, f:7, fibre:3, sugar:2, sodium:340, tone:3, desc:"Raw plantain roasted with shallots and chilli until caramelised at the edges."},
  {id:"duckcurry", name:"Duck Curry (Kerala style)", ml:"താറാവ് കറി", cat:"Dinner", serving:"1 serving · 200 g", grams:200, kcal:265, p:23, c:11, f:14, fibre:2, sugar:4, sodium:620, tone:5, desc:"Duck simmered in coconut-onion curry. Richer and gentler than the roast."},
  {id:"nadanchicken", name:"Nadan Kozhi Curry", ml:"നാടൻ കോഴിക്കറി", cat:"Dinner", serving:"1 serving · 220 g", grams:220, kcal:310, p:25, c:12, f:17, fibre:3, sugar:4, sodium:780, tone:2, desc:"Country-style chicken curry with coconut, garlic and home spices. Village flavour."},
  {id:"keralamuttoncurry", name:"Kerala Mutton Curry", ml:"മട്ടൻ കറി", cat:"Dinner", serving:"1 serving · 220 g", grams:220, kcal:360, p:24, c:12, f:22, fibre:3, sugar:4, sodium:840, tone:5, desc:"Mutton in a coconut-onion curry with garam masala. Sunday-lunch royalty."},

  /* ── India by state ────────────────────────────── */
  {id:"meenkuzhambu", name:"Meen Kuzhambu", ml:"மீன் குழம்பு", cat:"Seafood", serving:"1 serving · 240 g", grams:240, kcal:230, p:18, c:14, f:11, fibre:3, sugar:4, sodium:820, tone:5, desc:"Tamil tamarind fish curry, tomorrow-tastes-better. Chettinad coastal classic."},
  {id:"adhirasam", name:"Adhirasam", ml:"அதிரசம்", cat:"Desserts", serving:"2 pieces · 90 g", grams:90, kcal:210, p:3, c:36, f:6, fibre:2, sugar:16, sodium:90, tone:3, desc:"Tamil rice-flour and jaggery discs with sesame. Deepavali-day sweetness."},
  {id:"kuzhipaniyaram", name:"Kuzhi Paniyaram", ml:"குழி பணியாரம்", cat:"Indian", serving:"4 paniyarams · 160 g", grams:160, kcal:220, p:5, c:34, f:7, fibre:2, sugar:2, sodium:380, tone:3, desc:"Crisp-edged fermented rice balls from a cast-iron pan. Tamil home comfort."},
  {id:"avakayaannam", name:"Avakaya Annam", ml:"అవకాయ అన్నం", cat:"Indian", serving:"1 serving · 220 g", grams:220, kcal:280, p:5, c:44, f:9, fibre:3, sugar:2, sodium:980, tone:2, desc:"Rice mixed with fiery Andhra mango pickle and gingelly oil. Summer season in a plate."},
  {id:"chowchowbath", name:"Chow Chow Bath", ml:"ಚೌ ಚೌ ಬಾತ್", cat:"Indian", serving:"1 serving · 250 g", grams:250, kcal:380, p:9, c:52, f:15, fibre:5, sugar:4, sodium:640, tone:3, desc:"Karnataka’s khara (spicy) and kesari (sweet) rava bath, served together."},
  {id:"setdosa", name:"Set Dosa", ml:"ಸೆಟ್ ದೋಸೆ", cat:"Indian", serving:"2 dosas · 180 g", grams:180, kcal:240, p:5, c:42, f:5, fibre:2, sugar:1, sodium:460, tone:4, desc:"Thick, spongy Karnataka dosas served in a set of three with veg sagu."},
  {id:"akkirotti", name:"Akki Rotti", ml:"ಅಕ್ಕಿ ರೊಟ್ಟಿ", cat:"Indian", serving:"1 rotti · 120 g", grams:120, kcal:210, p:4, c:36, f:5, fibre:3, sugar:1, sodium:340, tone:3, desc:"Rice-flour roti with onion, dill and cumin. Karnataka breakfast staple."},
  {id:"handvo", name:"Handvo", ml:"હાંડવો", cat:"Indian", serving:"1 serving · 180 g", grams:180, kcal:290, p:8, c:40, f:11, fibre:6, sugar:4, sodium:580, tone:3, desc:"Gujarati savoury lentil-rice cake baked in a handvo pot with mustard tempering."},
  {id:"muthiya", name:"Dudhi Muthiya", ml:"મુઠિયા", cat:"Indian", serving:"1 serving · 150 g", grams:150, kcal:230, p:6, c:34, f:8, fibre:5, sugar:3, sodium:520, tone:1, desc:"Steamed bottle-gourd dumplings with besan and spices, tempered with sesame."},
  {id:"gujkadhi", name:"Gujarati Kadhi", ml:"ગુજરાતી કઢી", cat:"Indian", serving:"1 bowl · 250 ml", grams:250, kcal:140, p:4, c:18, f:6, fibre:1, sugar:6, sodium:540, tone:4, desc:"Sweet-sour yogurt kadhi with besan and curry leaves. Khichdi’s soulmate."},
  {id:"daldhokli", name:"Dal Dhokli", ml:"દાળ ઢોકળી", cat:"Indian", serving:"1 bowl · 300 g", grams:300, kcal:320, p:10, c:48, f:10, fibre:6, sugar:5, sodium:680, tone:3, desc:"Gujarati wheat strips simmered in sweet-spicy tuvar dal. One-pot hug."},
  {id:"alooposto", name:"Aloo Posto", ml:"আলু পোস্ত", cat:"Indian", serving:"1 serving · 180 g", grams:180, kcal:190, p:4, c:20, f:11, fibre:4, sugar:3, sodium:480, tone:4, desc:"Bengali potatoes in poppy-seed paste. The region’s most-loved simple curry."},
  {id:"beguni", name:"Beguni", ml:"বেগুনি", cat:"Indian", serving:"4 pieces · 120 g", grams:120, kcal:190, p:3, c:20, f:11, fibre:3, sugar:3, sodium:380, tone:5, desc:"Bengali brinjal fritters in turmeric besan batter, monsoon-evening crisp."},
  {id:"mishtidoi", name:"Mishti Doi", ml:"মিষ্টি দই", cat:"Desserts", serving:"1 bowl · 150 g", grams:150, kcal:170, p:5, c:24, f:6, fibre:0, sugar:19, sodium:80, tone:5, desc:"Bengali sweetened baked yogurt with a caramel kiss. Eaten cold, loved warmly."},
  {id:"chhenapoda", name:"Chhena Poda", ml:"ଛେନା ପୋଡ଼", cat:"Desserts", serving:"1 piece · 100 g", grams:100, kcal:220, p:7, c:28, f:9, fibre:0, sugar:20, sodium:110, tone:3, desc:"Odisha’s baked chenna with jaggery and cardamom, caramelised edges."},
  {id:"yakhni", name:"Yakhni Pulao", ml:"यखनी पुलाव", cat:"Indian", serving:"1 plate · 300 g", grams:300, kcal:520, p:20, c:66, f:16, fibre:4, sugar:4, sodium:1020, tone:4, desc:"Kashmiri mutton pulao cooked in yakhni (yogurt-spice) stock. Subtle and festive."},
  {id:"kahwa", name:"Kashmiri Kahwa", ml:"क़हवा", cat:"Drinks", serving:"1 cup · 250 ml", grams:250, kcal:40, p:0, c:9, f:1, fibre:0, sugar:7, sodium:10, tone:3, desc:"Saffron green tea with almonds and rose petals. Kashmir in a cup."},
  {id:"galoutikebab", name:"Galouti Kebab", ml:"गलौटी कबाब", cat:"Indian", serving:"4 kebabs · 160 g", grams:160, kcal:320, p:18, c:10, f:22, fibre:2, sugar:2, sodium:760, tone:5, desc:"Lucknow’s melt-in-the-mouth mutton kebabs, Awadhi nawabi craft."},
  {id:"sheermal", name:"Sheermal", ml:"शीरीमाल", cat:"Indian", serving:"1 bread · 90 g", grams:90, kcal:240, p:6, c:38, f:7, fibre:2, sugar:5, sodium:380, tone:3, desc:"Saffron-milk bread from Lucknow, soft and faintly sweet. Kebab’s royal partner."},
  {id:"baati", name:"Baati", ml:"बाती", cat:"Indian", serving:"3 baatis · 180 g", grams:180, kcal:420, p:10, c:52, f:18, fibre:5, sugar:2, sodium:640, tone:3, desc:"Rajasthani wheat balls baked over coals, dipped in ghee. Dal baati’s crunchy half."},
  {id:"gatte", name:"Gatte ki Sabzi", ml:"गट्टे की सब्ज़ी", cat:"Indian", serving:"1 serving · 200 g", grams:200, kcal:260, p:9, c:24, f:14, fibre:5, sugar:4, sodium:700, tone:1, desc:"Rajasthani gram-flour dumplings in tangy yogurt curry. Desert ingenuity."},
  {id:"kersangri", name:"Ker Sangri", ml:"केर सांगरी", cat:"Indian", serving:"1 serving · 150 g", grams:150, kcal:170, p:6, c:18, f:9, fibre:7, sugar:3, sodium:620, tone:1, desc:"Desert berries and beans in spicy masala — Marwar’s signature sabzi."},
  {id:"bajraroti", name:"Bajra Roti", ml:"बाजरे की रोटी", cat:"Indian", serving:"2 rotis · 110 g", grams:110, kcal:200, p:6, c:38, f:3, fibre:6, sugar:1, sodium:220, tone:3, desc:"Pearl-millet rotis, earthy and protein-rich. Winter fuel across the north."},
  {id:"sattuparatha", name:"Sattu Paratha", ml:"सत्तू पराठा", cat:"Indian", serving:"1 paratha · 130 g", grams:130, kcal:260, p:9, c:36, f:9, fibre:7, sugar:1, sodium:520, tone:3, desc:"Bihar-UP paratha stuffed with roasted gram flour, onion and spices."},
  {id:"thekua", name:"Thekua", ml:"ठेकुआ", cat:"Indian", serving:"2 pieces · 50 g", grams:50, kcal:220, p:4, c:30, f:10, fibre:2, sugar:12, sodium:120, tone:3, desc:"Bihar’s wheat-jaggery cookies, Chhath festival’s crisp offering."},

  /* ── Around the world ──────────────────────────── */
  {id:"kotturoti", name:"Kottu Roti", ml:"කොත්තු රොටි", cat:"Indian", serving:"1 plate · 320 g", grams:320, kcal:560, p:22, c:62, f:22, fibre:5, sugar:6, sodium:1280, tone:2, desc:"Sri Lankan chopped roti stir-fried with chicken, egg and spices on a hot plate."},
  {id:"kokis", name:"Kokis", ml:"කොකිස්", cat:"Desserts", serving:"3 kokis · 60 g", grams:60, kcal:180, p:2, c:26, f:8, fibre:1, sugar:10, sodium:70, tone:3, desc:"Sri Lankan New Year ribbon cookies of rice flour and coconut milk, fried crisp."},
  {id:"thukpa", name:"Thukpa", ml:"ཐུག་པ།", cat:"Indian", serving:"1 bowl · 400 g", grams:400, kcal:380, p:16, c:52, f:11, fibre:6, sugar:5, sodium:1180, tone:4, desc:"Himalayan noodle soup with vegetables and ginger — Ladakh to Darjeeling warmth."},
  {id:"selroti", name:"Sel Roti", ml:"सेल रोटी", cat:"Indian", serving:"2 rotis · 90 g", grams:90, kcal:230, p:4, c:38, f:6, fibre:2, sugar:8, sodium:180, tone:3, desc:"Nepali rice-flour ring bread, sweet-edged and festive. Dashain morning food."},
  {id:"bhunakhichuri", name:"Bhuna Khichuri", ml:"খিচুড়ি", cat:"Indian", serving:"1 serving · 300 g", grams:300, kcal:480, p:14, c:62, f:18, fibre:6, sugar:4, sodium:920, tone:3, desc:"Bengali roasted-spice khichuri with moong dal, rich and monsoon-perfect."},
  {id:"chickenkarahi", name:"Chicken Karahi", ml:"چکن کڑاہی", cat:"Indian", serving:"1 serving · 240 g", grams:240, kcal:360, p:26, c:12, f:22, fibre:3, sugar:5, sodium:900, tone:2, desc:"Pakistani wok-tossed chicken with tomato, ginger and green chillies. Highway food, elevated."},
  {id:"seekhkebab", name:"Seekh Kebab", ml:"سیخ کباب", cat:"Indian", serving:"4 kebabs · 180 g", grams:180, kcal:340, p:24, c:8, f:23, fibre:2, sugar:2, sodium:980, tone:5, desc:"Minced-meat skewers grilled over charcoal, Mughlai street royalty."},
  {id:"haleem", name:"Chicken Haleem", ml:"حلیم", cat:"Indian", serving:"1 bowl · 250 g", grams:250, kcal:320, p:20, c:34, f:11, fibre:8, sugar:3, sodium:840, tone:3, desc:"Hyderabadi wheat, lentil and meat porridge pounded silky, Ramadan’s evening staple."},
  {id:"kabulipulao", name:"Kabuli Pulao", ml:"پلائو", cat:"Middle Eastern", serving:"1 plate · 320 g", grams:320, kcal:620, p:24, c:72, f:24, fibre:6, sugar:10, sodium:980, tone:3, desc:"Afghanistan’s national dish — spiced rice with lamb, carrots and raisins."},
  {id:"manti", name:"Manti", ml:"منتو", cat:"Middle Eastern", serving:"6 pieces · 240 g", grams:240, kcal:380, p:16, c:44, f:14, fibre:4, sugar:4, sodium:820, tone:4, desc:"Afghan steamed dumplings with lentil-meat filling and yogurt sauce."},
  {id:"nasilemak", name:"Nasi Lemak", ml:"Nasi Lemak", cat:"Thai", serving:"1 plate · 350 g", grams:350, kcal:650, p:20, c:72, f:28, fibre:6, sugar:6, sodium:1240, tone:1, desc:"Malaysia’s fragrant coconut rice with sambal, anchovies and egg. Breakfast of champions."},
  {id:"charkwayteow", name:"Char Kway Teow", ml:"炒粿条", cat:"Thai", serving:"1 plate · 320 g", grams:320, kcal:610, p:20, c:68, f:26, fibre:4, sugar:9, sodium:1420, tone:5, desc:"Penang’s smoky flat rice noodles with prawns, blood cockles and chives."},
  {id:"banhmi", name:"Banh Mi", ml:"Bánh mì", cat:"Thai", serving:"1 sandwich · 220 g", grams:220, kcal:420, p:18, c:46, f:17, fibre:5, sugar:7, sodium:1180, tone:3, desc:"Vietnamese baguette with grilled pork, pickled veg and coriander. Saigon’s sandwich."},
  {id:"adobochicken", name:"Chicken Adobo", ml:"Adobo", cat:"Thai", serving:"1 serving · 240 g", grams:240, kcal:360, p:26, c:10, f:22, fibre:2, sugar:4, sodium:1180, tone:5, desc:"Philippines’ soy-vinegar braised chicken — the unofficial national dish."},
  {id:"omurice", name:"Omurice", ml:"オムライス", cat:"Japanese", serving:"1 plate · 350 g", grams:350, kcal:580, p:18, c:68, f:22, fibre:4, sugar:10, sodium:1100, tone:3, desc:"Japanese omelette over ketchup fried rice, folded like a golden blanket."},
  {id:"takoyaki", name:"Takoyaki", ml:"たこ焼き", cat:"Japanese", serving:"6 balls · 180 g", grams:180, kcal:300, p:10, c:38, f:11, fibre:2, sugar:5, sodium:880, tone:5, desc:"Osaka octopus batter balls with bonito flakes and takoyaki sauce. Blazing hot, gone fast."},
  {id:"biangnoodles", name:"Biang Biang Noodles", ml:"biangbiang面", cat:"Chinese", serving:"1 serving · 340 g", grams:340, kcal:560, p:17, c:78, f:17, fibre:5, sugar:6, sodium:1320, tone:4, desc:"Shaanxi’s wide hand-pulled noodles with chilli oil and cumin lamb. Belt-width noodles."},
  {id:"ratatouille", name:"Ratatouille", ml:"Ratatouille", cat:"European", serving:"1 serving · 240 g", grams:240, kcal:180, p:4, c:22, f:9, fibre:6, sugar:9, sodium:520, tone:1, desc:"Provençal stewed vegetables in tomato — summer on the French Riviera."},
  {id:"bouillabaisse", name:"Bouillabaisse", ml:"Bouillabaisse", cat:"European", serving:"1 bowl · 350 ml", grams:350, kcal:310, p:22, c:20, f:14, fibre:3, sugar:6, sodium:1240, tone:2, desc:"Marseille saffron fish soup with rouille. France’s most storied stew."},
  {id:"croquemonsieur", name:"Croque Monsieur", ml:"Croque Monsieur", cat:"European", serving:"1 sandwich · 210 g", grams:210, kcal:520, p:22, c:38, f:30, fibre:2, sugar:4, sodium:1180, tone:3, desc:"Parisian ham-and-gruyère sandwich under béchamel, grilled golden."},
  {id:"bratwurst", name:"Bratwurst", ml:"Bratwurst", cat:"European", serving:"2 sausages · 170 g", grams:170, kcal:460, p:18, c:8, f:27, fibre:1, sugar:2, sodium:1180, tone:5, desc:"German grilled pork sausages with mustard. Beer-garden essentials."},
  {id:"cacioepepe", name:"Cacio e Pepe", ml:"Cacio e Pepe", cat:"Italian", serving:"1 serving · 300 g", grams:300, kcal:540, p:16, c:72, f:19, fibre:3, sugar:3, sodium:980, tone:3, desc:"Rome’s three-ingredient pasta: tonnarelli, pecorino and black pepper."},
  {id:"ossobuco", name:"Osso Buco", ml:"Osso Buco", cat:"European", serving:"1 serving · 280 g", grams:280, kcal:480, p:32, c:16, f:28, fibre:3, sugar:5, sodium:920, tone:5, desc:"Milanese braised veal shank in white wine and gremolata. Sunday-slow food."},
  {id:"beefwellington", name:"Beef Wellington", ml:"Wellington", cat:"European", serving:"1 slice · 200 g", grams:200, kcal:520, p:28, c:30, f:32, fibre:2, sugar:3, sodium:880, tone:5, desc:"Fillet wrapped in mushroom duxelles and puff pastry. Celebration centrepiece."},
  {id:"chickenfajitas", name:"Chicken Fajitas", ml:"Fajitas", cat:"Mexican", serving:"1 serving · 320 g", grams:320, kcal:480, p:28, c:44, f:19, fibre:6, sugar:6, sodium:1180, tone:2, desc:"Sizzling chicken strips with peppers and onions, tortillas on the side."},
  {id:"pupusas", name:"Pupusas", ml:"Pupusas", cat:"Mexican", serving:"2 pupusas · 180 g", grams:180, kcal:380, p:14, c:44, f:16, fibre:5, sugar:3, sodium:720, tone:3, desc:"Salvadoran stuffed corn cakes with curtido slaw. Street-food comfort."},
  {id:"feijoada", name:"Feijoada", ml:"Feijoada", cat:"American", serving:"1 serving · 320 g", grams:320, kcal:520, p:26, c:48, f:18, fibre:12, sugar:4, sodium:1360, tone:5, desc:"Brazilian black-bean stew with pork — slow, smoky, communal."},
  {id:"periperichicken", name:"Peri Peri Chicken", ml:"Peri Peri", cat:"African", serving:"1 serving · 220 g", grams:220, kcal:380, p:30, c:8, f:24, fibre:2, sugar:3, sodium:980, tone:2, desc:"Mozambique bird’s-eye chilli grilled chicken. Fiery and finger-licking."},
  {id:"bobotie", name:"Bobotie", ml:"Bobotie", cat:"African", serving:"1 serving · 260 g", grams:260, kcal:440, p:22, c:28, f:24, fibre:4, sugar:9, sodium:840, tone:3, desc:"South African spiced minced bake with golden egg topping and mild curry warmth."},
  {id:"egusisoup", name:"Egusi Soup", ml:"Egusi", cat:"African", serving:"1 bowl · 280 ml", grams:280, kcal:340, p:16, c:14, f:24, fibre:6, sugar:4, sodium:1080, tone:1, desc:"Nigerian melon-seed soup with greens and palm oil. Rich and stirring."},

  /* ── Biriyani — a plate for every region ─────────────────────────────── */
  {id:"thalasserybiri", name:"Thalassery Chicken Biriyani", ml:"തലശ്ശേരി ചിക്കൻ ബിരിയാണി", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:635, p:26, c:79, f:23, fibre:5, sugar:5, sodium:1180, tone:2, desc:"Kaima rice dum-cooked with chicken, fried shallots, mint and a whisper of Malabar spice. The pride of Thalassery."},
  {id:"kozhikodebeefbiri", name:"Kozhikode Beef Biriyani", ml:"കോഴിക്കോട് ബീഫ് ബിരിയാണി", cat:"Biriyani", serving:"1 plate · 330 g", grams:330, kcal:690, p:30, c:78, f:27, fibre:5, sugar:5, sodium:1280, tone:5, desc:"Slow-braised beef layered with fragrant kaima rice, caramelised onion and cashews."},
  {id:"hyderabadichickenbiri", name:"Hyderabadi Chicken Dum Biryani", ml:"హైదరాబాదీ చికెన్ బిర్యానీ", cat:"Biriyani", serving:"1 plate · 330 g", grams:330, kcal:670, p:29, c:80, f:25, fibre:4, sugar:4, sodium:1320, tone:2, desc:"Raw-marinated chicken and basmati sealed under dough and steamed on dum with saffron."},
  {id:"hyderabadimuttonbiri", name:"Hyderabadi Mutton Dum Biryani", ml:"హైదరాబాదీ మటన్ బిర్యానీ", cat:"Biriyani", serving:"1 plate · 340 g", grams:340, kcal:750, p:31, c:80, f:31, fibre:5, sugar:4, sodium:1380, tone:5, desc:"Tender mutton, saffron rice and fried onions — the full Hyderabadi dum treatment."},
  {id:"lucknowichickenbiri", name:"Lucknowi Chicken Biryani", ml:"लखनऊ चिकन बिरयानी", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:620, p:27, c:78, f:21, fibre:4, sugar:5, sodium:1150, tone:3, desc:"Awadhi-style yakhni biryani, gentle with whole spices, kewra and rose water."},
  {id:"kolkatachickenbiri", name:"Kolkata Chicken Biryani", ml:"কলকাতা চিকেন বিরিয়ানি", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:650, p:25, c:82, f:23, fibre:4, sugar:7, sodium:1120, tone:4, desc:"Fragrant rice with chicken, a whole potato and boiled egg — Kolkata's sweet, mild classic."},
  {id:"amburchickenbiri", name:"Ambur Chicken Biriyani", ml:"ஆம்பூர் சிக்கன் பிரியாணி", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:660, p:27, c:79, f:25, fibre:4, sugar:4, sodium:1260, tone:2, desc:"Seeraga samba rice cooked with chilli, mint and jeera in the Tamil Muslim style."},
  {id:"dindigulchickenbiri", name:"Dindigul Thalappakatti Biriyani", ml:"திண்டுக்கல் தலப்பாக்கட்டி பிரியாணி", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:665, p:26, c:80, f:25, fibre:4, sugar:4, sodium:1300, tone:2, desc:"Dindigul's famous seeraga samba biriyani — small-grain rice, fiery chilli and dalda-rich aroma."},
  {id:"donnechickenbiri", name:"Donne Chicken Biriyani", ml:"ದೋಣೆ ಚಿಕನ್ ಬಿರಿಯಾನಿ", cat:"Biriyani", serving:"1 plate · 300 g", grams:300, kcal:620, p:25, c:78, f:21, fibre:4, sugar:3, sodium:1180, tone:1, desc:"Bangalore-style biriyani served in a dried donne leaf cup, with a smoky, herby edge."},
  {id:"bhatkalichickenbiri", name:"Bhatkali Chicken Biriyani", ml:"भटकळ चिकन बिर्याणी", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:640, p:27, c:79, f:22, fibre:5, sugar:5, sodium:1240, tone:5, desc:"Coastal Karnataka Biriyani with short-grain rice, coconut, tamarind and a bright red masala."},
  {id:"memonmuttonbiri", name:"Memon Mutton Biryani", ml:"मेमन मटन बिरयानी", cat:"Biriyani", serving:"1 plate · 340 g", grams:340, kcal:730, p:30, c:82, f:29, fibre:5, sugar:5, sodium:1340, tone:5, desc:"Memon-style mutton biriyani with kewra, mint, green chilli and a generous hand with ghee."},
  {id:"paneerbiri", name:"Paneer Tikka Biryani", ml:"पनीर टिक्का बिरयानी", cat:"Biriyani", serving:"1 plate · 300 g", grams:300, kcal:590, p:19, c:78, f:20, fibre:5, sugar:5, sodium:1180, tone:1, desc:"Charred paneer tikka folded into basmati with caramelised onions and mint."},
  {id:"mushroombiri", name:"Mushroom Biryani", ml:"மஷ்ரூம் பிரியாணி", cat:"Biriyani", serving:"1 plate · 300 g", grams:300, kcal:540, p:12, c:82, f:16, fibre:6, sugar:5, sodium:1100, tone:4, desc:"Earthy mushrooms and basmati layered with fried onions, mint and garam masala."},
  {id:"soyabiri", name:"Soya Chunks Biryani", ml:"सोया बिरयानी", cat:"Biriyani", serving:"1 plate · 300 g", grams:300, kcal:560, p:22, c:78, f:16, fibre:8, sugar:5, sodium:1150, tone:3, desc:"Protein-rich soya chunks simmered in biriyani masala and layered through fragrant rice."},
  {id:"kathalbiri", name:"Kathal Biryani", ml:"कटहल बिरयानी", cat:"Biriyani", serving:"1 plate · 310 g", grams:310, kcal:580, p:10, c:84, f:19, fibre:8, sugar:5, sodium:1120, tone:3, desc:"Raw jackfruit cooked like meat in a spiced masala, then layered with basmati and fried onions."},
  {id:"prawnbiri", name:"Prawn Biryani", ml:"ചെമ്മീൻ ബിരിയാണി", cat:"Biriyani", serving:"1 plate · 310 g", grams:310, kcal:610, p:26, c:78, f:20, fibre:4, sugar:4, sodium:1260, tone:5, desc:"Coastal prawn biriyani with coconut, curry leaves and a squeeze of lime."},
  {id:"fishbiri", name:"Fish Biryani", ml:"മീൻ ബിരിയാണി", cat:"Biriyani", serving:"1 plate · 310 g", grams:310, kcal:600, p:26, c:77, f:19, fibre:4, sugar:4, sodium:1220, tone:5, desc:"Seer fish or kingfish pieces in a green masala, steamed with rice and herbs."},
  {id:"keemabiri", name:"Chicken Keema Biryani", ml:"कीमा बिरयानी", cat:"Biriyani", serving:"1 plate · 300 g", grams:300, kcal:620, p:25, c:76, f:22, fibre:4, sugar:4, sodium:1220, tone:5, desc:"Minced chicken keema cooked down with biriyani spices and folded through basmati."},
  {id:"kadaibiri", name:"Kada Biriyani (Quail)", ml:"കാട ബിരിയാണി", cat:"Biriyani", serving:"1 plate · 300 g", grams:300, kcal:600, p:28, c:75, f:21, fibre:4, sugar:4, sodium:1200, tone:2, desc:"Quail simmered in a peppery Malabar masala and dum-cooked with kaima rice."},
  {id:"chicken65biri", name:"Chicken 65 Biryani", ml:"சிக்கன் 65 பிரியாணி", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:680, p:27, c:80, f:26, fibre:4, sugar:5, sodium:1380, tone:2, desc:"Crisp Chicken 65 tossed through spicy basmati — two favourites in one plate."},
  {id:"bombaybiri", name:"Bombay Biryani", ml:"बॉम्बे बिरयानी", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:610, p:18, c:84, f:21, fibre:6, sugar:7, sodium:1180, tone:1, desc:"Mumbai-style layered biriyani with vegetables, potato, fried onions and a tangy tomato masala."},

  /* ── Arabic & Malabar-Arabic ─────────────────────────────── */
  {id:"chickenmandhi", name:"Chicken Mandhi", ml:"مندي دجاج", cat:"Arabic", serving:"1 plate · 420 g", grams:420, kcal:735, p:36, c:86, f:26, fibre:4, sugar:5, sodium:1520, tone:1, desc:"Yemeni-style smoked rice with fall-off-the-bone chicken, kubboos and tomato chutney."},
  {id:"muttonmandhi", name:"Mutton Mandhi", ml:"مندي لحم", cat:"Arabic", serving:"1 plate · 450 g", grams:450, kcal:835, p:38, c:86, f:34, fibre:5, sugar:5, sodium:1620, tone:5, desc:"Slow-cooked mutton buried in a pit-smoked rice pot with toasted nuts and raisins."},
  {id:"beefmandhi", name:"Beef Mandhi", ml:"مندي لحم بقر", cat:"Arabic", serving:"1 plate · 430 g", grams:430, kcal:790, p:37, c:86, f:31, fibre:5, sugar:5, sodium:1580, tone:2, desc:"Peppery beef mandhi with long-grain rice, fried onions and smoky tomato chutney."},
  {id:"fishmandhi", name:"Fish Mandhi", ml:"مندي سمك", cat:"Arabic", serving:"1 plate · 400 g", grams:400, kcal:640, p:32, c:84, f:18, fibre:4, sugar:4, sodium:1380, tone:4, desc:"Spiced grilled fish over mandhi rice with lemon, coriander and coconut chutney."},
  {id:"chickenmadhoodh", name:"Chicken Madhoodh", ml:"مطبوخ دجاج", cat:"Arabic", serving:"1 plate · 380 g", grams:380, kcal:690, p:34, c:82, f:23, fibre:4, sugar:6, sodium:1420, tone:1, desc:"Kerala-Arabic pressure-cooked mandhi: chicken, rice, tomato, za'atar and Arabic spices steamed together in one sealed pot."},
  {id:"beefmadhoodh", name:"Beef Madhoodh", ml:"مطبوخ لحم بقر", cat:"Arabic", serving:"1 plate · 400 g", grams:400, kcal:750, p:36, c:82, f:28, fibre:5, sugar:6, sodium:1480, tone:2, desc:"Beef and long-grain rice pressure-steamed with onion, tomato and warm Arabic spices."},
  {id:"muttonmadhoodh", name:"Mutton Madhoodh", ml:"مطبوخ غنم", cat:"Arabic", serving:"1 plate · 420 g", grams:420, kcal:790, p:36, c:82, f:32, fibre:5, sugar:6, sodium:1520, tone:5, desc:"Tender mutton madhoodh — the slowest of the sealed-pot rice dishes, deep with spice."},
  {id:"chickenmadfoon", name:"Chicken Madfoon", ml:"مدفون دجاج", cat:"Arabic", serving:"1 plate · 400 g", grams:400, kcal:700, p:34, c:84, f:24, fibre:4, sugar:5, sodium:1450, tone:1, desc:"Buried rice pot with slow-steamed chicken, potato, raisins and toasted cashews."},
  {id:"muttonmadfoon", name:"Mutton Madfoon", ml:"مدفون لحم", cat:"Arabic", serving:"1 plate · 420 g", grams:420, kcal:790, p:36, c:84, f:31, fibre:5, sugar:5, sodium:1520, tone:5, desc:"Mutton sealed under spiced rice and baked slow until every grain tastes of the broth."},
  {id:"chickenmadhbi", name:"Chicken Madhbi", ml:"مضبي دجاج", cat:"Arabic", serving:"1 plate · 400 g", grams:400, kcal:650, p:35, c:80, f:20, fibre:4, sugar:4, sodium:1360, tone:3, desc:"Flame-grilled chicken with charred skin served over mandhi rice and chutney."},
  {id:"muttonmadhbi", name:"Mutton Madhbi", ml:"مضبي لحم", cat:"Arabic", serving:"1 plate · 420 g", grams:420, kcal:730, p:35, c:80, f:27, fibre:4, sugar:4, sodium:1420, tone:5, desc:"Charcoal-grilled mutton pieces over smoky rice with grilled tomato and onion."},
  {id:"chickenkabsa", name:"Chicken Kabsa", ml:"كبسة دجاج", cat:"Arabic", serving:"1 plate · 400 g", grams:400, kcal:680, p:32, c:84, f:23, fibre:4, sugar:5, sodium:1420, tone:2, desc:"Saudi-style spiced rice with chicken, dried lime, cinnamon and toasted almonds."},
  {id:"muttonkabsa", name:"Mutton Kabsa", ml:"كبسة لحم", cat:"Arabic", serving:"1 plate · 420 g", grams:420, kcal:770, p:34, c:84, f:30, fibre:5, sugar:5, sodium:1500, tone:5, desc:"Kabsa rice cooked in mutton stock with loomi, cardamom and caramelised onion."},
  {id:"chickenmaqluba", name:"Chicken Maqluba", ml:"مقلوبة دجاج", cat:"Arabic", serving:"1 plate · 380 g", grams:380, kcal:575, p:28, c:66, f:20, fibre:5, sugar:6, sodium:1240, tone:3, desc:"Upside-down pot of rice, chicken, fried eggplant and cauliflower — flip, then share."},
  {id:"prawnmachboos", name:"Prawn Machboos", ml:"مجبوس ربيان", cat:"Arabic", serving:"1 plate · 380 g", grams:380, kcal:595, p:28, c:78, f:18, fibre:4, sugar:5, sodium:1380, tone:4, desc:"Gulf-style prawn rice with baharat, dried lime, tomato and fresh coriander."},
  {id:"chickenharees", name:"Chicken Harees", ml:"هريس دجاج", cat:"Arabic", serving:"1 bowl · 300 g", grams:300, kcal:355, p:24, c:40, f:10, fibre:4, sugar:2, sodium:820, tone:4, desc:"Slow-cooked wheat and shredded chicken porridge with ghee — soothing Ramadan fare."},
  {id:"lambshareed", name:"Lamb Thareed", ml:"ثريد لحم", cat:"Arabic", serving:"1 bowl · 350 g", grams:350, kcal:485, p:24, c:46, f:23, fibre:6, sugar:6, sodium:1100, tone:3, desc:"Lamb and vegetable stew ladled over crisp regag bread — Arabian comfort food."},
  {id:"chickensaloona", name:"Chicken Saloona", ml:"صالونة دجاج", cat:"Arabic", serving:"1 bowl · 320 g", grams:320, kcal:315, p:26, c:16, f:16, fibre:4, sugar:6, sodium:980, tone:2, desc:"Lightly spiced Gulf chicken stew with tomato, zucchini, carrot and potato."},
  {id:"kubboos", name:"Kubboos (Arabic Flatbread)", ml:"خبز عربي", cat:"Arabic", serving:"1 piece · 90 g", grams:90, kcal:250, p:8, c:48, f:3, fibre:2, sugar:2, sodium:480, tone:4, desc:"Soft, puffed Arabic khubz baked fresh — the scoop for every mandhi and curry."},
  {id:"alfaham", name:"Chicken Al Faham", ml:"دجاج الفحم", cat:"Arabic", serving:"Half chicken · 350 g", grams:350, kcal:625, p:46, c:10, f:43, fibre:2, sugar:4, sodium:1280, tone:3, desc:"Charcoal-grilled chicken in Arabian spice, served with garlic mayo, kubboos and salad."},
  {id:"pepperalfaham", name:"Pepper Al Faham Chicken", ml:"فلفل دجاج الفحم", cat:"Arabic", serving:"Half chicken · 350 g", grams:350, kcal:635, p:46, c:12, f:43, fibre:3, sugar:4, sodium:1380, tone:2, desc:"Kerala-Arabic charcoal chicken rubbed with crushed black pepper and curry-leaf butter."},
  {id:"tawouk", name:"Chicken Tawouk Skewers", ml:"شيش طاووق", cat:"Arabic", serving:"2 skewers · 200 g", grams:200, kcal:330, p:38, c:6, f:16, fibre:1, sugar:2, sodium:720, tone:3, desc:"Yogurt-and-lemon marinated chicken skewers, grilled over charcoal until juicy."},
  {id:"koftakebab", name:"Mutton Kofta Kebab", ml:"كفتة مشوية", cat:"Arabic", serving:"3 skewers · 180 g", grams:180, kcal:390, p:26, c:8, f:27, fibre:2, sugar:2, sodium:820, tone:5, desc:"Minced mutton with parsley, onion and warm spices, grilled on skewers."},
  {id:"moutabel", name:"Moutabel (Baba Ganoush)", ml:"متبل", cat:"Arabic", serving:"1 bowl · 150 g", grams:150, kcal:210, p:4, c:12, f:17, fibre:5, sugar:6, sodium:520, tone:4, desc:"Smoky roasted eggplant whipped with tahini, lemon and olive oil."},
  {id:"muhammara", name:"Muhammara", ml:"محمرة", cat:"Arabic", serving:"1 bowl · 120 g", grams:120, kcal:235, p:4, c:16, f:17, fibre:4, sugar:8, sodium:560, tone:2, desc:"Aleppo pepper and walnut dip with pomegranate molasses and cumin."},
  {id:"warakenab", name:"Stuffed Grape Leaves (Warak Enab)", ml:"ورق عنب", cat:"Arabic", serving:"6 pieces · 180 g", grams:180, kcal:255, p:5, c:32, f:12, fibre:4, sugar:4, sodium:760, tone:1, desc:"Grape leaves rolled around herbed rice, tomato and olive oil, simmered in lemon."},
  {id:"kibbeh", name:"Fried Kibbeh", ml:"كبة مقلية", cat:"Arabic", serving:"3 pieces · 150 g", grams:150, kcal:335, p:17, c:24, f:18, fibre:3, sugar:2, sodium:680, tone:5, desc:"Bulghur wheat shells stuffed with spiced minced meat and pine nuts, fried golden."},
  {id:"sambousek", name:"Cheese Sambousek", ml:"سمبوسك جبنة", cat:"Arabic", serving:"3 pieces · 150 g", grams:150, kcal:355, p:12, c:34, f:19, fibre:2, sugar:3, sodium:720, tone:1, desc:"Crisp folded pastries filled with feta-style cheese and parsley."},
  {id:"cheesemanakish", name:"Cheese Manakish", ml:"مناقيش جبنة", cat:"Arabic", serving:"1 flatbread · 180 g", grams:180, kcal:435, p:17, c:50, f:19, fibre:3, sugar:3, sodium:880, tone:4, desc:"Baked flatbread with akkawi-style cheese and a drizzle of olive oil."},
  {id:"zaatarmanakish", name:"Za'atar Manakish", ml:"مناقيش زعتر", cat:"Arabic", serving:"1 flatbread · 170 g", grams:170, kcal:380, p:8, c:52, f:15, fibre:4, sugar:2, sodium:760, tone:1, desc:"Thyme-sesame za'atar and olive oil baked onto soft dough — the Lebanese breakfast."},
  {id:"foulmedames", name:"Foul Medames", ml:"فول مدمس", cat:"Arabic", serving:"1 bowl · 260 g", grams:260, kcal:275, p:15, c:38, f:8, fibre:12, sugar:4, sodium:740, tone:3, desc:"Slow-cooked fava beans with cumin, lemon, garlic and olive oil."},
  {id:"arabicshawarmaplate", name:"Arabic Shawarma Plate", ml:"صحن شاورما", cat:"Arabic", serving:"1 plate · 380 g", grams:380, kcal:675, p:32, c:58, f:34, fibre:4, sugar:6, sodium:1420, tone:3, desc:"Shredded chicken shawarma with kubboos, garlic toum, pickles and fries."},
  {id:"basbousa", name:"Basbousa", ml:"بسبوسة", cat:"Arabic", serving:"1 square · 80 g", grams:80, kcal:255, p:3, c:40, f:9, fibre:1, sugar:24, sodium:90, tone:3, desc:"Semolina syrup cake with coconut and a blanched almond on top."},
  {id:"ummali", name:"Umm Ali", ml:"أم علي", cat:"Arabic", serving:"1 bowl · 220 g", grams:220, kcal:365, p:8, c:46, f:17, fibre:2, sugar:28, sodium:210, tone:4, desc:"Egyptian bread pudding baked with milk, cream, nuts and raisins."},
  {id:"luqaimat", name:"Luqaimat", ml:"لقيمات", cat:"Arabic", serving:"5 pieces · 100 g", grams:100, kcal:275, p:3, c:42, f:10, fibre:1, sugar:22, sodium:80, tone:3, desc:"Crisp golden dumplings drizzled with date syrup and sesame — Ramadan iftar sweet."},
  {id:"mahalabia", name:"Mahalabia", ml:"مهلبية", cat:"Arabic", serving:"1 bowl · 180 g", grams:180, kcal:185, p:5, c:30, f:5, fibre:0, sugar:22, sodium:95, tone:4, desc:"Silky milk pudding scented with rose water and orange blossom, topped with pistachio."},

  /* ── Kerala breakfast — more mornings ─────────────────────────────── */
  {id:"avilnanachath", name:"Avil Nanachath", ml:"അവൽ നനച്ചത്", cat:"Breakfast", serving:"1 bowl · 180 g", grams:180, kcal:235, p:4, c:38, f:7, fibre:3, sugar:14, sodium:90, tone:4, desc:"Flattened rice soaked soft with coconut milk, banana, jaggery and cardamom — Kerala's no-cook breakfast."},
  {id:"cherupayarcurry", name:"Cherupayar Curry (Green Gram)", ml:"ചെറുപയർ കറി", cat:"Breakfast", serving:"1 serving · 180 g", grams:180, kcal:185, p:8, c:25, f:6, fibre:7, sugar:3, sodium:340, tone:0, desc:"Green gram simmered in roasted coconut gravy — puttu and appam's other best friend."},
  {id:"ravaputtu", name:"Rava Puttu", ml:"റവ പുട്ട്", cat:"Breakfast", serving:"1 puttu · 100 g", grams:100, kcal:185, p:4, c:33, f:4, fibre:2, sugar:2, sodium:90, tone:4, desc:"Semolina and coconut steamed in a puttu kutti — quicker, nuttier, lovely with banana."},
  {id:"chembaputtu", name:"Chemba Puttu", ml:"ചെമ്പ പുട്ട്", cat:"Breakfast", serving:"1 puttu · 100 g", grams:100, kcal:175, p:4, c:33, f:3, fibre:3, sugar:1, sodium:80, tone:1, desc:"Red rice puttu with layers of fresh coconut. Earthy, wholesome and proper nadan."},
  {id:"kallappam", name:"Kallappam", ml:"കല്ലപ്പം", cat:"Breakfast", serving:"2 pieces · 120 g", grams:120, kcal:225, p:4, c:40, f:5, fibre:2, sugar:3, sodium:160, tone:4, desc:"Soft fermented appam with coconut, cumin and shallots, cooked on a kallu."},
  {id:"eggstew", name:"Egg Stew", ml:"മുട്ട സ്റ്റ്യൂ", cat:"Breakfast", serving:"1 bowl · 200 g", grams:200, kcal:180, p:10, c:9, f:12, fibre:2, sugar:3, sodium:420, tone:3, desc:"Boiled eggs in a mild coconut-milk stew with potato, cinnamon and curry leaves."},
  {id:"pazhankanji", name:"Pazhankanji (Fermented Rice Porridge)", ml:"പഴങ്കഞ്ഞി", cat:"Breakfast", serving:"1 bowl · 300 g", grams:300, kcal:175, p:4, c:38, f:1, fibre:1, sugar:1, sodium:160, tone:4, desc:"Overnight rice porridge with curd, shallots and pickle — Kerala's original summer coolant."},
  {id:"kappakanji", name:"Kappa Kanji", ml:"കപ്പ കഞ്ഞി", cat:"Breakfast", serving:"1 bowl · 250 g", grams:250, kcal:195, p:2, c:44, f:1, fibre:3, sugar:1, sodium:110, tone:4, desc:"Tapioca porridge tempered with cumin and curry leaves — warming, simple village breakfast."},

  /* ── Kerala lunch & sadhya — more plates ─────────────────────────────── */
  {id:"chakkakurumangacurry", name:"Chakkakuru Manga Curry", ml:"ചക്കക്കുരു മാങ്ങാക്കറി", cat:"Lunch", serving:"1 serving · 180 g", grams:180, kcal:165, p:5, c:17, f:9, fibre:5, sugar:4, sodium:360, tone:1, desc:"Jackfruit seeds and raw mango simmered in a tangy coconut gravy."},
  {id:"chakkakurumezhukku", name:"Chakkakuru Mezhukkupuratti", ml:"ചക്കക്കുരു മെഴുക്കുപുരട്ടി", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:185, p:6, c:20, f:9, fibre:5, sugar:3, sodium:350, tone:3, desc:"Jackfruit seeds stir-fried with shallots, chilli and curry leaves until nutty and crisp."},
  {id:"payarthoran", name:"Payar Thoran (Long Beans)", ml:"പയർ തോരൻ", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:85, p:3, c:9, f:4, fibre:4, sugar:2, sodium:250, tone:1, desc:"Long beans chopped fine and tossed with coconut, turmeric and mustard."},
  {id:"kovakkathoran", name:"Kovakka Thoran (Ivy Gourd)", ml:"കോവക്ക തോരൻ", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:80, p:2, c:8, f:5, fibre:3, sugar:2, sodium:240, tone:1, desc:"Ivy gourd cooked down with grated coconut and a crackle of mustard seeds."},
  {id:"vazhapindithoran", name:"Vazhapindi Thoran (Banana Stem)", ml:"വാഴപ്പിണ്ടി തോരൻ", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:85, p:2, c:11, f:4, fibre:5, sugar:2, sodium:250, tone:1, desc:"Banana stem, coconut and green chilli stir-fried — cooling, fibrous, deeply Kerala."},
  {id:"koorkamezhukku", name:"Koorka Mezhukkupuratti", ml:"കൂർക്ക മെഴുക്കുപുരട്ടി", cat:"Lunch", serving:"1 serving · 140 g", grams:140, kcal:155, p:3, c:23, f:6, fibre:4, sugar:2, sodium:330, tone:3, desc:"Chinese potato roasted with shallots, pepper and curry leaves. A monsoon favourite."},
  {id:"potatomezhukku", name:"Urulakizhangu Mezhukkupuratti", ml:"ഉരുളക്കിഴങ്ങ് മെഴുക്കുപുരട്ടി", cat:"Lunch", serving:"1 serving · 140 g", grams:140, kcal:150, p:2, c:23, f:6, fibre:2, sugar:1, sodium:320, tone:3, desc:"Potato wedges pan-roasted with onion, turmeric, chilli and curry leaves."},
  {id:"ullitheeyal", name:"Ulli Theeyal", ml:"ഉള്ളി തീയൽ", cat:"Lunch", serving:"1 serving · 100 g", grams:100, kcal:125, p:2, c:11, f:8, fibre:3, sugar:4, sodium:380, tone:5, desc:"Shallots in a dark roasted-coconut and tamarind gravy. Sharp, smoky, unforgettable."},
  {id:"pavakkatheeyal", name:"Pavakka Theeyal", ml:"പാവക്ക തീയൽ", cat:"Lunch", serving:"1 serving · 130 g", grams:130, kcal:120, p:2, c:11, f:8, fibre:4, sugar:3, sodium:380, tone:1, desc:"Bitter gourd slices in a roasted coconut theeyal — bitterness mellowed by jaggery and tamarind."},
  {id:"pineapplepachadi", name:"Pineapple Pachadi", ml:"കൈതച്ചക്ക പച്ചടി", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:105, p:2, c:15, f:5, fibre:2, sugar:10, sodium:240, tone:3, desc:"Sweet-tart pineapple in coconut-curd gravy with mustard and curry leaves."},
  {id:"mangapachadi", name:"Manga Pachadi", ml:"മാങ്ങ പച്ചടി", cat:"Lunch", serving:"1 serving · 100 g", grams:100, kcal:95, p:1, c:13, f:4, fibre:2, sugar:8, sodium:250, tone:3, desc:"Raw mango simmered with jaggery, chilli and coconut — the sadhya sweet-sour note."},
  {id:"narangacurry", name:"Naranga Curry (Citron)", ml:"നാരങ്ങക്കറി", cat:"Lunch", serving:"1 serving · 80 g", grams:80, kcal:85, p:1, c:11, f:4, fibre:2, sugar:5, sodium:420, tone:3, desc:"Wild citron cooked soft in a spiced coconut gravy — a rare sadhya gem."},
  {id:"puliinji", name:"Puli Inji", ml:"പുളിയിഞ്ചി", cat:"Lunch", serving:"2 tbsp · 40 g", grams:40, kcal:75, p:1, c:11, f:3, fibre:1, sugar:8, sodium:380, tone:2, desc:"Ginger, green chilli, tamarind and jaggery cooked into a sticky relish. Sadhya in a spoon."},
  {id:"kadukumanga", name:"Kaduku Manga (Mango Pickle)", ml:"കടുമാങ്ങ", cat:"Lunch", serving:"1 tbsp · 20 g", grams:20, kcal:35, p:0, c:3, f:2, fibre:1, sugar:1, sodium:520, tone:3, desc:"Raw mango pieces cured with mustard, chilli and gingelly oil. Fiery Kerala pickle."},
  {id:"ullichammanthi", name:"Ulli Chammanthi", ml:"ഉള്ളി ചമ്മന്തി", cat:"Lunch", serving:"2 tbsp · 50 g", grams:50, kcal:70, p:1, c:4, f:6, fibre:1, sugar:1, sodium:260, tone:5, desc:"Shallots, coconut, chilli and tamarind pounded together — kappa and kanji's soulmate."},
  {id:"mangachammanthi", name:"Manga Chammanthi", ml:"മാങ്ങ ചമ്മന്തി", cat:"Lunch", serving:"2 tbsp · 50 g", grams:50, kcal:60, p:1, c:4, f:5, fibre:1, sugar:1, sodium:240, tone:3, desc:"Raw mango, coconut and green chilli chutney — sour, fresh and ready in five minutes."},
  {id:"chammanthipodi", name:"Chammanthi Podi", ml:"ചമ്മന്തിപ്പൊടി", cat:"Lunch", serving:"1 tbsp · 15 g", grams:15, kcal:55, p:1, c:3, f:4, fibre:1, sugar:1, sodium:220, tone:5, desc:"Dry roasted coconut, urad dal and chilli powder. Mix with oil for instant chammanthi."},
  {id:"kumbalangacurry", name:"Kumbalanga Curry (Ash Gourd)", ml:"കുമ്പളങ്ങ കറി", cat:"Lunch", serving:"1 serving · 150 g", grams:150, kcal:95, p:2, c:9, f:6, fibre:3, sugar:3, sodium:320, tone:4, desc:"Ash gourd simmered in coconut milk with cumin and green chilli. Gentle and cooling."},

  /* ── Kerala dinner — more evenings ─────────────────────────────── */
  {id:"kozhipidi", name:"Kozhi Pidi (Chicken Pidi)", ml:"കോഴി പിടി", cat:"Dinner", serving:"1 bowl · 300 g", grams:300, kcal:465, p:27, c:50, f:18, fibre:3, sugar:4, sodium:920, tone:2, desc:"Malabar rice dumplings bathed in a spiced chicken curry — soft, saucy comfort."},
  {id:"keralachickenfry", name:"Nadan Kozhi Porichathu", ml:"നാടൻ കോഴി പൊരിച്ചത്", cat:"Dinner", serving:"1 serving · 180 g", grams:180, kcal:315, p:27, c:7, f:20, fibre:2, sugar:2, sodium:620, tone:2, desc:"Kerala country chicken marinated with pepper, turmeric and curry leaves, pan-fried crisp."},
  {id:"muttonkorma", name:"Mutton Kurma", ml:"മട്ടൻ കുറുമ", cat:"Dinner", serving:"1 serving · 180 g", grams:180, kcal:295, p:23, c:9, f:19, fibre:2, sugar:4, sodium:560, tone:5, desc:"Slow-cooked mutton in a coconut, cashew and yogurt kurma. Pathiri and porotta's partner."},
  {id:"beefkurma", name:"Beef Kurma", ml:"ബീഫ് കുറുമ", cat:"Dinner", serving:"1 serving · 180 g", grams:180, kcal:285, p:24, c:9, f:17, fibre:2, sugar:4, sodium:560, tone:5, desc:"Tender beef in a fragrant coconut-cashew kurma with whole spices."},
  {id:"chickenmappas", name:"Chicken Mappas", ml:"ചിക്കൻ മാപ്പാസ്", cat:"Dinner", serving:"1 serving · 200 g", grams:200, kcal:270, p:24, c:9, f:15, fibre:2, sugar:4, sodium:540, tone:2, desc:"Kerala chicken stewed in coconut milk with tomato, ginger and curry leaves. Appam ready."},
  {id:"beefmappas", name:"Beef Mappas", ml:"ബീഫ് മാപ്പാസ്", cat:"Dinner", serving:"1 serving · 200 g", grams:200, kcal:285, p:25, c:9, f:16, fibre:2, sugar:4, sodium:560, tone:5, desc:"Beef simmered in a creamy coconut-milk mappas masala with a hint of vinegar."},
  {id:"fishmappas", name:"Fish Mappas", ml:"മീൻ മാപ്പാസ്", cat:"Dinner", serving:"1 serving · 200 g", grams:200, kcal:235, p:20, c:9, f:13, fibre:2, sugar:3, sodium:540, tone:4, desc:"Fish steaks in a gentle coconut-milk curry with tomato, ginger and green chilli."},
  {id:"eggmasala", name:"Kerala Egg Masala", ml:"മുട്ട മസാല", cat:"Dinner", serving:"1 serving · 200 g", grams:200, kcal:210, p:11, c:10, f:14, fibre:2, sugar:4, sodium:520, tone:3, desc:"Boiled eggs in a thick onion-tomato masala with coconut milk and pepper. Pathiri's favourite."},

  /* ── Kerala snacks, bakery & tea-time ─────────────────────────────── */
  {id:"sukhiyan", name:"Sukhiyan", ml:"സുഖിയൻ", cat:"Snacks", serving:"2 pieces · 120 g", grams:120, kcal:255, p:7, c:42, f:7, fibre:4, sugar:16, sodium:80, tone:1, desc:"Green gram and jaggery filling wrapped in a crisp maida shell. Crisp, sweet, tea-time gold."},
  {id:"pazhambonda", name:"Pazham Bonda (Banana Bonda)", ml:"പഴം ബോണ്ട", cat:"Snacks", serving:"2 pieces · 120 g", grams:120, kcal:235, p:3, c:38, f:8, fibre:3, sugar:14, sodium:90, tone:3, desc:"Ripe banana and coconut filling in a golden batter shell. A Malabar bakery favourite."},
  {id:"chilibajji", name:"Mulaku Bajji (Chilli Bajji)", ml:"മുളക് ബജ്ജി", cat:"Snacks", serving:"2 pieces · 110 g", grams:110, kcal:195, p:4, c:21, f:11, fibre:3, sugar:3, sodium:360, tone:2, desc:"Long green chillies dipped in spiced besan batter and fried crisp. Tea-stall classic."},
  {id:"vazhakkabajji", name:"Vazhakkai Bajji", ml:"വാഴക്ക ബജ്ജി", cat:"Snacks", serving:"2 pieces · 120 g", grams:120, kcal:205, p:3, c:25, f:11, fibre:4, sugar:3, sodium:350, tone:3, desc:"Raw banana slices in turmeric-besan batter, fried golden. Rainy-day nostalgia."},
  {id:"ullivada", name:"Ulli Vada", ml:"ഉള്ളിവട", cat:"Snacks", serving:"2 pieces · 100 g", grams:100, kcal:205, p:4, c:22, f:11, fibre:3, sugar:3, sodium:380, tone:2, desc:"Onion fritters bound with gram flour and curry leaves, crisp at the edges."},
  {id:"muttaBonda", name:"Egg Bonda", ml:"മുട്ട ബോണ്ട", cat:"Snacks", serving:"2 pieces · 140 g", grams:140, kcal:275, p:8, c:26, f:15, fibre:2, sugar:3, sodium:420, tone:3, desc:"Boiled egg halves in a spiced potato jacket, batter-fried and served with chutney."},
  {id:"avilvilayichathu", name:"Aval Vilayichathu", ml:"അവൽ വിളയിച്ചത്", cat:"Snacks", serving:"1 serving · 60 g", grams:60, kcal:225, p:3, c:36, f:8, fibre:3, sugar:15, sodium:60, tone:3, desc:"Sweet beaten rice tossed with jaggery, coconut and ghee — a temple-prasadam treat."},
  {id:"avalosepodi", name:"Avalose Podi", ml:"അവലോസ് പൊടി", cat:"Snacks", serving:"3 tbsp · 45 g", grams:45, kcal:185, p:3, c:24, f:9, fibre:2, sugar:3, sodium:70, tone:3, desc:"Roasted rice flour and coconut powder with cardamom. Mix with banana and ghee."},
  {id:"ellunda", name:"Ellunda (Sesame Ball)", ml:"എള്ളുണ്ട", cat:"Snacks", serving:"2 pieces · 40 g", grams:40, kcal:175, p:4, c:16, f:11, fibre:3, sugar:10, sodium:45, tone:5, desc:"Sesame seeds and jaggery rolled into dense sweet balls — energy in two bites."},
  {id:"cutletveg", name:"Vegetable Cutlet", ml:"വെജിറ്റബിൾ കട്ട്ലറ്റ്", cat:"Snacks", serving:"2 pieces · 120 g", grams:120, kcal:235, p:5, c:28, f:12, fibre:4, sugar:3, sodium:420, tone:1, desc:"Spiced mixed vegetables and potato crumbed and shallow-fried until crisp."},
  {id:"chickencutlet", name:"Chicken Cutlet", ml:"ചിക്കൻ കട്ട്ലറ്റ്", cat:"Snacks", serving:"2 pieces · 130 g", grams:130, kcal:275, p:16, c:24, f:13, fibre:2, sugar:3, sodium:480, tone:2, desc:"Shredded chicken, potato and pepper shaped into patties and crumb-fried."},
  {id:"beefcutlet", name:"Beef Cutlet", ml:"ബീഫ് കട്ട്ലറ്റ്", cat:"Snacks", serving:"2 pieces · 130 g", grams:130, kcal:290, p:17, c:23, f:15, fibre:2, sugar:3, sodium:500, tone:5, desc:"Minced beef cooked with masala, bound with potato and fried in a crisp crumb coat."},
  {id:"fishcutlet", name:"Fish Cutlet", ml:"ഫിഷ് കട്ട്ലറ്റ്", cat:"Snacks", serving:"2 pieces · 130 g", grams:130, kcal:265, p:16, c:23, f:12, fibre:2, sugar:3, sodium:480, tone:4, desc:"Flaked fish with onion, ginger and curry leaves, crumbed and fried golden."},
  {id:"eggpuff", name:"Egg Puff", ml:"എഗ്ഗ് പഫ്", cat:"Snacks", serving:"1 piece · 90 g", grams:90, kcal:255, p:8, c:24, f:14, fibre:1, sugar:2, sodium:420, tone:3, desc:"Flaky puff pastry around a masala egg filling — the bakery shelf hero."},
  {id:"chickenpuff", name:"Chicken Puff", ml:"ചിക്കൻ പഫ്", cat:"Snacks", serving:"1 piece · 95 g", grams:95, kcal:275, p:11, c:24, f:15, fibre:1, sugar:2, sodium:460, tone:3, desc:"Crisp laminated pastry filled with pepper chicken masala."},
  {id:"vegpuff", name:"Veg Puff", ml:"വെജ് പഫ്", cat:"Snacks", serving:"1 piece · 90 g", grams:90, kcal:245, p:5, c:27, f:13, fibre:3, sugar:3, sodium:420, tone:1, desc:"Spiced potato and pea filling sealed in flaky puff pastry."},
  {id:"kappavada", name:"Kappa Vada", ml:"കപ്പ വട", cat:"Snacks", serving:"2 pieces · 110 g", grams:110, kcal:235, p:2, c:32, f:11, fibre:3, sugar:2, sodium:360, tone:3, desc:"Mashed tapioca and onion fritters with curry leaves — crisp outside, pillowy inside."},
  {id:"kalthappam", name:"Kalthappam", ml:"കൽത്താപ്പം", cat:"Snacks", serving:"1 slice · 100 g", grams:100, kcal:195, p:3, c:34, f:5, fibre:2, sugar:15, sodium:70, tone:3, desc:"Malabar rice-jaggery cake cooked in an iron kal, with coconut and cardamom."},

  /* ── Kerala drinks & coolers ─────────────────────────────── */
  {id:"sambaram", name:"Sambaram (Spiced Buttermilk)", ml:"സംഭാരം", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:55, p:3, c:5, f:2, fibre:0, sugar:3, sodium:260, tone:4, desc:"Kerala-style spiced buttermilk with crushed ginger, shallot, curry leaf and lemon."},
  {id:"nannarisarbath", name:"Nannari Sarbath", ml:"നന്നാരി ഷർബത്ത്", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:125, p:0, c:31, f:0, fibre:0, sugar:30, sodium:15, tone:5, desc:"Cooling sarsaparilla syrup with lime and water — summer in a glass."},
  {id:"kulukkisarbath", name:"Kulukki Sarbath", ml:"കുലുക്കി ഷർബത്ത്", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:165, p:0, c:41, f:0, fibre:1, sugar:38, sodium:35, tone:3, desc:"Shaken lime, nannari, basil seeds and green chilli — the famous Malabar coolant."},
  {id:"sharjahshake", name:"Sharjah Shake", ml:"ഷാർജ ഷേക്ക്", cat:"Drinks", serving:"1 glass · 300 ml", grams:300, kcal:345, p:9, c:52, f:12, fibre:2, sugar:38, sodium:140, tone:3, desc:"Kerala's beloved banana, milk and malt shake, topped with cashews and ice cream."},
  {id:"avocadomilkshake", name:"Avocado Milkshake", ml:"ആവക്കാഡോ മിൽക്ക് ഷേക്ക്", cat:"Drinks", serving:"1 glass · 300 ml", grams:300, kcal:310, p:6, c:28, f:20, fibre:5, sugar:22, sodium:95, tone:1, desc:"Creamy avocado blended with milk and a little sugar — rich, green and filling."},
  {id:"chikkushake", name:"Chikku Milkshake", ml:"ചിക്കു മിൽക്ക് ഷേക്ക്", cat:"Drinks", serving:"1 glass · 300 ml", grams:300, kcal:295, p:7, c:42, f:11, fibre:4, sugar:32, sodium:110, tone:5, desc:"Sapodilla blended with milk, dates and a pinch of cardamom. Naturally caramel-sweet."},
  {id:"jeerakavellam", name:"Jeeraka Vellam (Cumin Water)", ml:"ജീരകവെള്ളം", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:8, p:0, c:1, f:0, fibre:0, sugar:0, sodium:20, tone:1, desc:"Cumin and curry leaves boiled in water — the zero-calorie digestive after a sadhya."},
  {id:"pathimugam", name:"Pathimugam Water", ml:"പാതിമുഗം വെള്ളം", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:5, p:0, c:1, f:0, fibre:0, sugar:0, sodium:10, tone:2, desc:"Pink herbal water brewed from pathimugam wood chips. Cooling and nearly calorie-free."},
  {id:"karingalivellam", name:"Karingali Vellam", ml:"കരിങ്ങാലി വെള്ളം", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:4, p:0, c:0, f:0, fibre:0, sugar:0, sodium:10, tone:5, desc:"Dark karingali-bark infusion, traditionally kept in earthen pots for summer."},

  /* ── Kerala payasam & sweets ─────────────────────────────── */
  {id:"plumcake", name:"Kerala Plum Cake", ml:"പ്ലം കേക്ക്", cat:"Desserts", serving:"1 slice · 80 g", grams:80, kcal:295, p:4, c:38, f:14, fibre:2, sugar:24, sodium:150, tone:5, desc:"Rich Christmas fruit cake soaked with caramel, dried fruit and warm spices."},
  {id:"thengaburfi", name:"Coconut Burfi", ml:"തേങ്ങാ ബർഫി", cat:"Desserts", serving:"2 pieces · 50 g", grams:50, kcal:215, p:2, c:26, f:12, fibre:2, sugar:22, sodium:45, tone:4, desc:"Fresh coconut and sugar cooked down to a soft, chewy piece — Onam sweet tray regular."},
  {id:"paladapayasam", name:"Palada Payasam", ml:"പാലട പായസം", cat:"Desserts", serving:"1 bowl · 200 ml", grams:200, kcal:255, p:5, c:38, f:9, fibre:1, sugar:22, sodium:100, tone:4, desc:"Soft rice ada simmered in sweetened milk with cardamom and fried cashews."},
  {id:"palpayasam", name:"Paal Payasam", ml:"പാൽ പായസം", cat:"Desserts", serving:"1 bowl · 200 ml", grams:200, kcal:235, p:6, c:36, f:8, fibre:0, sugar:20, sodium:95, tone:4, desc:"Slow-cooked milk and rice payasam — the simple, creamy temple-prasadam classic."},
  {id:"semiyapayasam", name:"Semiya Payasam", ml:"സേമിയ പായസം", cat:"Desserts", serving:"1 bowl · 200 ml", grams:200, kcal:225, p:5, c:37, f:7, fibre:1, sugar:20, sodium:90, tone:3, desc:"Roasted vermicelli in cardamom milk with raisins and cashews. Festival-ready in 20 minutes."},
  {id:"gothambupayasam", name:"Gothambu Payasam", ml:"ഗോതമ്പ് പായസം", cat:"Desserts", serving:"1 bowl · 200 ml", grams:200, kcal:260, p:6, c:43, f:8, fibre:4, sugar:22, sodium:95, tone:5, desc:"Broken wheat cooked with jaggery and coconut milk — hearty, nutty Onam payasam."},
  {id:"sarkarapayasam", name:"Sarkara Payasam", ml:"ശർക്കര പായസം", cat:"Desserts", serving:"1 bowl · 200 ml", grams:200, kcal:270, p:3, c:48, f:8, fibre:2, sugar:32, sodium:80, tone:5, desc:"Jaggery-sweetened rice and coconut milk payasam, finished with ghee-fried coconut bits."},
  {id:"vattalappam", name:"Vattalappam", ml:"വട്ടാലപ്പം", cat:"Desserts", serving:"1 small bowl · 120 g", grams:120, kcal:245, p:5, c:25, f:14, fibre:1, sugar:20, sodium:80, tone:3, desc:"Steamed coconut, egg and jaggery pudding with cardamom — a Kerala Christmas specialty."},


  /* ═══ Expanded pantry — generated by tools/expand_foods.py ═══ */
  /* ── Expanded pantry · Mexican ── */
  {id:"tacosAlPastor", name:"Tacos al Pastor", ml:"Tacos al Pastor", cat:"Mexican", serving:"3 tacos · 240 g", grams:240, kcal:504, p:22, c:53, f:23, fibre:7, sugar:6, sodium:1032, tone:2, desc:"Spit-roasted pork with pineapple, onion and cilantro on warm corn tortillas."},

  {id:"carneAsadaTacos", name:"Carne Asada Tacos", ml:"Tacos de Carne Asada", cat:"Mexican", serving:"3 tacos · 260 g", grams:260, kcal:546, p:23, c:57, f:25, fibre:8, sugar:6, sodium:1118, tone:2, desc:"Grilled marinated steak sliced into charred corn tortillas with salsa verde."},

  {id:"carnitasTacos", name:"Carnitas Tacos", ml:"Tacos de Carnitas", cat:"Mexican", serving:"3 tacos · 250 g", grams:250, kcal:525, p:22, c:55, f:24, fibre:8, sugar:6, sodium:1075, tone:6, desc:"Slow-braised crispy pork shoulder piled on tortillas with onion and lime."},

  {id:"bajaFishTacos", name:"Baja Fish Tacos", ml:"Tacos de Pescado Estilo Baja", cat:"Mexican", serving:"2 tacos · 240 g", grams:240, kcal:504, p:22, c:53, f:23, fibre:7, sugar:6, sodium:1032, tone:4, desc:"Beer-battered cod in corn tortillas with cabbage slaw and chipotle crema."},

  {id:"birriaTacos", name:"Birria Tacos", ml:"Tacos de Birria", cat:"Mexican", serving:"3 tacos · 280 g", grams:280, kcal:588, p:25, c:62, f:27, fibre:8, sugar:7, sodium:1204, tone:2, desc:"Cheese-filled braised beef tacos griddled crisp and served with rich consommé."},

  /* ── Expanded pantry · Soups ── */
  {id:"birriaConsomme", name:"Birria Consommé", ml:"Consomé de Birria", cat:"Soups", serving:"1 bowl · 300 ml", grams:300, kcal:495, p:36, c:45, f:21, fibre:12, sugar:8, sodium:1290, tone:2, desc:"Savory chili-braised beef broth with onion, cilantro and a squeeze of lime."},

  /* ── Expanded pantry · Mexican ── */
  {id:"cochinitaPibil", name:"Cochinita Pibil", ml:"Cochinita Pibil", cat:"Mexican", serving:"1 plate · 320 g", grams:320, kcal:528, p:38, c:48, f:22, fibre:13, sugar:8, sodium:1376, tone:2, desc:"Yucatecan achiote pork slow-roasted in banana leaf with pickled red onion."},

  {id:"molePoblano", name:"Chicken Mole Poblano", ml:"Mole Poblano con Pollo", cat:"Mexican", serving:"1 plate · 380 g", grams:380, kcal:570, p:61, c:23, f:27, fibre:6, sugar:10, sodium:1596, tone:2, desc:"Tender chicken smothered in dark chili, cocoa and sesame mole sauce."},

  /* ── Expanded pantry · Soups ── */
  {id:"pozoleRojo", name:"Pozole Rojo", ml:"Pozole Rojo", cat:"Soups", serving:"1 bowl · 400 g", grams:400, kcal:660, p:48, c:60, f:28, fibre:16, sugar:10, sodium:1720, tone:2, desc:"Hearty hominy and pork soup in red chili broth with cabbage and radish."},

  /* ── Expanded pantry · Mexican ── */
  {id:"chickenTingaTostadas", name:"Chicken Tinga Tostadas", ml:"Tostadas de Tinga de Pollo", cat:"Mexican", serving:"2 tostadas · 220 g", grams:220, kcal:506, p:22, c:57, f:22, fibre:6, sugar:6, sodium:1012, tone:2, desc:"Crisp tostadas topped with smoky chipotle chicken, avocado and crema."},

  {id:"enchiladasVerdes", name:"Enchiladas Verdes", ml:"Enchiladas Verdes", cat:"Mexican", serving:"1 plate · 350 g", grams:350, kcal:805, p:35, c:91, f:35, fibre:10, sugar:9, sodium:1610, tone:0, desc:"Rolled tortillas filled with chicken and baked under tangy green tomatillo salsa."},

  {id:"chileRelleno", name:"Chile Relleno", ml:"Chile Relleno", cat:"Mexican", serving:"1 piece · 260 g", grams:260, kcal:598, p:26, c:68, f:26, fibre:7, sugar:6, sodium:1196, tone:0, desc:"Roasted poblano pepper stuffed with cheese, battered and simmered in tomato sauce."},

  /* ── Expanded pantry · American ── */
  {id:"carneAsadaFries", name:"Carne Asada Fries", ml:"Papas con Carne Asada", cat:"American", serving:"1 basket · 420 g", grams:420, kcal:1197, p:15, c:151, f:59, fibre:13, sugar:2, sodium:1344, tone:2, desc:"Crispy fries buried under grilled steak, melted cheese, guacamole and salsa."},

  {id:"sonoranHotDog", name:"Sonoran Hot Dog", ml:"Hot Dog Estilo Sonora", cat:"American", serving:"1 hot dog · 260 g", grams:260, kcal:702, p:29, c:62, f:38, fibre:5, sugar:12, sodium:1872, tone:2, desc:"Bacon-wrapped hot dog in a bolillo roll with pinto beans and green salsa."},

  /* ── Expanded pantry · Mexican ── */
  {id:"esquites", name:"Esquites (Mexican Street Corn Salad)", ml:"Esquites", cat:"Mexican", serving:"1 cup · 220 g", grams:220, kcal:506, p:22, c:57, f:22, fibre:6, sugar:6, sodium:1012, tone:3, desc:"Warm charred corn kernels tossed with lime, chili, cotija cheese and crema."},

  {id:"quesoFundido", name:"Queso Fundido", ml:"Queso Fundido", cat:"Mexican", serving:"1 skillet · 250 g", grams:250, kcal:675, p:20, c:75, f:34, fibre:8, sugar:5, sodium:1300, tone:1, desc:"Bubbling melted cheese with spicy chorizo served with warm tortillas."},

  {id:"chileVerdePork", name:"Chile Verde Pork", ml:"Chile Verde", cat:"Mexican", serving:"1 bowl · 350 g", grams:350, kcal:578, p:42, c:52, f:24, fibre:14, sugar:9, sodium:1505, tone:0, desc:"Tender pork chunks simmered in tangy roasted green tomatillo and jalapeño sauce."},

  {id:"barbacoaBowl", name:"Beef Barbacoa Bowl", ml:"Tazón de Barbacoa", cat:"Mexican", serving:"1 bowl · 420 g", grams:420, kcal:819, p:42, c:101, f:29, fibre:13, sugar:8, sodium:1890, tone:2, desc:"Smoky shredded barbacoa over rice with black beans, pico and lime."},

  /* ── Expanded pantry · Soups ── */
  {id:"frijolesCharros", name:"Frijoles Charros", ml:"Frijoles Charros", cat:"Soups", serving:"1 bowl · 350 g", grams:350, kcal:578, p:42, c:52, f:24, fibre:14, sugar:9, sodium:1505, tone:2, desc:"Rustic pinto bean soup cooked with chorizo, bacon, tomato and green chilies."},

  {id:"tortillaSoup", name:"Sopa de Tortilla", ml:"Sopa de Tortilla", cat:"Soups", serving:"1 bowl · 350 g", grams:350, kcal:158, p:10, c:18, f:4, fibre:3, sugar:6, sodium:1260, tone:2, desc:"Spicy tomato broth with crisp tortilla strips, avocado, cheese and pasilla chili."},

  /* ── Expanded pantry · Seafood ── */
  {id:"camaronesDiabla", name:"Camarones a la Diabla", ml:"Camarones a la Diabla", cat:"Seafood", serving:"1 plate · 300 g", grams:300, kcal:450, p:45, c:21, f:21, fibre:4, sugar:9, sodium:1440, tone:2, desc:"Fiery chili-marinated shrimp sautéed in a bold red devil sauce."},

  {id:"pescadoVeracruzana", name:"Pescado a la Veracruzana", ml:"Pescado a la Veracruzana", cat:"Seafood", serving:"1 fillet plate · 360 g", grams:360, kcal:540, p:86, c:4, f:20, fibre:1, sugar:2, sodium:1296, tone:0, desc:"Pan-seared fish fillet with tomatoes, olives, capers and fragrant herbs."},

  {id:"aguachile", name:"Aguachile", ml:"Aguachile", cat:"Seafood", serving:"1 plate · 280 g", grams:280, kcal:406, p:62, c:6, f:15, fibre:1, sugar:3, sodium:1064, tone:4, desc:"Raw shrimp cured in fiery lime-chili broth with cucumber, onion and avocado."},

  /* ── Expanded pantry · Mexican ── */
  {id:"shrimpTacos", name:"Shrimp Tacos", ml:"Tacos de Camarón", cat:"Mexican", serving:"2 tacos · 230 g", grams:230, kcal:483, p:21, c:51, f:22, fibre:7, sugar:6, sodium:989, tone:4, desc:"Seasoned grilled shrimp in tortillas with crunchy slaw and creamy chipotle sauce."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"huevosMexicana", name:"Huevos a la Mexicana", ml:"Huevos a la Mexicana", cat:"Breakfast", serving:"1 plate · 280 g", grams:280, kcal:434, p:31, c:6, f:31, fibre:1, sugar:2, sodium:952, tone:2, desc:"Scrambled eggs softly cooked with diced tomato, onion and green chili."},

  {id:"molletes", name:"Molletes", ml:"Molletes", cat:"Breakfast", serving:"2 halves · 260 g", grams:260, kcal:598, p:26, c:68, f:26, fibre:7, sugar:6, sodium:1196, tone:1, desc:"Split bolillo rolls topped with refried beans, melted cheese and fresh pico."},

  {id:"chilaquilesVerdes", name:"Chilaquiles Verdes", ml:"Chilaquiles Verdes", cat:"Breakfast", serving:"1 plate · 320 g", grams:320, kcal:736, p:32, c:83, f:32, fibre:9, sugar:8, sodium:1472, tone:0, desc:"Fried tortilla wedges simmered in salsa verde with crema and queso fresco."},

  {id:"breakfastTacos", name:"Breakfast Tacos", ml:"Tacos de Desayuno", cat:"Breakfast", serving:"2 tacos · 220 g", grams:220, kcal:462, p:20, c:48, f:21, fibre:7, sugar:6, sodium:946, tone:2, desc:"Fluffy scrambled eggs with bacon and cheese folded into warm flour tortillas."},

  /* ── Expanded pantry · Mexican ── */
  {id:"lomoSaltado", name:"Lomo Saltado", ml:"Lomo Saltado", cat:"Mexican", serving:"1 plate · 420 g", grams:420, kcal:693, p:50, c:63, f:29, fibre:17, sugar:10, sodium:1806, tone:2, desc:"Peruvian stir-fried beef with onion and tomato served over rice with fries."},

  {id:"arrozConPollo", name:"Arroz con Pollo", ml:"Arroz con Pollo", cat:"Mexican", serving:"1 plate · 420 g", grams:420, kcal:672, p:17, c:109, f:19, fibre:8, sugar:6, sodium:1638, tone:1, desc:"Golden seasoned rice cooked with tender chicken, bell pepper and peas."},

  {id:"polloBrasa", name:"Pollo a la Brasa", ml:"Pollo a la Brasa", cat:"Mexican", serving:"1 quarter chicken · 380 g", grams:380, kcal:627, p:103, c:4, f:23, fibre:1, sugar:2, sodium:1368, tone:2, desc:"Peruvian rotisserie chicken with crackling skin and garlic herb marinade."},

  {id:"ajiDeGallina", name:"Ají de Gallina", ml:"Ají de Gallina", cat:"Mexican", serving:"1 plate · 360 g", grams:360, kcal:594, p:43, c:54, f:25, fibre:14, sugar:9, sodium:1548, tone:1, desc:"Creamy yellow chili chicken stew thickened with bread, nuts and cheese."},

  /* ── Expanded pantry · Seafood ── */
  {id:"causaLimena", name:"Causa Limeña", ml:"Causa Limeña", cat:"Seafood", serving:"1 portion · 260 g", grams:260, kcal:377, p:57, c:5, f:14, fibre:1, sugar:3, sodium:988, tone:4, desc:"Chilled lime-bright potato terrine layered with tuna and avocado filling."},

  /* ── Expanded pantry · Mexican ── */
  {id:"anticuchos", name:"Anticuchos de Corazón", ml:"Anticuchos de Corazón", cat:"Mexican", serving:"2 skewers · 200 g", grams:200, kcal:450, p:48, c:6, f:27, fibre:2, sugar:3, sodium:880, tone:2, desc:"Peruvian grilled beef heart skewers basted with smoky aji panca marinade."},

  /* ── Expanded pantry · American ── */
  {id:"panConChicharron", name:"Pan con Chicharrón", ml:"Pan con Chicharrón", cat:"American", serving:"1 sandwich · 300 g", grams:300, kcal:675, p:27, c:78, f:27, fibre:8, sugar:10, sodium:1440, tone:5, desc:"Crisp fried pork belly sandwich with sweet potato and tangy salsa criolla."},

  /* ── Expanded pantry · Desserts ── */
  {id:"alfajores", name:"Alfajores", ml:"Alfajores", cat:"Desserts", serving:"2 pieces · 110 g", grams:110, kcal:418, p:7, c:46, f:23, fibre:2, sugar:20, sodium:242, tone:1, desc:"Delicate cornstarch cookies sandwiched with thick dulce de leche filling."},

  /* ── Expanded pantry · Mexican ── */
  {id:"milanesaNapolitana", name:"Milanesa Napolitana", ml:"Milanesa a la Napolitana", cat:"Mexican", serving:"1 plate · 380 g", grams:380, kcal:1007, p:80, c:46, f:57, fibre:5, sugar:6, sodium:2128, tone:2, desc:"Breaded beef cutlet baked with tomato sauce, ham and melted mozzarella."},

  {id:"asadoArgentino", name:"Argentine Asado", ml:"Asado Argentino", cat:"Mexican", serving:"1 mixed grill plate · 450 g", grams:450, kcal:1012, p:108, c:14, f:61, fibre:4, sugar:7, sodium:1980, tone:2, desc:"Mixed grill of beef ribs, chorizo and sweetbreads with chimichurri sauce."},

  /* ── Expanded pantry · American ── */
  {id:"choripan", name:"Choripán", ml:"Choripán", cat:"American", serving:"1 sandwich · 240 g", grams:240, kcal:648, p:26, c:58, f:35, fibre:4, sugar:11, sodium:1728, tone:2, desc:"Grilled chorizo sausage nestled in crusty bread with bright chimichurri."},

  /* ── Expanded pantry · Mexican ── */
  {id:"empanadasSaltenas", name:"Empanadas Salteñas", ml:"Empanadas Salteñas", cat:"Mexican", serving:"2 pieces · 220 g", grams:220, kcal:506, p:22, c:57, f:22, fibre:6, sugar:6, sodium:1012, tone:2, desc:"Juicy baked beef empanadas with potato, egg and green onion filling."},

  /* ── Expanded pantry · Snacks ── */
  {id:"paoDeQueijo", name:"Pão de Queijo", ml:"Pão de Queijo", cat:"Snacks", serving:"4 pieces · 120 g", grams:120, kcal:264, p:7, c:38, f:10, fibre:3, sugar:4, sodium:432, tone:1, desc:"Warm Brazilian cheese bread rolls with crisp shells and chewy tapioca centres."},

  {id:"coxinha", name:"Coxinha", ml:"Coxinha", cat:"Snacks", serving:"2 pieces · 180 g", grams:180, kcal:504, p:11, c:54, f:27, fibre:4, sugar:4, sodium:756, tone:1, desc:"Golden teardrop croquettes filled with creamy shredded chicken and catupiry."},

  /* ── Expanded pantry · Desserts ── */
  {id:"brigadeiro", name:"Brigadeiro", ml:"Brigadeiro", cat:"Desserts", serving:"2 pieces · 60 g", grams:60, kcal:108, p:3, c:17, f:4, fibre:1, sugar:12, sodium:54, tone:5, desc:"Rich Brazilian chocolate fudge truffles rolled in fine chocolate sprinkles."},

  /* ── Expanded pantry · Seafood ── */
  {id:"moqueca", name:"Moqueca Baiana", ml:"Moqueca Baiana", cat:"Seafood", serving:"1 bowl · 400 g", grams:400, kcal:540, p:56, c:28, f:23, fibre:6, sugar:10, sodium:1720, tone:4, desc:"Bahian fish stew with coconut milk, dendê oil, tomato and bell peppers."},

  /* ── Expanded pantry · Snacks ── */
  {id:"acaraje", name:"Acarajé", ml:"Acarajé", cat:"Snacks", serving:"1 piece · 180 g", grams:180, kcal:504, p:11, c:54, f:27, fibre:4, sugar:4, sodium:756, tone:2, desc:"Deep-fried black-eyed pea fritter split and filled with vatapá and shrimp."},

  /* ── Expanded pantry · Mexican ── */
  {id:"picanha", name:"Picanha Steak", ml:"Picanha na Brasa", cat:"Mexican", serving:"1 plate · 300 g", grams:300, kcal:675, p:72, c:9, f:40, fibre:2, sugar:4, sodium:1320, tone:2, desc:"Grilled rump cap steak with fat crust, coarse salt and toasted farofa."},

  {id:"bandejaPaisa", name:"Bandeja Paisa", ml:"Bandeja Paisa", cat:"Mexican", serving:"1 platter · 520 g", grams:520, kcal:1196, p:52, c:135, f:52, fibre:15, sugar:13, sodium:2392, tone:2, desc:"Colombian platter of beans, rice, pork belly, chorizo, egg and plantain."},

  /* ── Expanded pantry · Soups ── */
  {id:"ajiaco", name:"Ajiaco Colombiano", ml:"Ajiaco Colombiano", cat:"Soups", serving:"1 bowl · 420 g", grams:420, kcal:231, p:21, c:13, f:8, fibre:3, sugar:5, sodium:1596, tone:4, desc:"Chicken and three-potato soup with corn, capers and fragrant guascas herb."},

  /* ── Expanded pantry · Snacks ── */
  {id:"arepaQueso", name:"Arepa con Queso", ml:"Arepa con Queso", cat:"Snacks", serving:"1 piece · 160 g", grams:160, kcal:352, p:9, c:51, f:13, fibre:4, sugar:5, sodium:576, tone:1, desc:"Griddled cornmeal cake split and filled with stretchy white cheese."},

  /* ── Expanded pantry · Soups ── */
  {id:"sancocho", name:"Sancocho", ml:"Sancocho", cat:"Soups", serving:"1 bowl · 450 g", grams:450, kcal:742, p:54, c:68, f:32, fibre:18, sugar:11, sodium:1935, tone:2, desc:"Hearty Latin American stew with chicken, root vegetables, corn and cilantro."},

  /* ── Expanded pantry · Mexican ── */
  {id:"ropaVieja", name:"Ropa Vieja", ml:"Ropa Vieja", cat:"Mexican", serving:"1 plate · 350 g", grams:350, kcal:578, p:42, c:52, f:24, fibre:14, sugar:9, sodium:1505, tone:2, desc:"Cuban shredded beef braised with peppers, tomato and cumin until tender."},

  /* ── Expanded pantry · American ── */
  {id:"cubano", name:"Cubano Sandwich", ml:"Sándwich Cubano", cat:"American", serving:"1 sandwich · 320 g", grams:320, kcal:720, p:29, c:83, f:29, fibre:8, sugar:11, sodium:1536, tone:5, desc:"Pressed Cuban sandwich with roast pork, ham, Swiss cheese and pickles."},

  /* ── Expanded pantry · Mexican ── */
  {id:"picadillo", name:"Picadillo Cubano", ml:"Picadillo Cubano", cat:"Mexican", serving:"1 plate · 340 g", grams:340, kcal:561, p:41, c:51, f:24, fibre:14, sugar:8, sodium:1462, tone:2, desc:"Cuban seasoned ground beef with olives, raisins, tomato and bell pepper."},

  /* ── Expanded pantry · Snacks ── */
  {id:"tostones", name:"Tostones with Mojo", ml:"Tostones con Mojo", cat:"Snacks", serving:"1 plate · 200 g", grams:200, kcal:560, p:12, c:60, f:30, fibre:5, sugar:5, sodium:840, tone:3, desc:"Twice-fried green plantain discs with garlicky citrus mojo dipping sauce."},

  /* ── Expanded pantry · Mexican ── */
  {id:"mofongo", name:"Mofongo", ml:"Mofongo", cat:"Mexican", serving:"1 bowl · 280 g", grams:280, kcal:644, p:28, c:73, f:28, fibre:8, sugar:7, sodium:1288, tone:3, desc:"Puerto Rican mashed fried plantains with garlic, pork cracklings and broth."},

  {id:"pernil", name:"Pernil Asado", ml:"Pernil Asado", cat:"Mexican", serving:"1 plate · 320 g", grams:320, kcal:720, p:77, c:10, f:43, fibre:3, sugar:5, sodium:1408, tone:6, desc:"Slow-roasted Puerto Rican pork shoulder marinated with garlic and oregano."},

  {id:"pabellonCriollo", name:"Pabellón Criollo", ml:"Pabellón Criollo", cat:"Mexican", serving:"1 plate · 450 g", grams:450, kcal:1035, p:45, c:117, f:45, fibre:13, sugar:11, sodium:2070, tone:2, desc:"Venezuelan plate of shredded beef, black beans, white rice and sweet plantains."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"cachapa", name:"Cachapa con Queso", ml:"Cachapa con Queso", cat:"Breakfast", serving:"1 piece · 280 g", grams:280, kcal:644, p:28, c:73, f:28, fibre:8, sugar:7, sodium:1288, tone:1, desc:"Sweet Venezuelan corn pancake griddled golden and filled with queso fresco."},

  /* ── Expanded pantry · Snacks ── */
  {id:"tequenos", name:"Tequeños", ml:"Tequeños", cat:"Snacks", serving:"3 pieces · 120 g", grams:120, kcal:336, p:7, c:36, f:18, fibre:3, sugar:3, sodium:504, tone:1, desc:"Crisp fried pastry sticks stuffed with warm, melting white cheese."},

  /* ── Expanded pantry · Mexican ── */
  {id:"hallaca", name:"Hallaca", ml:"Hallaca", cat:"Mexican", serving:"1 piece · 320 g", grams:320, kcal:528, p:38, c:48, f:22, fibre:13, sugar:8, sodium:1376, tone:2, desc:"Venezuelan cornmeal tamale wrapped in leaves with stewed meat and olives."},

  {id:"pastelChoclo", name:"Pastel de Choclo", ml:"Pastel de Choclo", cat:"Mexican", serving:"1 bowl · 380 g", grams:380, kcal:627, p:46, c:57, f:27, fibre:15, sugar:10, sodium:1634, tone:2, desc:"Chilean baked sweet corn pie over beef, chicken, olives and boiled egg."},

  /* ── Expanded pantry · Soups ── */
  {id:"cazuelaChilena", name:"Cazuela Chilena", ml:"Cazuela Chilena", cat:"Soups", serving:"1 bowl · 420 g", grams:420, kcal:693, p:50, c:63, f:29, fibre:17, sugar:10, sodium:1806, tone:2, desc:"Chilean clear broth soup with beef, potato, pumpkin, corn and rice."},

  /* ── Expanded pantry · American ── */
  {id:"completo", name:"Completo Italiano", ml:"Completo Italiano", cat:"American", serving:"1 hot dog · 280 g", grams:280, kcal:756, p:31, c:67, f:41, fibre:5, sugar:13, sodium:2016, tone:2, desc:"Chilean hot dog loaded with tomato, avocado, mayonnaise and sauerkraut."},

  /* ── Expanded pantry · Mexican ── */
  {id:"yucaChicharron", name:"Yuca Frita con Chicharrón", ml:"Yuca Frita con Chicharrón", cat:"Mexican", serving:"1 plate · 320 g", grams:320, kcal:736, p:32, c:83, f:32, fibre:9, sugar:8, sodium:1472, tone:2, desc:"Crisp fried cassava chunks with salted pork cracklings and tangy curtido."},

  /* ── Expanded pantry · Soups ── */
  {id:"sopaMondongo", name:"Sopa de Mondongo", ml:"Sopa de Mondongo", cat:"Soups", serving:"1 bowl · 400 g", grams:400, kcal:660, p:48, c:60, f:28, fibre:16, sugar:10, sodium:1720, tone:2, desc:"Slow-simmered tripe soup with root vegetables, corn and fresh herbs."},

  {id:"changua", name:"Changua (Milk & Egg Soup)", ml:"Changua", cat:"Soups", serving:"1 bowl · 350 ml", grams:350, kcal:298, p:12, c:32, f:14, fibre:5, sugar:10, sodium:1330, tone:4, desc:"Colombian breakfast soup of milk, poached egg, scallion and cilantro."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"baleadas", name:"Baleadas Hondureñas", ml:"Baleadas", cat:"Breakfast", serving:"2 pieces · 260 g", grams:260, kcal:533, p:26, c:60, f:21, fibre:7, sugar:6, sodium:1196, tone:2, desc:"Soft flour tortillas folded around refried beans, cheese and crema."},

  /* ── Expanded pantry · Soups ── */
  {id:"chupeCamaron", name:"Chupe de Camarones", ml:"Chupe de Camarones", cat:"Soups", serving:"1 bowl · 400 g", grams:400, kcal:540, p:56, c:28, f:23, fibre:6, sugar:10, sodium:1720, tone:4, desc:"Peruvian shrimp chowder with potatoes, corn, rice and creamy cheese broth."},

  /* ── Expanded pantry · Mexican ── */
  {id:"jerkChicken", name:"Jerk Chicken", ml:"Jerk Chicken", cat:"Mexican", serving:"1 plate · 320 g", grams:320, kcal:528, p:86, c:3, f:19, fibre:1, sugar:2, sodium:1152, tone:2, desc:"Jamaican pimento-smoked chicken rubbed with fiery scotch bonnet jerk seasoning."},

  {id:"jerkPork", name:"Jerk Pork", ml:"Jerk Pork", cat:"Mexican", serving:"1 plate · 300 g", grams:300, kcal:675, p:72, c:9, f:40, fibre:2, sugar:4, sodium:1320, tone:2, desc:"Spiced jerk pork grilled over pimento wood with a scorching pepper crust."},

  {id:"curryGoat", name:"Jamaican Curry Goat", ml:"Curry Goat", cat:"Mexican", serving:"1 bowl · 320 g", grams:320, kcal:672, p:58, c:19, f:42, fibre:6, sugar:8, sodium:1472, tone:2, desc:"Tender goat simmered slowly in fragrant Jamaican curry with potatoes."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"ackeeSaltfish", name:"Ackee and Saltfish", ml:"Ackee and Saltfish", cat:"Breakfast", serving:"1 plate · 280 g", grams:280, kcal:336, p:39, c:17, f:14, fibre:4, sugar:7, sodium:1176, tone:2, desc:"Jamaica's national dish of buttery ackee sautéed with salted cod and peppers."},

  /* ── Expanded pantry · Mexican ── */
  {id:"riceAndPeas", name:"Rice and Peas", ml:"Rice and Peas", cat:"Mexican", serving:"1 plate · 260 g", grams:260, kcal:338, p:7, c:73, f:1, fibre:1, sugar:0, sodium:10, tone:4, desc:"Coconut rice and red kidney beans scented with thyme and scallion."},

  /* ── Expanded pantry · Snacks ── */
  {id:"festival", name:"Jamaican Festival Dumplings", ml:"Festival", cat:"Snacks", serving:"3 pieces · 150 g", grams:150, kcal:420, p:9, c:45, f:22, fibre:4, sugar:4, sodium:630, tone:1, desc:"Sweet fried cornmeal dumplings, golden crisp outside and soft within."},

  /* ── Expanded pantry · Soups ── */
  {id:"callalooSoup", name:"Callaloo Soup", ml:"Callaloo", cat:"Soups", serving:"1 bowl · 350 g", grams:350, kcal:298, p:12, c:32, f:14, fibre:5, sugar:10, sodium:1330, tone:0, desc:"Velvety Caribbean greens soup with coconut milk, okra and aromatic herbs."},

  /* ── Expanded pantry · Snacks ── */
  {id:"doubles", name:"Doubles", ml:"Doubles", cat:"Snacks", serving:"2 pieces · 220 g", grams:220, kcal:385, p:11, c:53, f:14, fibre:9, sugar:9, sodium:946, tone:3, desc:"Trinidadian fried bara buns sandwiching curried channa with tamarind and pepper."},

  /* ── Expanded pantry · Mexican ── */
  {id:"triniRoti", name:"Trinidadian Chicken Roti", ml:"Chicken Roti", cat:"Mexican", serving:"1 wrap · 360 g", grams:360, kcal:738, p:36, c:83, f:29, fibre:10, sugar:9, sodium:1656, tone:2, desc:"Soft dhalpuri roti wrapped around rich curried chicken and potato."},

  /* ── Expanded pantry · Seafood ── */
  {id:"bakeAndShark", name:"Bake and Shark Sandwich", ml:"Bake and Shark", cat:"Seafood", serving:"1 sandwich · 340 g", grams:340, kcal:697, p:61, c:34, f:34, fibre:4, sugar:5, sodium:1700, tone:4, desc:"Trinidadian fried shark sandwich in fluffy fry bread with tangy garlic sauces."},

  /* ── Expanded pantry · Snacks ── */
  {id:"alooPie", name:"Aloo Pie", ml:"Aloo Pie", cat:"Snacks", serving:"1 piece · 200 g", grams:200, kcal:560, p:12, c:60, f:30, fibre:5, sugar:5, sodium:840, tone:3, desc:"Trinidadian fried dough pocket stuffed with spiced mashed potato and chutney."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"mangu", name:"Mangú con los Tres Golpes", ml:"Mangú con los Tres Golpes", cat:"Breakfast", serving:"1 plate · 380 g", grams:380, kcal:589, p:42, c:8, f:42, fibre:1, sugar:3, sodium:1292, tone:2, desc:"Dominican mashed plantains with fried cheese, salami and eggs."},

  /* ── Expanded pantry · Mexican ── */
  {id:"griot", name:"Haitian Griot", ml:"Griot Haïtien", cat:"Mexican", serving:"1 plate · 320 g", grams:320, kcal:752, p:61, c:19, f:50, fibre:5, sugar:10, sodium:1536, tone:2, desc:"Haitian citrus-marinated pork chunks fried until crisp and served with pikliz."},

  /* ── Expanded pantry · Seafood ── */
  {id:"lambi", name:"Haitian Conch Stew", ml:"Lambi", cat:"Seafood", serving:"1 bowl · 320 g", grams:320, kcal:432, p:45, c:22, f:19, fibre:5, sugar:8, sodium:1376, tone:4, desc:"Tender conch stewed with tomato, peppers, onions and warm Caribbean spices."},

  /* ── Expanded pantry · Mexican ── */
  {id:"diriDjonDjon", name:"Diri Djon Djon", ml:"Diri Djon Djon", cat:"Mexican", serving:"1 plate · 280 g", grams:280, kcal:364, p:8, c:78, f:1, fibre:1, sugar:0, sodium:11, tone:5, desc:"Haitian black mushroom rice studded with peas and scented with cloves."},

  /* ── Expanded pantry · Snacks ── */
  {id:"johnnyCakes", name:"Caribbean Johnny Cakes", ml:"Johnny Cakes", cat:"Snacks", serving:"2 pieces · 140 g", grams:140, kcal:392, p:8, c:42, f:21, fibre:4, sugar:4, sodium:588, tone:1, desc:"Fluffy Caribbean fried dough cakes with lightly sweetened crisp golden edges."},

  /* ── Expanded pantry · Middle Eastern ── */
  {id:"donerWrap", name:"Döner Kebab Wrap", ml:"Döner Kebab", cat:"Middle Eastern", serving:"1 wrap · 380 g", grams:380, kcal:779, p:38, c:87, f:30, fibre:11, sugar:10, sodium:1748, tone:2, desc:"Spit-roasted meat shaved into flatbread with crunchy salad and garlic sauce."},

  /* ── Expanded pantry · Mediterranean ── */
  {id:"chickenGyroWrap", name:"Chicken Gyro Wrap", ml:"Γύρος Κοτόπουλο", cat:"Mediterranean", serving:"1 wrap · 350 g", grams:350, kcal:718, p:35, c:80, f:28, fibre:10, sugar:9, sodium:1610, tone:4, desc:"Seasoned chicken gyro meat wrapped in pita with tzatziki, onion and tomato."},

  /* ── Expanded pantry · Middle Eastern ── */
  {id:"adanaWrap", name:"Adana Kebab Wrap", ml:"Adana Kebap Dürüm", cat:"Middle Eastern", serving:"1 wrap · 380 g", grams:380, kcal:779, p:38, c:87, f:30, fibre:11, sugar:10, sodium:1748, tone:2, desc:"Spicy hand-minced lamb kebab grilled on skewers and rolled in flatbread."},

  {id:"chickenShawarmaBowl", name:"Chicken Shawarma Bowl", ml:"شاورما دجاج", cat:"Middle Eastern", serving:"1 bowl · 420 g", grams:420, kcal:903, p:63, c:76, f:42, fibre:8, sugar:10, sodium:2184, tone:3, desc:"Spiced chicken shawarma over rice with pickles, salad and creamy tahini."},

  /* ── Expanded pantry · American ── */
  {id:"halalCartRice", name:"Chicken Over Rice (Halal Cart)", ml:"Chicken Over Rice", cat:"American", serving:"1 platter · 480 g", grams:480, kcal:720, p:38, c:106, f:18, fibre:6, sugar:17, sodium:2112, tone:2, desc:"New York street platter of spiced chicken, seasoned rice and white sauce."},

  /* ── Expanded pantry · Middle Eastern ── */
  {id:"falafelBurger", name:"Falafel Burger", ml:"Falafel Burger", cat:"Middle Eastern", serving:"1 burger · 280 g", grams:280, kcal:728, p:36, c:70, f:34, fibre:6, sugar:13, sodium:1344, tone:3, desc:"Crunchy falafel patty in a bun with tahini sauce, lettuce and pickled turnip."},

  /* ── Expanded pantry · American ── */
  {id:"poBoy", name:"Shrimp Po' Boy", ml:"Shrimp Po' Boy", cat:"American", serving:"1 sandwich · 320 g", grams:320, kcal:720, p:29, c:83, f:29, fibre:8, sugar:11, sodium:1536, tone:5, desc:"Louisiana baguette stuffed with crispy fried shrimp, slaw and remoulade."},

  {id:"italianBeef", name:"Italian Beef Sandwich", ml:"Italian Beef", cat:"American", serving:"1 sandwich · 360 g", grams:360, kcal:810, p:32, c:94, f:32, fibre:9, sugar:13, sodium:1728, tone:5, desc:"Chicago-style thin-sliced roast beef dipped in jus with hot giardiniera."},

  {id:"cheesesteak", name:"Philly Cheesesteak", ml:"Philly Cheesesteak", cat:"American", serving:"1 sandwich · 380 g", grams:380, kcal:855, p:34, c:99, f:34, fibre:10, sugar:13, sodium:1824, tone:5, desc:"Chopped steak and melted cheese piled into a soft hoagie roll."},

  {id:"meatballSub", name:"Meatball Sub", ml:"Meatball Sub", cat:"American", serving:"1 sandwich · 380 g", grams:380, kcal:855, p:34, c:99, f:34, fibre:10, sugar:13, sodium:1824, tone:5, desc:"Tender beef meatballs in marinara sauce with melted mozzarella on toast."},

  {id:"smashBurger", name:"Smash Burger", ml:"Smash Burger", cat:"American", serving:"1 burger · 280 g", grams:280, kcal:728, p:36, c:70, f:34, fibre:6, sugar:13, sodium:1344, tone:5, desc:"Thin crispy-edged smashed beef patty with cheese, pickles and special sauce."},

  {id:"baconCheeseburger", name:"Bacon Cheeseburger", ml:"Bacon Cheeseburger", cat:"American", serving:"1 burger · 300 g", grams:300, kcal:780, p:39, c:75, f:36, fibre:6, sugar:14, sodium:1440, tone:5, desc:"Juicy beef patty topped with smoky bacon, cheddar and burger sauce."},

  {id:"crispyChickenBurger", name:"Crispy Chicken Burger", ml:"Crispy Chicken Burger", cat:"American", serving:"1 burger · 300 g", grams:300, kcal:705, p:45, c:72, f:27, fibre:5, sugar:12, sodium:1500, tone:5, desc:"Buttermilk-fried chicken fillet with lettuce and mayonnaise in a soft bun."},

  {id:"chiliCheeseFries", name:"Chili Cheese Fries", ml:"Chili Cheese Fries", cat:"American", serving:"1 basket · 380 g", grams:380, kcal:1083, p:13, c:137, f:53, fibre:12, sugar:2, sodium:1216, tone:2, desc:"Golden fries smothered with beef chili, melted cheddar and pickled jalapeños."},

  /* ── Expanded pantry · Mexican ── */
  {id:"californiaBurrito", name:"California Burrito", ml:"California Burrito", cat:"Mexican", serving:"1 burrito · 480 g", grams:480, kcal:936, p:48, c:115, f:34, fibre:15, sugar:10, sodium:2160, tone:2, desc:"Oversized burrito packed with carne asada, crisp fries, cheese and guacamole."},

  {id:"chickenBurritoBowl", name:"Chicken Burrito Bowl", ml:"Chicken Burrito Bowl", cat:"Mexican", serving:"1 bowl · 460 g", grams:460, kcal:897, p:46, c:110, f:32, fibre:15, sugar:9, sodium:2070, tone:2, desc:"Grilled chicken, cilantro rice, black beans, corn salsa and guacamole bowl."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"sausageBreakfastBurrito", name:"Sausage Breakfast Burrito", ml:"Breakfast Burrito", cat:"Breakfast", serving:"1 burrito · 300 g", grams:300, kcal:660, p:33, c:72, f:27, fibre:8, sugar:6, sodium:1440, tone:2, desc:"Flour tortilla wrapped around scrambled eggs, sausage, cheese and potatoes."},

  /* ── Expanded pantry · Korean ── */
  {id:"koreanBulgogiWrap", name:"Bulgogi Beef Wrap", ml:"불고기 랩", cat:"Korean", serving:"1 wrap · 340 g", grams:340, kcal:697, p:34, c:78, f:27, fibre:10, sugar:8, sodium:1564, tone:2, desc:"Sweet soy-marinated bulgogi beef with crunchy vegetables rolled in a tortilla."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"koreanStreetToast", name:"Korean Street Toast", ml:"길거리 토스트", cat:"Breakfast", serving:"1 toast · 220 g", grams:220, kcal:539, p:26, c:55, f:24, fibre:5, sugar:8, sodium:1144, tone:2, desc:"Griddled sweet bread layered with cabbage omelette, ham and ketchup."},

  {id:"eggDropSandwich", name:"Egg Drop Sandwich", ml:"에그 드랍 샌드위치", cat:"Breakfast", serving:"1 sandwich · 260 g", grams:260, kcal:637, p:31, c:65, f:29, fibre:6, sugar:9, sodium:1352, tone:5, desc:"Buttery toast stuffed with creamy scrambled eggs, bacon and sweet sauces."},

  /* ── Expanded pantry · Japanese ── */
  {id:"katsuSando", name:"Katsu Sando", ml:"カツサンド", cat:"Japanese", serving:"1 sandwich · 280 g", grams:280, kcal:630, p:25, c:73, f:25, fibre:7, sugar:10, sodium:1344, tone:4, desc:"Crunchy pork cutlet sandwiched in pillowy milk bread with tangy tonkatsu sauce."},

  /* ── Expanded pantry · Seafood ── */
  {id:"lobsterRoll", name:"Lobster Roll", ml:"Lobster Roll", cat:"Seafood", serving:"1 roll · 260 g", grams:260, kcal:585, p:23, c:68, f:23, fibre:6, sugar:9, sodium:1248, tone:4, desc:"Chilled lobster meat tossed in butter or mayonnaise in a split toasted roll."},

  /* ── Expanded pantry · Chinese ── */
  {id:"jianbing", name:"Jianbing Breakfast Crepe", ml:"煎饼", cat:"Chinese", serving:"1 crepe · 300 g", grams:300, kcal:615, p:30, c:69, f:24, fibre:8, sugar:8, sodium:1380, tone:2, desc:"Chinese savory crepe with egg, hoisin, chili and crisp cracker folded inside."},

  {id:"guaBao", name:"Gua Bao (Pork Belly Bun)", ml:"割包", cat:"Chinese", serving:"2 buns · 220 g", grams:220, kcal:495, p:20, c:57, f:20, fibre:6, sugar:8, sodium:1056, tone:1, desc:"Steamed clam-shaped buns filled with braised pork belly, pickles and peanuts."},

  {id:"taiwanPopcornChicken", name:"Taiwanese Salt & Pepper Chicken", ml:"鹽酥雞", cat:"Chinese", serving:"1 box · 220 g", grams:220, kcal:616, p:13, c:66, f:33, fibre:6, sugar:6, sodium:924, tone:2, desc:"Bite-sized fried chicken tossed with salt, pepper, basil and crispy garlic."},

  /* ── Expanded pantry · Thai ── */
  {id:"chickenSatay", name:"Chicken Satay Skewers", ml:"สะเต๊ะไก่", cat:"Thai", serving:"4 skewers · 220 g", grams:220, kcal:451, p:42, c:18, f:24, fibre:3, sugar:9, sodium:1144, tone:2, desc:"Charcoal-grilled turmeric chicken skewers with rich peanut dipping sauce."},

  /* ── Expanded pantry · Chinese ── */
  {id:"beefChowFun", name:"Beef Chow Fun", ml:"乾炒牛河", cat:"Chinese", serving:"1 plate · 400 g", grams:400, kcal:660, p:26, c:96, f:20, fibre:9, sugar:16, sodium:2080, tone:2, desc:"Wide rice noodles wok-fried with sliced beef, bean sprouts and scallions."},

  /* ── Expanded pantry · Japanese ── */
  {id:"spicyMisoRamen", name:"Spicy Miso Ramen", ml:"辛味噌ラーメン", cat:"Japanese", serving:"1 bowl · 520 g", grams:520, kcal:598, p:31, c:73, f:22, fibre:8, sugar:10, sodium:2496, tone:2, desc:"Springy noodles in fiery miso broth topped with pork, corn and scallions."},

  {id:"beefGyudon", name:"Beef Gyudon", ml:"牛丼", cat:"Japanese", serving:"1 bowl · 420 g", grams:420, kcal:630, p:34, c:92, f:16, fibre:5, sugar:15, sodium:1848, tone:1, desc:"Simmered sweet onion and thin beef slices served over steaming white rice."},

  /* ── Expanded pantry · Seafood ── */
  {id:"salmonPokeBowl", name:"Salmon Poke Bowl", ml:"Salmon Poke", cat:"Seafood", serving:"1 bowl · 400 g", grams:400, kcal:620, p:36, c:92, f:13, fibre:6, sugar:6, sodium:1680, tone:4, desc:"Cubed sushi-grade salmon over rice with avocado, edamame and sesame dressing."},

  /* ── Expanded pantry · Chinese ── */
  {id:"hainanChickenRice", name:"Hainanese Chicken Rice", ml:"海南鸡饭", cat:"Chinese", serving:"1 plate · 420 g", grams:420, kcal:630, p:34, c:92, f:16, fibre:5, sugar:15, sodium:1848, tone:1, desc:"Silky poached chicken with fragrant chicken-fat rice and chili garlic sauce."},

  /* ── Expanded pantry · Thai ── */
  {id:"larbGai", name:"Chicken Larb Salad", ml:"ลาบไก่", cat:"Thai", serving:"1 plate · 260 g", grams:260, kcal:169, p:3, c:31, f:5, fibre:6, sugar:21, sodium:1352, tone:4, desc:"Minced chicken salad with toasted rice powder, lime, mint and chili."},

  /* ── Expanded pantry · Japanese ── */
  {id:"teriyakiSalmonBowl", name:"Teriyaki Salmon Bowl", ml:"照り焼きサーモン丼", cat:"Japanese", serving:"1 bowl · 400 g", grams:400, kcal:600, p:32, c:88, f:15, fibre:5, sugar:14, sodium:1760, tone:4, desc:"Glazed teriyaki salmon fillet over rice with steamed vegetables and sesame."},

  /* ── Expanded pantry · Healthy ── */
  {id:"tunaPokeBowl", name:"Tuna Poke Bowl", ml:"Tuna Poke", cat:"Healthy", serving:"1 bowl · 380 g", grams:380, kcal:437, p:23, c:57, f:13, fibre:12, sugar:8, sodium:760, tone:4, desc:"Fresh tuna cubes with avocado, cucumber, seaweed and soy-sesame dressing."},

  /* ── Expanded pantry · Seafood ── */
  {id:"grilledOctopus", name:"Grilled Octopus", ml:"Χταπόδι Στα Κάρβουνα", cat:"Seafood", serving:"1 plate · 260 g", grams:260, kcal:377, p:57, c:5, f:14, fibre:1, sugar:3, sodium:988, tone:4, desc:"Charred Mediterranean octopus with lemon, oregano and olive oil drizzle."},

  {id:"searedScallops", name:"Seared Scallops", ml:"Seared Scallops", cat:"Seafood", serving:"1 plate · 200 g", grams:200, kcal:290, p:44, c:4, f:11, fibre:1, sugar:2, sodium:760, tone:4, desc:"Golden-crusted sea scallops pan-seared and finished with browned butter."},

  {id:"musselsMarinara", name:"Mussels Marinara", ml:"Mussels Marinara", cat:"Seafood", serving:"1 bowl · 320 g", grams:320, kcal:464, p:70, c:6, f:18, fibre:2, sugar:3, sodium:1216, tone:4, desc:"Steamed mussels in garlicky tomato and white wine marinara broth."},

  {id:"clamsWhiteWine", name:"Steamed Clams in White Wine", ml:"Steamed Clams", cat:"Seafood", serving:"1 bowl · 300 g", grams:300, kcal:435, p:66, c:6, f:16, fibre:2, sugar:3, sodium:1140, tone:4, desc:"Littleneck clams steamed open with white wine, garlic, butter and parsley."},

  {id:"grilledLobsterTail", name:"Grilled Lobster Tail", ml:"Grilled Lobster Tail", cat:"Seafood", serving:"1 tail · 220 g", grams:220, kcal:319, p:48, c:4, f:12, fibre:1, sugar:2, sodium:836, tone:4, desc:"Split lobster tail brushed with garlic herb butter and grilled until tender."},

  {id:"blackenedSnapper", name:"Blackened Red Snapper", ml:"Blackened Snapper", cat:"Seafood", serving:"1 fillet · 220 g", grams:220, kcal:330, p:53, c:2, f:12, fibre:0, sugar:1, sodium:792, tone:4, desc:"Cajun-spiced red snapper fillet seared hard in a smoking cast-iron pan."},

  {id:"escovitchFish", name:"Escovitch Fish", ml:"Escovitch Fish", cat:"Seafood", serving:"1 plate · 320 g", grams:320, kcal:656, p:58, c:32, f:32, fibre:4, sugar:5, sodium:1600, tone:2, desc:"Jamaican fried snapper topped with tangy pickled carrot, onion and pepper."},

  {id:"misoSeaBass", name:"Miso-Glazed Sea Bass", ml:"Miso Sea Bass", cat:"Seafood", serving:"1 fillet · 200 g", grams:200, kcal:300, p:48, c:2, f:11, fibre:0, sugar:1, sodium:720, tone:4, desc:"Buttery sea bass fillet glazed with sweet white miso and grilled."},

  {id:"grilledSardines", name:"Grilled Sardines", ml:"Sardinhas Assadas", cat:"Seafood", serving:"4 sardines · 200 g", grams:200, kcal:290, p:44, c:4, f:11, fibre:1, sugar:2, sodium:760, tone:4, desc:"Whole sardines charcoal-grilled with coarse salt, lemon and olive oil."},

  {id:"bacalhauBras", name:"Bacalhau à Brás", ml:"Bacalhau à Brás", cat:"Seafood", serving:"1 plate · 340 g", grams:340, kcal:697, p:61, c:34, f:34, fibre:4, sugar:5, sodium:1700, tone:1, desc:"Portuguese shredded salt cod scrambled with crisp potato matchsticks, egg and olives."},

  {id:"arrozNegro", name:"Arroz Negro", ml:"Arroz Negro", cat:"Seafood", serving:"1 plate · 380 g", grams:380, kcal:589, p:34, c:87, f:12, fibre:6, sugar:6, sodium:1596, tone:4, desc:"Spanish squid ink rice cooked in seafood broth with squid and aioli."},

  /* ── Expanded pantry · Soups ── */
  {id:"cioppino", name:"Cioppino", ml:"Cioppino", cat:"Soups", serving:"1 bowl · 450 g", grams:450, kcal:608, p:63, c:32, f:26, fibre:7, sugar:11, sodium:1935, tone:4, desc:"San Francisco seafood stew of fish, crab, shrimp and clams in tomato broth."},

  {id:"clamChowder", name:"New England Clam Chowder", ml:"Clam Chowder", cat:"Soups", serving:"1 bowl · 350 g", grams:350, kcal:298, p:12, c:32, f:14, fibre:5, sugar:10, sodium:1330, tone:4, desc:"Creamy potato and clam chowder with smoky bacon and celery."},

  /* ── Expanded pantry · Seafood ── */
  {id:"coconutShrimp", name:"Coconut Shrimp", ml:"Coconut Shrimp", cat:"Seafood", serving:"6 pieces · 200 g", grams:200, kcal:410, p:36, c:20, f:20, fibre:2, sugar:3, sodium:1000, tone:1, desc:"Crisp coconut-crusted shrimp served with sweet chili dipping sauce."},

  {id:"saltPepperSquid", name:"Salt and Pepper Squid", ml:"椒鹽魷魚", cat:"Seafood", serving:"1 plate · 220 g", grams:220, kcal:451, p:40, c:22, f:22, fibre:3, sugar:3, sodium:1100, tone:2, desc:"Crispy squid pieces tossed with salt, white pepper, garlic and chili."},

  {id:"periPeriPrawns", name:"Peri-Peri Grilled Prawns", ml:"Peri-Peri Prawns", cat:"Seafood", serving:"1 plate · 260 g", grams:260, kcal:338, p:62, c:3, f:8, fibre:1, sugar:1, sodium:1092, tone:2, desc:"Butterflied prawns basted in fiery peri-peri sauce and grilled over coals."},

  {id:"thaiSteamedFish", name:"Thai Lime Steamed Fish", ml:"ปลานึ่งมะนาว", cat:"Seafood", serving:"1 whole fish · 450 g", grams:450, kcal:675, p:108, c:4, f:25, fibre:1, sugar:3, sodium:1620, tone:4, desc:"Steamed whole fish with garlic, lime, chilies and fragrant coriander broth."},

  {id:"crawfishEtouffee", name:"Crawfish Étouffée", ml:"Étouffée d'Écrevisses", cat:"Seafood", serving:"1 bowl · 360 g", grams:360, kcal:486, p:50, c:25, f:21, fibre:5, sugar:9, sodium:1548, tone:2, desc:"Louisiana crawfish tails smothered in dark roux, onion and bell pepper."},

  {id:"seafoodGumbo", name:"Louisiana Seafood Gumbo", ml:"Seafood Gumbo", cat:"Seafood", serving:"1 bowl · 420 g", grams:420, kcal:567, p:59, c:29, f:24, fibre:6, sugar:10, sodium:1806, tone:2, desc:"Rich dark-roux gumbo with shrimp, crab, andouille sausage and okra."},

  /* ── Expanded pantry · Drinks ── */
  {id:"cafeConLeche", name:"Café con Leche", ml:"Café con Leche", cat:"Drinks", serving:"1 cup · 240 ml", grams:240, kcal:132, p:4, c:17, f:5, fibre:0, sugar:14, sodium:84, tone:1, desc:"Strong espresso and scalded milk poured together into a sweet morning cup."},

  {id:"cubanCafecito", name:"Cuban Cafecito", ml:"Cafecito Cubano", cat:"Drinks", serving:"1 small cup · 60 ml", grams:60, kcal:2, p:0, c:0, f:0, fibre:0, sugar:0, sodium:2, tone:1, desc:"Sweetened dark Cuban espresso with a thick golden crema on top."},

  {id:"champurrado", name:"Mexican Champurrado", ml:"Champurrado", cat:"Drinks", serving:"1 cup · 300 ml", grams:300, kcal:180, p:4, c:36, f:2, fibre:3, sugar:24, sodium:180, tone:5, desc:"Thick warm masa and chocolate drink spiced with cinnamon and piloncillo."},

  {id:"atoleVainilla", name:"Atole de Vainilla", ml:"Atole de Vainilla", cat:"Drinks", serving:"1 cup · 300 ml", grams:300, kcal:180, p:4, c:36, f:2, fibre:3, sugar:24, sodium:180, tone:1, desc:"Creamy Mexican corn-starch drink simmered with milk, vanilla and cinnamon."},

  {id:"aguaTamarindo", name:"Agua de Tamarindo", ml:"Agua de Tamarindo", cat:"Drinks", serving:"1 glass · 300 ml", grams:300, kcal:150, p:2, c:36, f:1, fibre:2, sugar:30, sodium:24, tone:2, desc:"Refreshing sweet-tart tamarind water served chilled over ice."},

  {id:"limonadaSuica", name:"Brazilian Limeade", ml:"Limonada Suíça", cat:"Drinks", serving:"1 glass · 350 ml", grams:350, kcal:175, p:2, c:42, f:1, fibre:2, sugar:35, sodium:28, tone:0, desc:"Frothy Brazilian limeade blended with lime, sugar and condensed milk."},

  {id:"sorrelDrink", name:"Caribbean Sorrel Drink", ml:"Sorrel Drink", cat:"Drinks", serving:"1 glass · 300 ml", grams:300, kcal:180, p:4, c:36, f:2, fibre:3, sugar:24, sodium:180, tone:0, desc:"Spiced hibiscus drink steeped with ginger, clove and cinnamon."},

  {id:"yerbaMate", name:"Yerba Mate", ml:"Yerba Mate", cat:"Drinks", serving:"1 gourd · 300 ml", grams:300, kcal:105, p:2, c:18, f:3, fibre:0, sugar:16, sodium:45, tone:3, desc:"South American herbal infusion shared from a gourd with a metal straw."},

  /* ── Expanded pantry · Desserts ── */
  {id:"tresLeches", name:"Tres Leches Cake", ml:"Pastel de Tres Leches", cat:"Desserts", serving:"1 slice · 140 g", grams:140, kcal:490, p:7, c:63, f:23, fibre:2, sugar:42, sodium:252, tone:5, desc:"Airy sponge cake soaked in three milks and topped with whipped cream."},

  {id:"caramelFlan", name:"Latin Caramel Flan", ml:"Flan de Caramelo", cat:"Desserts", serving:"1 slice · 140 g", grams:140, kcal:252, p:6, c:39, f:8, fibre:1, sugar:28, sodium:126, tone:1, desc:"Silky baked custard glazed with amber caramel sauce and served chilled."},

  {id:"arrozConLeche", name:"Arroz con Leche", ml:"Arroz con Leche", cat:"Desserts", serving:"1 bowl · 220 g", grams:220, kcal:396, p:10, c:62, f:13, fibre:2, sugar:44, sodium:198, tone:1, desc:"Creamy Latin rice pudding with cinnamon, lemon zest and sweet milk."},

  {id:"panDeMuerto", name:"Pan de Muerto", ml:"Pan de Muerto", cat:"Desserts", serving:"1 piece · 120 g", grams:120, kcal:324, p:7, c:46, f:13, fibre:2, sugar:22, sodium:180, tone:1, desc:"Mexican sweet bread with orange blossom sugar and bone-shaped decorations."},

  {id:"concha", name:"Concha (Mexican Sweet Bread)", ml:"Concha", cat:"Desserts", serving:"1 piece · 100 g", grams:100, kcal:270, p:6, c:38, f:11, fibre:2, sugar:18, sodium:150, tone:1, desc:"Soft Mexican sweet roll topped with a crisp sugar shell pattern."},

  {id:"bunuelos", name:"Mexican Buñuelos", ml:"Buñuelos", cat:"Desserts", serving:"2 pieces · 120 g", grams:120, kcal:408, p:5, c:55, f:19, fibre:1, sugar:24, sodium:108, tone:1, desc:"Thin crisp fried dough discs dusted with cinnamon sugar and piloncillo syrup."},

  {id:"quindim", name:"Quindim", ml:"Quindim", cat:"Desserts", serving:"1 piece · 90 g", grams:90, kcal:162, p:4, c:25, f:5, fibre:1, sugar:18, sodium:81, tone:1, desc:"Shiny Brazilian egg yolk and coconut custard baked golden in little moulds."},

  {id:"suspiroLimena", name:"Suspiro a la Limeña", ml:"Suspiro a la Limeña", cat:"Desserts", serving:"1 cup · 160 g", grams:160, kcal:288, p:7, c:45, f:10, fibre:2, sugar:32, sodium:144, tone:5, desc:"Peruvian caramel manjar pudding crowned with toasted meringue and cinnamon."},

  {id:"picarones", name:"Picarones", ml:"Picarones", cat:"Desserts", serving:"3 pieces · 180 g", grams:180, kcal:612, p:8, c:83, f:28, fibre:2, sugar:36, sodium:162, tone:1, desc:"Peruvian squash and sweet potato fritters drizzled with spiced chancaca syrup."},

  {id:"pastelitosGuayaba", name:"Guava Pastelitos", ml:"Pastelitos de Guayaba", cat:"Desserts", serving:"2 pieces · 140 g", grams:140, kcal:532, p:8, c:59, f:29, fibre:3, sugar:25, sodium:308, tone:1, desc:"Flaky puff pastry pockets filled with sweet guava paste and cream cheese."},

  {id:"tembleque", name:"Tembleque", ml:"Tembleque", cat:"Desserts", serving:"1 cup · 180 g", grams:180, kcal:324, p:8, c:50, f:11, fibre:2, sugar:36, sodium:162, tone:4, desc:"Puerto Rican coconut milk pudding dusted with cinnamon and chilled until set."},

  {id:"paletaMango", name:"Mango Chili Paleta", ml:"Paleta de Mango con Chile", cat:"Desserts", serving:"1 popsicle · 120 g", grams:120, kcal:264, p:5, c:34, f:13, fibre:1, sugar:30, sodium:84, tone:2, desc:"Frozen mango ice pop with chamoy and a spicy chili salt rim."},

  /* ── Expanded pantry · Chinese ── */
  {id:"asiaZhajiangmian", name:"Zhajiangmian", ml:"炸酱面", cat:"Chinese", serving:"1 bowl · 380 g", grams:380, kcal:627, p:25, c:91, f:19, fibre:8, sugar:15, sodium:1976, tone:5, desc:"Thick wheat noodles topped with savoury fermented bean and pork sauce."},

  {id:"asiaXiaoLongBao", name:"Xiao Long Bao", ml:"小笼包", cat:"Chinese", serving:"6 pieces · 180 g", grams:180, kcal:315, p:14, c:34, f:13, fibre:3, sugar:4, sodium:756, tone:1, desc:"Delicate steamed soup dumplings pleated by hand and served with vinegar."},

  {id:"asiaShengJianBao", name:"Sheng Jian Bao", ml:"生煎包", cat:"Chinese", serving:"4 pieces · 220 g", grams:220, kcal:385, p:18, c:42, f:15, fibre:4, sugar:4, sodium:924, tone:2, desc:"Pan-fried pork buns with crisp bottoms and molten soup inside."},

  {id:"asiaWontonNoodles", name:"Wonton Noodles", ml:"云吞面", cat:"Chinese", serving:"1 bowl · 400 g", grams:400, kcal:320, p:16, c:40, f:9, fibre:5, sugar:6, sodium:1680, tone:4, desc:"Springy egg noodles in clear broth with plump pork wontons."},

  {id:"asiaTwiceCookedPork", name:"Twice-Cooked Pork", ml:"回锅肉", cat:"Chinese", serving:"1 plate · 300 g", grams:300, kcal:585, p:45, c:33, f:32, fibre:4, sugar:10, sodium:1680, tone:2, desc:"Sliced pork belly wok-tossed with leeks, chilli bean paste and garlic."},

  {id:"asiaDryFriedGreenBeans", name:"Dry-Fried Green Beans", ml:"干煸四季豆", cat:"Chinese", serving:"1 plate · 250 g", grams:250, kcal:350, p:12, c:32, f:20, fibre:6, sugar:9, sodium:1350, tone:0, desc:"Blistered green beans stir-fried with minced pork, garlic and dried chillies."},

  {id:"asiaFishFragrantEggplant", name:"Fish-Fragrant Eggplant", ml:"鱼香茄子", cat:"Chinese", serving:"1 bowl · 300 g", grams:300, kcal:420, p:15, c:39, f:24, fibre:8, sugar:10, sodium:1620, tone:6, desc:"Silky braised eggplant in a sweet, sour and spicy garlic sauce."},

  {id:"asiaTomatoEggStirFry", name:"Tomato and Egg Stir-Fry", ml:"番茄炒蛋", cat:"Chinese", serving:"1 plate · 280 g", grams:280, kcal:434, p:31, c:6, f:31, fibre:1, sugar:2, sodium:952, tone:3, desc:"Soft scrambled eggs folded with juicy tomatoes and scallions."},

  {id:"asiaRedBraisedPorkBelly", name:"Red-Braised Pork Belly", ml:"红烧肉", cat:"Chinese", serving:"1 bowl · 300 g", grams:300, kcal:705, p:57, c:18, f:46, fibre:4, sugar:9, sodium:1440, tone:5, desc:"Caramelised pork belly slow-braised in soy, rock sugar and star anise."},

  {id:"asiaBeggarsChicken", name:"Beggar's Chicken", ml:"叫花鸡", cat:"Chinese", serving:"half chicken · 450 g", grams:450, kcal:878, p:68, c:50, f:47, fibre:7, sugar:16, sodium:2520, tone:1, desc:"Whole chicken wrapped in lotus leaves and clay, then slow-baked."},

  {id:"asiaSaltBakedChicken", name:"Salt-Baked Chicken", ml:"盐焗鸡", cat:"Chinese", serving:"quarter chicken · 320 g", grams:320, kcal:528, p:86, c:3, f:19, fibre:1, sugar:2, sodium:1152, tone:4, desc:"Tender bone-in chicken baked in a fragrant salt crust."},

  {id:"asiaWhiteCutChicken", name:"White Cut Chicken", ml:"白切鸡", cat:"Chinese", serving:"quarter chicken · 320 g", grams:320, kcal:528, p:86, c:3, f:19, fibre:1, sugar:2, sodium:1152, tone:0, desc:"Poached chicken served cold with ginger scallion dipping oil."},

  {id:"asiaCantoneseRoastDuck", name:"Cantonese Roast Duck", ml:"广式烧鸭", cat:"Chinese", serving:"quarter duck · 320 g", grams:320, kcal:624, p:48, c:35, f:34, fibre:5, sugar:11, sodium:1792, tone:5, desc:"Lacquered roast duck with crackling skin and rich plum sauce."},

  {id:"asiaSoySauceChicken", name:"Soy Sauce Chicken", ml:"豉油鸡", cat:"Chinese", serving:"quarter chicken · 320 g", grams:320, kcal:624, p:48, c:35, f:34, fibre:5, sugar:11, sodium:1792, tone:6, desc:"Silky chicken gently poached in aromatic sweet soy master stock."},

  {id:"asiaSteamedSeaBass", name:"Cantonese Steamed Sea Bass", ml:"清蒸鲈鱼", cat:"Chinese", serving:"1 whole fish · 450 g", grams:450, kcal:675, p:108, c:4, f:25, fibre:1, sugar:3, sodium:1620, tone:4, desc:"Fresh sea bass steamed with ginger, scallions and hot sizzling oil."},

  {id:"asiaGingerScallionLobster", name:"Ginger Scallion Lobster", ml:"姜葱龙虾", cat:"Chinese", serving:"1 lobster · 450 g", grams:450, kcal:922, p:81, c:45, f:45, fibre:5, sugar:7, sodium:2250, tone:2, desc:"Wok-fried lobster pieces tossed in a glossy ginger scallion sauce."},

  {id:"asiaSaltPepperTofu", name:"Salt and Pepper Tofu", ml:"椒盐豆腐", cat:"Chinese", serving:"1 plate · 220 g", grams:220, kcal:330, p:26, c:13, f:19, fibre:3, sugar:6, sodium:792, tone:3, desc:"Golden tofu cubes tossed with garlic, spring onion and spiced salt."},

  {id:"asiaSichuanBoiledFish", name:"Sichuan Boiled Fish", ml:"水煮鱼", cat:"Chinese", serving:"1 bowl · 450 g", grams:450, kcal:540, p:63, c:27, f:22, fibre:7, sugar:11, sodium:1890, tone:2, desc:"Poached fish fillets submerged in fiery chilli oil with Sichuan peppercorns."},

  {id:"asiaChongqingSpicyChicken", name:"Chongqing Spicy Chicken", ml:"重庆辣子鸡", cat:"Chinese", serving:"1 plate · 280 g", grams:280, kcal:742, p:59, c:34, f:42, fibre:3, sugar:4, sodium:1568, tone:2, desc:"Crispy chicken bits buried under dried chillies and roasted Sichuan peppercorns."},

  {id:"asiaCuminLambStirFry", name:"Cumin Lamb Stir-Fry", ml:"孜然羊肉", cat:"Chinese", serving:"1 plate · 300 g", grams:300, kcal:585, p:45, c:33, f:32, fibre:4, sugar:10, sodium:1680, tone:5, desc:"Sliced lamb wok-seared with cumin seeds, onion and fresh coriander."},

  {id:"asiaYangzhouFriedRice", name:"Yangzhou Fried Rice", ml:"扬州炒饭", cat:"Chinese", serving:"1 plate · 400 g", grams:400, kcal:740, p:20, c:108, f:26, fibre:7, sugar:8, sodium:1920, tone:1, desc:"Fluffy fried rice with shrimp, char siu, egg and sweet peas."},

  {id:"asiaCantoneseClaypotRice", name:"Cantonese Claypot Rice", ml:"煲仔饭", cat:"Chinese", serving:"1 pot · 450 g", grams:450, kcal:675, p:36, c:99, f:17, fibre:5, sugar:16, sodium:1980, tone:5, desc:"Crisp-bottomed rice steamed in a claypot with cured meats and greens."},

  {id:"asiaScallionPancake", name:"Scallion Pancake", ml:"葱油饼", cat:"Chinese", serving:"1 pancake · 150 g", grams:150, kcal:450, p:10, c:63, f:16, fibre:4, sugar:2, sodium:630, tone:3, desc:"Flaky pan-fried flatbread layered with scallion oil and sesame seeds."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"asiaJianbing", name:"Jianbing", ml:"煎饼果子", cat:"Breakfast", serving:"1 roll · 220 g", grams:220, kcal:451, p:22, c:51, f:18, fibre:6, sugar:6, sodium:1012, tone:1, desc:"Crispy Chinese breakfast crepe filled with egg, cracker and hoisin."},

  {id:"asiaYoutiao", name:"Youtiao", ml:"油条", cat:"Breakfast", serving:"2 sticks · 120 g", grams:120, kcal:336, p:7, c:36, f:18, fibre:3, sugar:3, sodium:504, tone:3, desc:"Airy deep-fried dough sticks, best dunked into hot soy milk."},

  /* ── Expanded pantry · Drinks ── */
  {id:"asiaFreshSoyMilk", name:"Fresh Soy Milk", ml:"豆浆", cat:"Drinks", serving:"1 glass · 300 ml", grams:300, kcal:180, p:4, c:36, f:2, fibre:3, sugar:24, sodium:180, tone:1, desc:"Warm freshly blended soybean milk, lightly sweetened and gently smooth."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"asiaFishCongee", name:"Fish Congee", ml:"鱼片粥", cat:"Breakfast", serving:"1 bowl · 380 g", grams:380, kcal:285, p:15, c:42, f:6, fibre:3, sugar:4, sodium:1216, tone:4, desc:"Silky rice porridge simmered with ginger and tender white fish slices."},

  /* ── Expanded pantry · Desserts ── */
  {id:"asiaEggTart", name:"Egg Tart", ml:"蛋挞", cat:"Desserts", serving:"1 tart · 65 g", grams:65, kcal:247, p:4, c:27, f:14, fibre:1, sugar:12, sodium:143, tone:5, desc:"Flaky pastry shell filled with trembling golden egg custard."},

  {id:"asiaMangoPomeloSago", name:"Mango Pomelo Sago", ml:"杨枝甘露", cat:"Desserts", serving:"1 bowl · 300 g", grams:300, kcal:540, p:14, c:84, f:18, fibre:3, sugar:60, sodium:270, tone:1, desc:"Chilled mango cream loaded with pomelo sacs and chewy sago pearls."},

  {id:"asiaJianDui", name:"Jian Dui (Sesame Balls)", ml:"煎堆", cat:"Desserts", serving:"3 pieces · 120 g", grams:120, kcal:408, p:5, c:55, f:19, fibre:1, sugar:24, sodium:108, tone:3, desc:"Glossy fried glutinous rice balls rolled in sesame and filled with lotus paste."},

  /* ── Expanded pantry · Drinks ── */
  {id:"asiaHongKongMilkTea", name:"Hong Kong Milk Tea", ml:"港式奶茶", cat:"Drinks", serving:"1 cup · 250 ml", grams:250, kcal:88, p:2, c:15, f:2, fibre:0, sugar:14, sodium:38, tone:4, desc:"Strong black tea blended with evaporated milk for a velvety finish."},

  /* ── Expanded pantry · Chinese ── */
  {id:"asiaPineappleBun", name:"Pineapple Bun", ml:"菠萝包", cat:"Chinese", serving:"1 bun · 90 g", grams:90, kcal:324, p:5, c:43, f:14, fibre:2, sugar:22, sodium:225, tone:1, desc:"Soft milk bun capped with a crackling sweet cookie crust."},

  {id:"asiaBeefBrisketNoodles", name:"Beef Brisket Noodles", ml:"牛腩面", cat:"Chinese", serving:"1 bowl · 450 g", grams:450, kcal:360, p:18, c:45, f:10, fibre:5, sugar:7, sodium:1890, tone:5, desc:"Braised beef brisket and tendon served over springy egg noodles in broth."},

  {id:"asiaOrangeChicken", name:"Orange Chicken", ml:"陈皮鸡", cat:"Chinese", serving:"1 plate · 300 g", grams:300, kcal:795, p:63, c:36, f:45, fibre:4, sugar:4, sodium:1680, tone:1, desc:"Crisp chicken pieces glazed in a bright citrusy sweet chilli sauce."},

  {id:"asiaGeneralTsoChicken", name:"General Tso's Chicken", ml:"左宗棠鸡", cat:"Chinese", serving:"1 plate · 300 g", grams:300, kcal:795, p:63, c:36, f:45, fibre:4, sugar:4, sodium:1680, tone:2, desc:"Crunchy battered chicken coated in a sticky sweet and savoury glaze."},

  /* ── Expanded pantry · Soups ── */
  {id:"asiaEggDropSoup", name:"Egg Drop Soup", ml:"蛋花汤", cat:"Soups", serving:"1 bowl · 300 ml", grams:300, kcal:135, p:9, c:15, f:4, fibre:2, sugar:5, sodium:1080, tone:1, desc:"Comforting clear broth with wispy ribbons of silky egg."},

  /* ── Expanded pantry · Japanese ── */
  {id:"asiaOyakodon", name:"Oyakodon", ml:"親子丼", cat:"Japanese", serving:"1 bowl · 420 g", grams:420, kcal:630, p:34, c:92, f:16, fibre:5, sugar:15, sodium:1848, tone:1, desc:"Silky chicken and egg simmered in sweet dashi and ladled over rice."},

  {id:"asiaGyudon", name:"Gyudon", ml:"牛丼", cat:"Japanese", serving:"1 bowl · 420 g", grams:420, kcal:630, p:34, c:92, f:16, fibre:5, sugar:15, sodium:1848, tone:5, desc:"Thinly sliced beef and onions simmered in sweet soy over warm rice."},

  {id:"asiaKatsudon", name:"Katsudon", ml:"カツ丼", cat:"Japanese", serving:"1 bowl · 450 g", grams:450, kcal:1080, p:63, c:81, f:56, fibre:8, sugar:11, sodium:2160, tone:2, desc:"Crispy breaded pork cutlet and eggs simmered together over steamed rice."},

  {id:"asiaUnadon", name:"Unadon", ml:"鰻丼", cat:"Japanese", serving:"1 bowl · 400 g", grams:400, kcal:600, p:32, c:88, f:15, fibre:5, sugar:14, sodium:1760, tone:5, desc:"Glazed grilled eel brushed with sweet tare sauce over steamed rice."},

  {id:"asiaIkuraDon", name:"Salmon Roe Donburi", ml:"いくら丼", cat:"Japanese", serving:"1 bowl · 380 g", grams:380, kcal:589, p:34, c:87, f:12, fibre:6, sugar:6, sodium:1596, tone:2, desc:"Glossy salmon roe and shiso leaves piled over warm sushi rice."},

  {id:"asiaTekkaMaki", name:"Tekka Maki", ml:"鉄火巻", cat:"Japanese", serving:"6 pieces · 180 g", grams:180, kcal:288, p:13, c:47, f:6, fibre:2, sugar:9, sodium:720, tone:6, desc:"Simple tuna rolls wrapped in nori with seasoned sushi rice."},

  {id:"asiaCaliforniaRoll", name:"California Roll", ml:"カリフォルニアロール", cat:"Japanese", serving:"8 pieces · 220 g", grams:220, kcal:352, p:15, c:57, f:7, fibre:3, sugar:11, sodium:880, tone:1, desc:"Crab, avocado and cucumber rolled inside-out with toasted sesame seeds."},

  {id:"asiaInariSushi", name:"Inari Sushi", ml:"いなり寿司", cat:"Japanese", serving:"2 pieces · 150 g", grams:150, kcal:218, p:10, c:36, f:4, fibre:2, sugar:6, sodium:540, tone:3, desc:"Sweet fried tofu pouches stuffed with sesame-flecked sushi rice."},

  {id:"asiaNigiriSet", name:"Nigiri Sushi Set", ml:"握り寿司", cat:"Japanese", serving:"8 pieces · 300 g", grams:300, kcal:435, p:20, c:72, f:8, fibre:4, sugar:12, sodium:1080, tone:4, desc:"Chef-selected slices of raw fish pressed onto hand-shaped sushi rice."},

  {id:"asiaMisoRamen", name:"Miso Ramen", ml:"味噌ラーメン", cat:"Japanese", serving:"1 bowl · 550 g", grams:550, kcal:632, p:33, c:77, f:23, fibre:8, sugar:11, sodium:2640, tone:2, desc:"Springy noodles in savoury miso broth topped with pork and corn."},

  {id:"asiaTonkotsuRamen", name:"Tonkotsu Ramen", ml:"豚骨ラーメン", cat:"Japanese", serving:"1 bowl · 550 g", grams:550, kcal:632, p:33, c:77, f:23, fibre:8, sugar:11, sodium:2640, tone:5, desc:"Rich creamy pork bone broth with chashu, soft egg and scallions."},

  {id:"asiaTantanmen", name:"Tantanmen", ml:"担々麺", cat:"Japanese", serving:"1 bowl · 520 g", grams:520, kcal:598, p:31, c:73, f:22, fibre:8, sugar:10, sodium:2496, tone:2, desc:"Sesame-rich spicy noodle soup topped with savoury minced pork."},

  {id:"asiaZaruSoba", name:"Zaru Soba", ml:"ざるそば", cat:"Japanese", serving:"1 tray · 350 g", grams:350, kcal:508, p:18, c:88, f:10, fibre:6, sugar:14, sodium:1540, tone:0, desc:"Chilled buckwheat noodles served on bamboo with dipping sauce."},

  {id:"asiaYakisoba", name:"Yakisoba", ml:"焼きそば", cat:"Japanese", serving:"1 plate · 380 g", grams:380, kcal:722, p:23, c:103, f:25, fibre:8, sugar:11, sodium:2128, tone:2, desc:"Griddled egg noodles stir-fried with pork, cabbage and tangy sauce."},

  {id:"asiaKitsuneUdon", name:"Kitsune Udon", ml:"きつねうどん", cat:"Japanese", serving:"1 bowl · 480 g", grams:480, kcal:600, p:24, c:101, f:12, fibre:9, sugar:14, sodium:2496, tone:4, desc:"Thick udon noodles in clear broth topped with sweet fried tofu."},

  {id:"asiaChawanmushi", name:"Chawanmushi", ml:"茶碗蒸し", cat:"Japanese", serving:"1 cup · 220 g", grams:220, kcal:341, p:24, c:4, f:24, fibre:1, sugar:2, sodium:748, tone:3, desc:"Steamed egg custard with shrimp, shiitake and ginkgo nuts."},

  {id:"asiaAgedashiTofu", name:"Agedashi Tofu", ml:"揚げ出し豆腐", cat:"Japanese", serving:"4 pieces · 220 g", grams:220, kcal:330, p:26, c:13, f:19, fibre:3, sugar:6, sodium:792, tone:5, desc:"Lightly fried tofu in warm dashi broth topped with bonito flakes."},

  {id:"asiaChickenNanban", name:"Chicken Nanban", ml:"チキン南蛮", cat:"Japanese", serving:"1 plate · 320 g", grams:320, kcal:848, p:67, c:38, f:48, fibre:4, sugar:5, sodium:1792, tone:2, desc:"Crispy chicken glazed with sweet vinegar and creamy tartar sauce."},

  {id:"asiaKatsuCurry", name:"Katsu Curry", ml:"カツカレー", cat:"Japanese", serving:"1 plate · 480 g", grams:480, kcal:1152, p:67, c:86, f:60, fibre:9, sugar:12, sodium:2304, tone:1, desc:"Golden fried pork cutlet served beside rice and thick curry sauce."},

  {id:"asiaTamagoSando", name:"Tamago Sando", ml:"たまごサンド", cat:"Japanese", serving:"1 sandwich · 160 g", grams:160, kcal:360, p:14, c:42, f:14, fibre:4, sugar:6, sodium:768, tone:0, desc:"Soft Japanese milk bread filled with creamy chopped egg mayonnaise."},

  {id:"asiaSukiyaki", name:"Sukiyaki", ml:"すき焼き", cat:"Japanese", serving:"1 pot · 450 g", grams:450, kcal:675, p:36, c:99, f:17, fibre:5, sugar:16, sodium:1980, tone:5, desc:"Thin beef, tofu and vegetables simmered in sweet soy broth."},

  /* ── Expanded pantry · Snacks ── */
  {id:"asiaTaiyaki", name:"Taiyaki", ml:"たい焼き", cat:"Snacks", serving:"1 fish cake · 130 g", grams:130, kcal:468, p:8, c:62, f:21, fibre:2, sugar:31, sodium:325, tone:4, desc:"Fish-shaped griddled cake stuffed with sweet red bean paste."},

  /* ── Expanded pantry · Desserts ── */
  {id:"asiaHanamiDango", name:"Hanami Dango", ml:"花見団子", cat:"Desserts", serving:"1 skewer · 90 g", grams:90, kcal:162, p:3, c:34, f:1, fibre:1, sugar:2, sodium:252, tone:6, desc:"Chewy rice dumplings in pink, white and green on a bamboo skewer."},

  {id:"asiaMatchaSoftServe", name:"Matcha Soft Serve", ml:"抹茶ソフトクリーム", cat:"Desserts", serving:"1 cone · 180 g", grams:180, kcal:396, p:7, c:50, f:20, fibre:1, sugar:45, sodium:126, tone:0, desc:"Smooth green tea soft serve with a gentle bittersweet finish."},

  {id:"asiaCastella", name:"Castella", ml:"カステラ", cat:"Desserts", serving:"1 slice · 80 g", grams:80, kcal:216, p:5, c:30, f:9, fibre:2, sugar:14, sodium:120, tone:1, desc:"Moist Portuguese-inspired sponge cake sweetened with honey and mirin."},

  /* ── Expanded pantry · Drinks ── */
  {id:"asiaRamune", name:"Ramune", ml:"ラムネ", cat:"Drinks", serving:"1 bottle · 200 ml", grams:200, kcal:110, p:1, c:26, f:0, fibre:1, sugar:22, sodium:40, tone:4, desc:"Fizzy Japanese lemonade sealed with a glass marble stopper."},

  {id:"asiaAmazake", name:"Amazake", ml:"甘酒", cat:"Drinks", serving:"1 cup · 200 ml", grams:200, kcal:120, p:2, c:24, f:2, fibre:2, sugar:16, sodium:120, tone:1, desc:"Sweet, low-alcohol fermented rice drink served warm and gently spiced."},

  /* ── Expanded pantry · Snacks ── */
  {id:"asiaSenbei", name:"Senbei Rice Crackers", ml:"煎餅", cat:"Snacks", serving:"3 pieces · 40 g", grams:40, kcal:88, p:2, c:13, f:3, fibre:1, sugar:1, sodium:144, tone:3, desc:"Crunchy glazed rice crackers with a savoury soy and seaweed coating."},

  /* ── Expanded pantry · Korean ── */
  {id:"asiaGimbap", name:"Gimbap", ml:"김밥", cat:"Korean", serving:"8 pieces · 300 g", grams:300, kcal:480, p:21, c:78, f:10, fibre:4, sugar:15, sodium:1200, tone:1, desc:"Seaweed rice rolls packed with egg, carrot, spinach and pickled radish."},

  {id:"asiaKimchiJjigae", name:"Kimchi Jjigae", ml:"김치찌개", cat:"Korean", serving:"1 bowl · 420 g", grams:420, kcal:357, p:15, c:38, f:17, fibre:6, sugar:13, sodium:1596, tone:2, desc:"Bubbling kimchi stew with pork, tofu and scallions in spicy broth."},

  /* ── Expanded pantry · Soups ── */
  {id:"asiaSundubuJjigae", name:"Sundubu Jjigae", ml:"순두부찌개", cat:"Soups", serving:"1 bowl · 420 g", grams:420, kcal:357, p:15, c:38, f:17, fibre:6, sugar:13, sodium:1596, tone:2, desc:"Soft silken tofu stew with seafood, egg and gochugaru in spicy broth."},

  /* ── Expanded pantry · Korean ── */
  {id:"asiaDolsotBibimbap", name:"Dolsot Bibimbap", ml:"돌솥비빔밥", cat:"Korean", serving:"1 bowl · 450 g", grams:450, kcal:630, p:32, c:86, f:19, fibre:11, sugar:11, sodium:1710, tone:5, desc:"Rice, vegetables and beef served sizzling in a hot stone bowl."},

  {id:"asiaBuldak", name:"Buldak Spicy Chicken", ml:"불닭", cat:"Korean", serving:"1 plate · 320 g", grams:320, kcal:624, p:48, c:35, f:34, fibre:5, sugar:11, sodium:1792, tone:2, desc:"Fiery stir-fried chicken glazed with sweet-hot gochujang and melted cheese."},

  {id:"asiaDakgalbi", name:"Dakgalbi", ml:"닭갈비", cat:"Korean", serving:"1 pan · 350 g", grams:350, kcal:682, p:52, c:38, f:37, fibre:5, sugar:12, sodium:1960, tone:6, desc:"Spicy marinated chicken stir-fried with cabbage, rice cakes and sweet potato."},

  {id:"asiaGalbi", name:"Galbi Beef Short Ribs", ml:"갈비", cat:"Korean", serving:"1 plate · 320 g", grams:320, kcal:720, p:77, c:10, f:43, fibre:3, sugar:5, sodium:1408, tone:5, desc:"Sweet soy-marinated beef short ribs grilled over charcoal until caramelised."},

  {id:"asiaSamgyeopsal", name:"Samgyeopsal", ml:"삼겹살", cat:"Korean", serving:"1 plate · 300 g", grams:300, kcal:675, p:72, c:9, f:40, fibre:2, sugar:4, sodium:1320, tone:1, desc:"Thick pork belly slices grilled at the table for lettuce wraps."},

  {id:"asiaNaengmyeon", name:"Naengmyeon", ml:"냉면", cat:"Korean", serving:"1 bowl · 450 g", grams:450, kcal:360, p:18, c:45, f:10, fibre:5, sugar:7, sodium:1890, tone:4, desc:"Chilled buckwheat noodles in icy beef broth with cucumber and egg."},

  {id:"asiaJajangmyeon", name:"Jajangmyeon", ml:"짜장면", cat:"Korean", serving:"1 bowl · 500 g", grams:500, kcal:825, p:32, c:120, f:25, fibre:11, sugar:20, sodium:2600, tone:6, desc:"Chewy noodles coated in rich black bean sauce with pork and vegetables."},

  {id:"asiaJjamppong", name:"Jjamppong", ml:"짬뽕", cat:"Korean", serving:"1 bowl · 550 g", grams:550, kcal:440, p:22, c:55, f:12, fibre:7, sugar:8, sodium:2310, tone:2, desc:"Spicy seafood noodle soup loaded with mussels, squid and vegetables."},

  {id:"asiaHaemulPajeon", name:"Haemul Pajeon", ml:"해물파전", cat:"Korean", serving:"1 pancake · 250 g", grams:250, kcal:388, p:28, c:5, f:28, fibre:1, sugar:2, sodium:850, tone:1, desc:"Crispy scallion pancake studded with squid, shrimp and green onions."},

  {id:"asiaKoreanMandu", name:"Korean Mandu", ml:"만두", cat:"Korean", serving:"5 pieces · 200 g", grams:200, kcal:380, p:16, c:46, f:14, fibre:4, sugar:4, sodium:880, tone:3, desc:"Pan-fried Korean dumplings filled with pork, kimchi and glass noodles."},

  {id:"asiaGyeranjjim", name:"Gyeranjjim", ml:"계란찜", cat:"Korean", serving:"1 bowl · 250 g", grams:250, kcal:388, p:28, c:5, f:28, fibre:1, sugar:2, sodium:850, tone:1, desc:"Fluffy steamed egg custard served bubbling hot in an earthenware bowl."},

  /* ── Expanded pantry · Snacks ── */
  {id:"asiaKoreanCornDog", name:"Korean Corn Dog", ml:"한국식 핫도그", cat:"Snacks", serving:"1 piece · 140 g", grams:140, kcal:392, p:8, c:42, f:21, fibre:4, sugar:4, sodium:588, tone:1, desc:"Crisp batter-coated hot dog with stretchy mozzarella and sweet sauce."},

  /* ── Expanded pantry · Drinks ── */
  {id:"asiaYujaTea", name:"Yuja Tea", ml:"유자차", cat:"Drinks", serving:"1 mug · 250 ml", grams:250, kcal:88, p:2, c:15, f:2, fibre:0, sugar:14, sodium:38, tone:4, desc:"Fragrant citron tea with a balance of tartness and honey sweetness."},

  {id:"asiaSikhye", name:"Sikhye", ml:"식혜", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:150, p:3, c:30, f:2, fibre:2, sugar:20, sodium:150, tone:1, desc:"Sweet chilled rice punch with soft rice grains floating in malt water."},

  {id:"asiaSujeonggwa", name:"Sujeonggwa", ml:"수정과", cat:"Drinks", serving:"1 cup · 250 ml", grams:250, kcal:150, p:3, c:30, f:2, fibre:2, sugar:20, sodium:150, tone:5, desc:"Cinnamon and ginger punch garnished with chewy dried persimmon."},

  /* ── Expanded pantry · Desserts ── */
  {id:"asiaYakgwa", name:"Yakgwa", ml:"약과", cat:"Desserts", serving:"2 pieces · 60 g", grams:60, kcal:204, p:3, c:28, f:9, fibre:1, sugar:12, sodium:54, tone:1, desc:"Honey-soaked flower-shaped cookies made from wheat flour and sesame oil."},

  {id:"asiaInjeolmi", name:"Injeolmi", ml:"인절미", cat:"Desserts", serving:"4 pieces · 120 g", grams:120, kcal:216, p:4, c:46, f:2, fibre:2, sugar:2, sodium:336, tone:5, desc:"Chewy rice cakes coated generously with nutty roasted soybean powder."},

  /* ── Expanded pantry · Drinks ── */
  {id:"asiaKoreanBananaMilk", name:"Korean Banana Milk", ml:"바나나맛 우유", cat:"Drinks", serving:"1 bottle · 240 ml", grams:240, kcal:168, p:5, c:31, f:3, fibre:3, sugar:24, sodium:60, tone:1, desc:"Sweet creamy banana-flavoured milk in a classic small plastic bottle."},

  /* ── Expanded pantry · Thai ── */
  {id:"asiaMassamanCurry", name:"Massaman Curry", ml:"แกงมัสมั่น", cat:"Thai", serving:"1 bowl · 350 g", grams:350, kcal:472, p:24, c:28, f:30, fibre:6, sugar:12, sodium:1540, tone:5, desc:"Mild southern Thai curry with beef, potato, peanuts and warm spices."},

  {id:"asiaPanangCurry", name:"Panang Curry", ml:"แกงพะแนง", cat:"Thai", serving:"1 bowl · 320 g", grams:320, kcal:432, p:22, c:26, f:27, fibre:6, sugar:11, sodium:1408, tone:2, desc:"Thick creamy red curry with tender chicken and fragrant kaffir lime leaves."},

  {id:"asiaThaiRedCurry", name:"Thai Red Curry", ml:"แกงแดง", cat:"Thai", serving:"1 bowl · 320 g", grams:320, kcal:432, p:22, c:26, f:27, fibre:6, sugar:11, sodium:1408, tone:2, desc:"Spicy coconut red curry with chicken, bamboo shoots and sweet basil."},

  {id:"asiaThaiYellowCurry", name:"Thai Yellow Curry", ml:"แกงเหลือง", cat:"Thai", serving:"1 bowl · 320 g", grams:320, kcal:432, p:22, c:26, f:27, fibre:6, sugar:11, sodium:1408, tone:1, desc:"Gentle turmeric-scented coconut curry with chicken, potato and onion."},

  {id:"asiaKhaoSoi", name:"Khao Soi", ml:"ข้าวซอย", cat:"Thai", serving:"1 bowl · 480 g", grams:480, kcal:648, p:34, c:38, f:41, fibre:9, sugar:17, sodium:2112, tone:5, desc:"Northern Thai coconut curry noodles topped with crispy fried noodle nest."},

  {id:"asiaPadKeeMao", name:"Pad Kee Mao", ml:"ผัดขี้เมา", cat:"Thai", serving:"1 plate · 380 g", grams:380, kcal:627, p:25, c:91, f:19, fibre:8, sugar:15, sodium:1976, tone:2, desc:"Drunken noodles stir-fried with chicken, holy basil and fiery chillies."},

  {id:"asiaPadWoonSen", name:"Pad Woon Sen", ml:"ผัดวุ้นเส้น", cat:"Thai", serving:"1 plate · 350 g", grams:350, kcal:578, p:23, c:84, f:18, fibre:8, sugar:14, sodium:1820, tone:4, desc:"Glass noodles stir-fried with egg, chicken, tomato and crisp vegetables."},

  {id:"asiaLarbGai", name:"Larb Gai", ml:"ลาบไก่", cat:"Thai", serving:"1 plate · 250 g", grams:250, kcal:300, p:22, c:18, f:15, fibre:6, sugar:6, sodium:700, tone:3, desc:"Minced chicken salad tossed with lime, fish sauce, mint and toasted rice."},

  {id:"asiaNamTokBeef", name:"Nam Tok Beef", ml:"น้ำตกเนื้อ", cat:"Thai", serving:"1 plate · 250 g", grams:250, kcal:300, p:22, c:18, f:15, fibre:6, sugar:6, sodium:700, tone:6, desc:"Grilled beef salad with roasted rice powder, shallots, mint and lime."},

  {id:"asiaYumWoonSen", name:"Yum Woon Sen", ml:"ยำวุ้นเส้น", cat:"Thai", serving:"1 bowl · 300 g", grams:300, kcal:360, p:27, c:21, f:18, fibre:8, sugar:8, sodium:840, tone:4, desc:"Tangy glass noodle salad with shrimp, peanuts, coriander and lime dressing."},

  {id:"asiaCashewChickenStirFry", name:"Cashew Chicken Stir-Fry", ml:"ไก่ผัดเม็ดมะม่วง", cat:"Thai", serving:"1 plate · 320 g", grams:320, kcal:624, p:48, c:35, f:34, fibre:5, sugar:11, sodium:1792, tone:1, desc:"Stir-fried chicken with roasted cashews, dried chillies and sweet sauce."},

  {id:"asiaThaiFriedRice", name:"Thai Fried Rice", ml:"ข้าวผัด", cat:"Thai", serving:"1 plate · 400 g", grams:400, kcal:740, p:20, c:108, f:26, fibre:7, sugar:8, sodium:1920, tone:1, desc:"Jasmine rice wok-fried with egg, onion and tomato, served with cucumber."},

  {id:"asiaKhaoManGai", name:"Khao Man Gai", ml:"ข้าวมันไก่", cat:"Thai", serving:"1 plate · 450 g", grams:450, kcal:675, p:36, c:99, f:17, fibre:5, sugar:16, sodium:1980, tone:3, desc:"Poached chicken over garlic rice with ginger chilli dipping sauce."},

  {id:"asiaGaiYang", name:"Gai Yang", ml:"ไก่ย่าง", cat:"Thai", serving:"half chicken · 350 g", grams:350, kcal:578, p:94, c:4, f:21, fibre:1, sugar:2, sodium:1260, tone:5, desc:"Charcoal-grilled marinated chicken served with sticky rice and som tam."},

  {id:"asiaHorMokPla", name:"Hor Mok Pla", ml:"ห่อหมกปลา", cat:"Thai", serving:"1 portion · 250 g", grams:250, kcal:338, p:35, c:18, f:14, fibre:4, sugar:6, sodium:1075, tone:4, desc:"Steamed fish curry custard wrapped in banana leaf with coconut cream."},

  {id:"asiaPlaRadPrik", name:"Pla Rad Prik", ml:"ปลาราดพริก", cat:"Thai", serving:"1 plate · 320 g", grams:320, kcal:656, p:58, c:32, f:32, fibre:4, sugar:5, sodium:1600, tone:2, desc:"Crispy whole fish drenched in sweet, sour and spicy chilli sauce."},

  /* ── Expanded pantry · Desserts ── */
  {id:"asiaBuaLoi", name:"Bua Loi", ml:"บัวลอย", cat:"Desserts", serving:"1 bowl · 280 g", grams:280, kcal:504, p:13, c:78, f:17, fibre:3, sugar:56, sodium:252, tone:5, desc:"Warm coconut milk soup with colourful chewy rice balls and taro."},

  {id:"asiaTubTimKrob", name:"Tub Tim Krob", ml:"ทับทิมกรอบ", cat:"Desserts", serving:"1 bowl · 280 g", grams:280, kcal:504, p:13, c:78, f:17, fibre:3, sugar:56, sodium:252, tone:1, desc:"Crunchy water chestnut rubies in sweet coconut milk over crushed ice."},

  /* ── Expanded pantry · Drinks ── */
  {id:"asiaOliang", name:"Oliang", ml:"โอเลี้ยง", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:8, p:0, c:1, f:0, fibre:0, sugar:0, sodium:10, tone:6, desc:"Thai-style iced black coffee brewed with roasted grains and served sweet."},

  {id:"asiaNamManao", name:"Nam Manao", ml:"น้ำมะนาว", cat:"Drinks", serving:"1 glass · 300 ml", grams:300, kcal:165, p:1, c:39, f:1, fibre:2, sugar:33, sodium:60, tone:4, desc:"Refreshing Thai iced limeade sweetened with syrup and a pinch salt."},

  /* ── Expanded pantry · Thai ── */
  {id:"asiaBunCha", name:"Bun Cha", ml:"Bún chả", cat:"Thai", serving:"1 platter · 420 g", grams:420, kcal:630, p:34, c:92, f:16, fibre:5, sugar:15, sodium:1848, tone:5, desc:"Grilled pork patties and belly served with rice noodles, herbs and dipping broth."},

  {id:"asiaBunBoHue", name:"Bun Bo Hue", ml:"Bún bò Huế", cat:"Thai", serving:"1 bowl · 550 g", grams:550, kcal:440, p:22, c:55, f:12, fibre:7, sugar:8, sodium:2310, tone:2, desc:"Spicy lemongrass beef noodle soup with pork knuckle and shrimp paste."},

  {id:"asiaMiQuang", name:"Mi Quang", ml:"Mì Quảng", cat:"Thai", serving:"1 bowl · 450 g", grams:450, kcal:742, p:29, c:108, f:22, fibre:10, sugar:18, sodium:2340, tone:1, desc:"Turmeric noodles with shrimp, pork, peanuts and fragrant herb broth."},

  {id:"asiaBanhXeo", name:"Banh Xeo", ml:"Bánh xèo", cat:"Thai", serving:"1 pancake · 250 g", grams:250, kcal:575, p:16, c:82, f:20, fibre:4, sugar:22, sodium:950, tone:4, desc:"Crispy turmeric crepe filled with shrimp, pork bean sprouts and herbs."},

  {id:"asiaGoiCuon", name:"Goi Cuon", ml:"Gỏi cuốn", cat:"Thai", serving:"2 rolls · 200 g", grams:200, kcal:360, p:16, c:44, f:13, fibre:7, sugar:6, sodium:680, tone:0, desc:"Fresh rice paper rolls with shrimp, pork, vermicelli and peanut dipping sauce."},

  {id:"asiaBunThitNuong", name:"Bun Thit Nuong", ml:"Bún thịt nướng", cat:"Thai", serving:"1 bowl · 450 g", grams:450, kcal:652, p:22, c:112, f:14, fibre:8, sugar:18, sodium:1980, tone:1, desc:"Rice vermicelli bowl topped with lemongrass pork and pickled vegetables."},

  {id:"asiaComTam", name:"Com Tam", ml:"Cơm tấm", cat:"Thai", serving:"1 plate · 450 g", grams:450, kcal:675, p:36, c:99, f:17, fibre:5, sugar:16, sodium:1980, tone:5, desc:"Broken rice served with grilled pork chop, pickles and fish sauce."},

  {id:"asiaBoLucLac", name:"Bo Luc Lac", ml:"Bò lúc lắc", cat:"Thai", serving:"1 plate · 320 g", grams:320, kcal:624, p:48, c:35, f:34, fibre:5, sugar:11, sodium:1792, tone:2, desc:"Shaking beef cubes seared with garlic and served over watercress."},

  {id:"asiaThitKhoTrung", name:"Thit Kho Trung", ml:"Thịt kho trứng", cat:"Thai", serving:"1 bowl · 380 g", grams:380, kcal:893, p:72, c:23, f:59, fibre:6, sugar:11, sodium:1824, tone:5, desc:"Braised pork belly and boiled eggs in a sweet coconut caramel sauce."},

  /* ── Expanded pantry · Soups ── */
  {id:"asiaCanhChua", name:"Canh Chua", ml:"Canh chua", cat:"Soups", serving:"1 bowl · 400 g", grams:400, kcal:180, p:12, c:20, f:5, fibre:3, sugar:7, sodium:1440, tone:4, desc:"Vietnamese sweet and sour fish soup with tamarind, tomato and okra."},

  /* ── Expanded pantry · Thai ── */
  {id:"asiaBanhCuon", name:"Banh Cuon", ml:"Bánh cuốn", cat:"Thai", serving:"4 rolls · 240 g", grams:240, kcal:420, p:19, c:46, f:17, fibre:4, sugar:5, sodium:1008, tone:3, desc:"Delicate steamed rice rolls filled with pork and mushrooms, served warm."},

  {id:"asiaChaCaLaVong", name:"Cha Ca La Vong", ml:"Chả cá Lã Vọng", cat:"Thai", serving:"1 pan · 350 g", grams:350, kcal:525, p:84, c:4, f:19, fibre:1, sugar:2, sodium:1260, tone:1, desc:"Turmeric-marinated fish pan-fried with dill and scallions, served with noodles."},

  {id:"asiaGoiGa", name:"Goi Ga", ml:"Gỏi gà", cat:"Thai", serving:"1 bowl · 280 g", grams:280, kcal:336, p:25, c:20, f:17, fibre:7, sugar:7, sodium:784, tone:0, desc:"Shredded chicken salad with cabbage, herbs and tangy lime dressing."},

  /* ── Expanded pantry · Desserts ── */
  {id:"asiaCheBaMau", name:"Che Ba Mau", ml:"Chè ba màu", cat:"Desserts", serving:"1 bowl · 320 g", grams:320, kcal:576, p:14, c:90, f:19, fibre:3, sugar:64, sodium:288, tone:4, desc:"Three-colour bean and jelly dessert with coconut milk and crushed ice."},

  /* ── Expanded pantry · Drinks ── */
  {id:"asiaEggCoffee", name:"Egg Coffee", ml:"Cà phê trứng", cat:"Drinks", serving:"1 cup · 200 ml", grams:200, kcal:110, p:4, c:14, f:4, fibre:0, sugar:12, sodium:70, tone:5, desc:"Rich creamy egg yolk foam crowning strong Vietnamese coffee."},

  {id:"asiaCoconutCoffee", name:"Coconut Coffee", ml:"Cà phê dừa", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:138, p:4, c:18, f:5, fibre:0, sugar:15, sodium:88, tone:1, desc:"Iced coffee blended with creamy coconut milk and a touch of condensed milk."},

  /* ── Expanded pantry · Soups ── */
  {id:"asiaBakKutTeh", name:"Bak Kut Teh", ml:"肉骨茶", cat:"Soups", serving:"1 bowl · 450 g", grams:450, kcal:248, p:22, c:14, f:9, fibre:4, sugar:5, sodium:1710, tone:5, desc:"Peppery herbal pork rib soup simmered with garlic and served with rice."},

  /* ── Expanded pantry · Thai ── */
  {id:"asiaHokkienMee", name:"Hokkien Mee", ml:"福建面", cat:"Thai", serving:"1 plate · 420 g", grams:420, kcal:798, p:25, c:113, f:27, fibre:8, sugar:13, sodium:2352, tone:5, desc:"Egg noodles and rice vermicelli braised in smoky prawn stock with squid."},

  {id:"asiaPenangAssamLaksa", name:"Penang Assam Laksa", ml:"亚参叻沙", cat:"Thai", serving:"1 bowl · 450 g", grams:450, kcal:360, p:18, c:45, f:10, fibre:5, sugar:7, sodium:1890, tone:2, desc:"Tamarind fish noodle soup with pineapple, mint, onion and shrimp paste."},

  {id:"asiaMeeGorengMamak", name:"Mee Goreng Mamak", ml:"印度炒面", cat:"Thai", serving:"1 plate · 400 g", grams:400, kcal:760, p:24, c:108, f:26, fibre:8, sugar:12, sodium:2240, tone:2, desc:"Spicy Indian-Muslim fried noodles with potato, egg, tofu and tomato."},

  {id:"asiaMeeSiam", name:"Mee Siam", ml:"米暹", cat:"Thai", serving:"1 plate · 400 g", grams:400, kcal:580, p:20, c:100, f:12, fibre:7, sugar:16, sodium:1760, tone:4, desc:"Rice vermicelli in sweet tangy gravy topped with prawns, egg and lime."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"asiaRotiCanai", name:"Roti Canai", ml:"印度煎饼", cat:"Breakfast", serving:"1 piece · 130 g", grams:130, kcal:390, p:9, c:55, f:14, fibre:4, sugar:1, sodium:546, tone:1, desc:"Flaky layered flatbread griddled crisp, served with dal or curry."},

  /* ── Expanded pantry · Thai ── */
  {id:"asiaMurtabak", name:"Murtabak", ml:"印度肉饼", cat:"Thai", serving:"1 piece · 250 g", grams:250, kcal:650, p:18, c:90, f:25, fibre:10, sugar:4, sodium:1150, tone:5, desc:"Stuffed pan-fried flatbread packed with spiced minced mutton and onion."},

  {id:"asiaChilliCrab", name:"Chilli Crab", ml:"辣椒螃蟹", cat:"Thai", serving:"1 crab · 450 g", grams:450, kcal:608, p:63, c:32, f:26, fibre:7, sugar:11, sodium:1935, tone:2, desc:"Mud crab stir-fried in a sweet, tangy and spicy egg-thickened tomato gravy."},

  {id:"asiaCerealPrawns", name:"Cereal Prawns", ml:"麦片虾", cat:"Thai", serving:"1 plate · 300 g", grams:300, kcal:615, p:54, c:30, f:30, fibre:4, sugar:4, sodium:1500, tone:1, desc:"Crisp whole prawns wok-tossed with buttery oat cereal and curry leaves."},

  /* ── Expanded pantry · Drinks ── */
  {id:"asiaTehTarik", name:"Teh Tarik", ml:"拉茶", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:88, p:2, c:15, f:2, fibre:0, sugar:14, sodium:38, tone:4, desc:"Strong sweetened milk tea poured between cups to build a frothy top."},

  /* ── Expanded pantry · Desserts ── */
  {id:"asiaCendol", name:"Cendol", ml:"煎蕊", cat:"Desserts", serving:"1 bowl · 300 g", grams:300, kcal:540, p:14, c:84, f:18, fibre:3, sugar:60, sodium:270, tone:0, desc:"Shaved ice with pandan jelly droplets, red beans and gula melaka coconut milk."},

  {id:"asiaAisKacang", name:"Ais Kacang", ml:"红豆冰", cat:"Desserts", serving:"1 bowl · 320 g", grams:320, kcal:576, p:14, c:90, f:19, fibre:3, sugar:64, sodium:288, tone:4, desc:"Mountains of shaved ice with sweet corn, red beans, syrup and evaporated milk."},

  /* ── Expanded pantry · Snacks ── */
  {id:"asiaApamBalik", name:"Apam Balik", ml:"曼煎糕", cat:"Snacks", serving:"1 piece · 150 g", grams:150, kcal:345, p:10, c:50, f:12, fibre:2, sugar:14, sodium:570, tone:5, desc:"Turned Malaysian peanut pancake filled with crushed nuts and sweet corn."},

  /* ── Expanded pantry · Thai ── */
  {id:"asiaNasiUduk", name:"Nasi Uduk", ml:"Nasi uduk", cat:"Thai", serving:"1 plate · 420 g", grams:420, kcal:714, p:15, c:105, f:29, fibre:10, sugar:6, sodium:1260, tone:4, desc:"Fragrant coconut milk rice served with fried chicken, tempeh and sambal."},

  {id:"asiaMieAyam", name:"Mie Ayam", ml:"Mie ayam", cat:"Thai", serving:"1 bowl · 450 g", grams:450, kcal:742, p:29, c:108, f:22, fibre:10, sugar:18, sodium:2340, tone:1, desc:"Springy noodles topped with sweet soy chicken, wontons and mustard greens."},

  {id:"asiaMieGoreng", name:"Mie Goreng", ml:"Mie goreng", cat:"Thai", serving:"1 plate · 400 g", grams:400, kcal:760, p:24, c:108, f:26, fibre:8, sugar:12, sodium:2240, tone:5, desc:"Sweet soy fried noodles with chicken, cabbage, egg and crispy shallots."},

  {id:"asiaSiomay", name:"Siomay", ml:"Siomay", cat:"Thai", serving:"5 pieces · 250 g", grams:250, kcal:438, p:20, c:48, f:18, fibre:4, sugar:5, sodium:1050, tone:2, desc:"Steamed fish and tofu dumplings drenched in creamy peanut sauce."},

  {id:"asiaGadoGado", name:"Gado-Gado", ml:"Gado-gado", cat:"Thai", serving:"1 plate · 350 g", grams:350, kcal:420, p:32, c:24, f:21, fibre:9, sugar:9, sodium:980, tone:0, desc:"Blanched vegetables, tofu and egg dressed in rich peanut sauce."},

  /* ── Expanded pantry · Soups ── */
  {id:"asiaSotoAyam", name:"Soto Ayam", ml:"Soto ayam", cat:"Soups", serving:"1 bowl · 450 g", grams:450, kcal:248, p:22, c:14, f:9, fibre:4, sugar:5, sodium:1710, tone:1, desc:"Aromatic turmeric chicken soup with vermicelli, egg and lime."},

  /* ── Expanded pantry · Thai ── */
  {id:"asiaRawon", name:"Rawon", ml:"Rawon", cat:"Thai", serving:"1 bowl · 450 g", grams:450, kcal:878, p:90, c:22, f:50, fibre:7, sugar:9, sodium:1980, tone:5, desc:"Dark keluak-spiced beef stew with bean sprouts and fragrant herbs."},

  /* ── Expanded pantry · Snacks ── */
  {id:"asiaTempeMendoan", name:"Tempe Mendoan", ml:"Tempe mendoan", cat:"Snacks", serving:"4 pieces · 160 g", grams:160, kcal:448, p:10, c:48, f:24, fibre:4, sugar:4, sodium:672, tone:3, desc:"Thin battered tempeh slices fried briefly, tender inside with mild spice."},

  /* ── Expanded pantry · Desserts ── */
  {id:"asiaEsTeler", name:"Es Teler", ml:"Es teler", cat:"Desserts", serving:"1 bowl · 350 g", grams:350, kcal:630, p:16, c:98, f:21, fibre:4, sugar:70, sodium:315, tone:6, desc:"Iced coconut milk with avocado, jackfruit, young coconut and condensed milk."},

  {id:"asiaKlepon", name:"Klepon", ml:"Klepon", cat:"Desserts", serving:"5 pieces · 120 g", grams:120, kcal:216, p:4, c:46, f:2, fibre:2, sugar:2, sodium:336, tone:1, desc:"Green pandan rice balls filled with molten palm sugar and rolled in coconut."},

  /* ── Expanded pantry · Healthy ── */
  {id:"quinoaBuddhaBowl", name:"Quinoa Buddha Bowl", ml:"Quinoa Buddha Bowl", cat:"Healthy", serving:"1 bowl · 320 g", grams:320, kcal:448, p:18, c:61, f:14, fibre:12, sugar:6, sodium:768, tone:0, desc:"Fluffy quinoa topped with roasted vegetables, chickpeas and creamy tahini dressing."},

  {id:"grilledChickenQuinoaBowl", name:"Grilled Chicken Quinoa Bowl", ml:"Grilled Chicken Quinoa Bowl", cat:"Healthy", serving:"1 bowl · 350 g", grams:350, kcal:490, p:19, c:66, f:16, fibre:13, sugar:7, sodium:840, tone:0, desc:"Sliced grilled chicken, quinoa, avocado and greens with lemon herb dressing."},

  {id:"charredBroccoliGrainBowl", name:"Charred Broccoli Grain Bowl", ml:"Charred Broccoli Grain Bowl", cat:"Healthy", serving:"1 bowl · 300 g", grams:300, kcal:345, p:18, c:45, f:10, fibre:10, sugar:6, sodium:600, tone:0, desc:"Charred broccoli, brown rice, edamame and seeds with miso dressing."},

  {id:"paneerTikkaSaladBowl", name:"Paneer Tikka Salad Bowl", ml:"पनीर टिक्का सलाद बाउल", cat:"Healthy", serving:"1 bowl · 280 g", grams:280, kcal:336, p:25, c:20, f:17, fibre:7, sugar:7, sodium:784, tone:1, desc:"Smoky paneer tikka over crisp greens with mint yoghurt and onions."},

  {id:"roastedChickpeaSalad", name:"Roasted Chickpea Salad", ml:"Roasted Chickpea Salad", cat:"Healthy", serving:"1 bowl · 260 g", grams:260, kcal:351, p:13, c:47, f:12, fibre:9, sugar:6, sodium:676, tone:3, desc:"Spiced roasted chickpeas with cucumber, tomato, herbs and lemon vinaigrette."},

  {id:"smokedSalmonAvocadoSalad", name:"Smoked Salmon Avocado Salad", ml:"Smoked Salmon Avocado Salad", cat:"Healthy", serving:"1 plate · 240 g", grams:240, kcal:288, p:22, c:17, f:14, fibre:6, sugar:6, sodium:672, tone:4, desc:"Smoked salmon, creamy avocado, rocket and capers with lemon dressing."},

  {id:"mediterraneanChickpeaBowl", name:"Mediterranean Chickpea Bowl", ml:"Mediterranean Chickpea Bowl", cat:"Healthy", serving:"1 bowl · 320 g", grams:320, kcal:368, p:19, c:48, f:11, fibre:10, sugar:6, sodium:640, tone:3, desc:"Chickpeas, cucumber, olives, feta and hummus over fluffy couscous."},

  {id:"tofuTeriyakiBowl", name:"Tofu Teriyaki Bowl", ml:"豆腐照り焼きボウル", cat:"Healthy", serving:"1 bowl · 320 g", grams:320, kcal:480, p:38, c:19, f:27, fibre:5, sugar:8, sodium:1152, tone:4, desc:"Crisp tofu glazed with teriyaki over rice, broccoli and sesame seeds."},

  {id:"sesameTofuSobaBowl", name:"Sesame Tofu Soba Bowl", ml:"Sesame Tofu Soba Bowl", cat:"Healthy", serving:"1 bowl · 330 g", grams:330, kcal:495, p:40, c:20, f:28, fibre:5, sugar:8, sodium:1188, tone:4, desc:"Buckwheat soba, sesame tofu, shredded carrot and cucumber in ginger dressing."},

  {id:"periPeriChickenBowl", name:"Peri Peri Chicken Bowl", ml:"Peri Peri Chicken Bowl", cat:"Healthy", serving:"1 bowl · 340 g", grams:340, kcal:561, p:92, c:3, f:20, fibre:1, sugar:2, sodium:1224, tone:2, desc:"Flame-grilled peri peri chicken with rice, slaw and roasted corn."},

  {id:"lemonHerbChickenPlate", name:"Lemon Herb Chicken Breast Plate", ml:"Lemon Herb Chicken Breast Plate", cat:"Healthy", serving:"1 plate · 300 g", grams:300, kcal:495, p:81, c:3, f:18, fibre:1, sugar:2, sodium:1080, tone:0, desc:"Pan-seared chicken breast with lemon herbs, greens and roasted sweet potato."},

  {id:"masalaGrilledFishPlate", name:"Masala Grilled Fish Plate", ml:"मसाला ग्रिल्ड फिश प्लेट", cat:"Healthy", serving:"1 plate · 280 g", grams:280, kcal:420, p:67, c:3, f:15, fibre:1, sugar:2, sodium:1008, tone:4, desc:"Ajwain-spiced grilled fish with sautéed greens, lemon and mint chutney."},

  {id:"tandooriPrawnSalad", name:"Tandoori Prawn Salad", ml:"तंदूरी झींगा सलाद", cat:"Healthy", serving:"1 bowl · 240 g", grams:240, kcal:312, p:58, c:2, f:7, fibre:0, sugar:1, sodium:1008, tone:2, desc:"Charred tandoori prawns tossed with crunchy salad, mint and lime."},

  {id:"sweetPotatoBeanBowl", name:"Sweet Potato & Bean Bowl", ml:"Sweet Potato & Bean Bowl", cat:"Healthy", serving:"1 bowl · 330 g", grams:330, kcal:380, p:20, c:50, f:12, fibre:11, sugar:7, sodium:660, tone:1, desc:"Roasted sweet potato, black beans, corn and avocado with lime crema."},

  {id:"beetrootFetaSalad", name:"Beetroot Feta Salad", ml:"Beetroot Feta Salad", cat:"Healthy", serving:"1 bowl · 220 g", grams:220, kcal:209, p:7, c:13, f:15, fibre:4, sugar:7, sodium:748, tone:6, desc:"Roasted beetroot, salty feta, walnuts and rocket with balsamic glaze."},

  {id:"kaleQuinoaSalad", name:"Kale & Quinoa Superfood Salad", ml:"Kale & Quinoa Superfood Salad", cat:"Healthy", serving:"1 bowl · 250 g", grams:250, kcal:338, p:12, c:45, f:11, fibre:9, sugar:6, sodium:650, tone:0, desc:"Massaged kale, quinoa, cranberries and toasted seeds with citrus dressing."},

  {id:"thaiPeanutCrunchSalad", name:"Thai Peanut Crunch Salad", ml:"Thai Peanut Crunch Salad", cat:"Healthy", serving:"1 bowl · 270 g", grams:270, kcal:162, p:7, c:19, f:7, fibre:7, sugar:7, sodium:486, tone:4, desc:"Shredded cabbage, carrots, peanuts and herbs in creamy peanut lime dressing."},

  {id:"roastedPumpkinLentilBowl", name:"Roasted Pumpkin Lentil Bowl", ml:"Roasted Pumpkin Lentil Bowl", cat:"Healthy", serving:"1 bowl · 310 g", grams:310, kcal:356, p:19, c:46, f:11, fibre:10, sugar:6, sodium:620, tone:1, desc:"Roasted pumpkin, green lentils, spinach and feta with cumin yoghurt."},

  {id:"grilledHalloumiSalad", name:"Grilled Halloumi Salad", ml:"Grilled Halloumi Salad", cat:"Healthy", serving:"1 plate · 240 g", grams:240, kcal:288, p:22, c:17, f:14, fibre:6, sugar:6, sodium:672, tone:3, desc:"Golden halloumi over mixed leaves, tomato, olives and herb vinaigrette."},

  {id:"hummusVeggieWrap", name:"Hummus Veggie Wrap", ml:"Hummus Veggie Wrap", cat:"Healthy", serving:"1 wrap · 220 g", grams:220, kcal:396, p:18, c:48, f:14, fibre:8, sugar:7, sodium:748, tone:3, desc:"Creamy hummus wrap packed with roasted vegetables, spinach and sprouts."},

  {id:"wholeWheatPaneerWrap", name:"Whole Wheat Paneer Wrap", ml:"होल व्हीट पनीर रैप", cat:"Healthy", serving:"1 wrap · 230 g", grams:230, kcal:414, p:18, c:51, f:15, fibre:8, sugar:7, sodium:782, tone:1, desc:"Whole wheat wrap with grilled paneer, crunchy salad and mint chutney."},

  {id:"brownRiceEdamameBowl", name:"Brown Rice & Edamame Bowl", ml:"Brown Rice & Edamame Bowl", cat:"Healthy", serving:"1 bowl · 310 g", grams:310, kcal:356, p:19, c:46, f:11, fibre:10, sugar:6, sodium:620, tone:0, desc:"Nutty brown rice, edamame, avocado, carrot and sesame ginger sauce."},

  {id:"misoSalmonBowl", name:"Miso Glazed Salmon Bowl", ml:"Miso Glazed Salmon Bowl", cat:"Healthy", serving:"1 bowl · 320 g", grams:320, kcal:368, p:19, c:48, f:11, fibre:10, sugar:6, sodium:640, tone:4, desc:"Miso-glazed salmon fillet over rice with cucumber, edamame and sesame."},

  {id:"chickenAvocadoPlate", name:"Chicken & Avocado Protein Plate", ml:"Chicken & Avocado Protein Plate", cat:"Healthy", serving:"1 plate · 300 g", grams:300, kcal:360, p:27, c:21, f:18, fibre:8, sugar:8, sodium:840, tone:0, desc:"Grilled chicken, avocado, boiled egg and crisp greens with lemon."},

  {id:"watermelonFetaSalad", name:"Watermelon Feta Salad", ml:"Watermelon Feta Salad", cat:"Healthy", serving:"1 bowl · 230 g", grams:230, kcal:138, p:6, c:16, f:6, fibre:6, sugar:6, sodium:414, tone:5, desc:"Juicy watermelon, feta, mint and cucumber with a balsamic drizzle."},

  {id:"kaleCaesarSalad", name:"Kale Caesar Salad", ml:"Kale Caesar Salad", cat:"Healthy", serving:"1 bowl · 240 g", grams:240, kcal:144, p:6, c:17, f:6, fibre:6, sugar:6, sodium:432, tone:0, desc:"Crisp kale, parmesan and crunchy chickpea croutons with creamy Caesar dressing."},

  {id:"quinoaVegetableUpma", name:"Quinoa Vegetable Upma", ml:"ಕ್ವಿನೋವಾ ತರಕಾರಿ ಉಪ್ಮಾ", cat:"Healthy", serving:"1 bowl · 220 g", grams:220, kcal:275, p:8, c:42, f:9, fibre:6, sugar:2, sodium:726, tone:3, desc:"Protein-rich quinoa upma with mustard, curry leaves and colourful vegetables."},

  {id:"mangoOvernightOats", name:"Mango Overnight Oats", ml:"Mango Overnight Oats", cat:"Healthy", serving:"1 jar · 280 g", grams:280, kcal:420, p:17, c:62, f:13, fibre:10, sugar:22, sodium:168, tone:1, desc:"Rolled oats soaked with yoghurt, mango purée and chia seeds overnight."},

  {id:"quinoaPorridgeBerries", name:"Quinoa Porridge with Berries", ml:"Quinoa Porridge with Berries", cat:"Healthy", serving:"1 bowl · 260 g", grams:260, kcal:221, p:8, c:36, f:5, fibre:5, sugar:8, sodium:104, tone:6, desc:"Creamy quinoa porridge topped with mixed berries, almonds and honey."},

  /* ── Expanded pantry · Soups ── */
  {id:"roastedTomatoBasilSoup", name:"Roasted Tomato Basil Soup", ml:"Roasted Tomato Basil Soup", cat:"Soups", serving:"1 bowl · 300 ml", grams:300, kcal:255, p:10, c:27, f:12, fibre:4, sugar:9, sodium:1140, tone:2, desc:"Slow-roasted tomatoes blended with basil, garlic and a touch of cream."},

  {id:"broccoliCheddarSoup", name:"Broccoli Cheddar Soup", ml:"Broccoli Cheddar Soup", cat:"Soups", serving:"1 bowl · 320 ml", grams:320, kcal:272, p:11, c:29, f:13, fibre:5, sugar:10, sodium:1216, tone:0, desc:"Tender broccoli florets simmered in a rich, sharp cheddar broth."},

  {id:"butternutSquashSoup", name:"Butternut Squash Soup", ml:"Butternut Squash Soup", cat:"Soups", serving:"1 bowl · 300 ml", grams:300, kcal:255, p:10, c:27, f:12, fibre:4, sugar:9, sodium:1140, tone:1, desc:"Silky roasted butternut squash soup with nutmeg and toasted pumpkin seeds."},

  {id:"lemonCorianderChickenSoup", name:"Lemon Coriander Chicken Soup", ml:"Lemon Coriander Chicken Soup", cat:"Soups", serving:"1 bowl · 320 ml", grams:320, kcal:176, p:16, c:10, f:6, fibre:3, sugar:4, sodium:1216, tone:0, desc:"Clear chicken broth with shredded chicken, lemon and fresh coriander."},

  {id:"muttonPayaSoup", name:"Mutton Paya Soup", ml:"மட்டன் பாயா சூப்", cat:"Soups", serving:"1 bowl · 350 ml", grams:350, kcal:158, p:10, c:18, f:4, fibre:3, sugar:6, sodium:1260, tone:5, desc:"Slow-simmered mutton trotter broth with pepper, garlic and coriander."},

  {id:"spinachLentilSoup", name:"Spinach Lentil Soup", ml:"Spinach Lentil Soup", cat:"Soups", serving:"1 bowl · 320 ml", grams:320, kcal:304, p:18, c:42, f:7, fibre:11, sugar:6, sodium:1056, tone:0, desc:"Earthy lentils cooked with spinach, cumin, garlic and lemon juice."},

  {id:"moroccanHariraSoup", name:"Moroccan Harira Soup", ml:"Harira", cat:"Soups", serving:"1 bowl · 330 ml", grams:330, kcal:314, p:18, c:43, f:7, fibre:12, sugar:7, sodium:1089, tone:1, desc:"Hearty tomato, lentil and chickpea soup scented with Moroccan spices."},

  {id:"greekAvgolemonoSoup", name:"Greek Avgolemono Soup", ml:"Αυγολέμονο", cat:"Soups", serving:"1 bowl · 320 ml", grams:320, kcal:272, p:11, c:29, f:13, fibre:5, sugar:10, sodium:1216, tone:3, desc:"Lemony Greek egg-and-rice soup whisked into warm chicken broth."},

  {id:"chickenPhoBowl", name:"Chicken Pho Bowl", ml:"Phở Gà", cat:"Soups", serving:"1 bowl · 400 ml", grams:400, kcal:340, p:24, c:40, f:7, fibre:4, sugar:7, sodium:1840, tone:4, desc:"Aromatic star-anise chicken broth with rice noodles, herbs and lime."},

  {id:"chickenWontonSoup", name:"Chicken Wonton Soup", ml:"鸡肉馄饨汤", cat:"Soups", serving:"1 bowl · 320 ml", grams:320, kcal:256, p:13, c:32, f:7, fibre:4, sugar:5, sodium:1344, tone:2, desc:"Delicate chicken wontons floating in a clear ginger-scented broth."},

  {id:"udonNoodleSoup", name:"Udon Noodle Soup", ml:"うどん", cat:"Soups", serving:"1 bowl · 380 ml", grams:380, kcal:475, p:19, c:80, f:10, fibre:7, sugar:11, sodium:1976, tone:4, desc:"Thick udon noodles in a savoury dashi broth with scallions and tofu."},

  {id:"creamOfTomatoShorba", name:"Cream of Tomato Shorba", ml:"टमाटर शोरबा", cat:"Soups", serving:"1 bowl · 300 ml", grams:300, kcal:255, p:10, c:27, f:12, fibre:4, sugar:9, sodium:1140, tone:2, desc:"Velvety Indian tomato shorba with roasted cumin and a swirl of cream."},

  {id:"pineappleRasam", name:"Pineapple Rasam", ml:"பைனாப்பிள் ரசம்", cat:"Soups", serving:"1 bowl · 220 ml", grams:220, kcal:99, p:3, c:15, f:3, fibre:3, sugar:3, sodium:836, tone:1, desc:"Sweet-tangy pineapple rasam with pepper, cumin and curry leaves."},

  {id:"vegetableManchowSoup", name:"Vegetable Manchow Soup", ml:"वेज मनचाव सूप", cat:"Soups", serving:"1 bowl · 350 ml", grams:350, kcal:280, p:14, c:35, f:8, fibre:4, sugar:5, sodium:1470, tone:2, desc:"Spicy Indo-Chinese vegetable soup topped with crunchy fried noodles."},

  {id:"chineseSweetCornSoup", name:"Chinese Sweet Corn Soup", ml:"甜玉米汤", cat:"Soups", serving:"1 bowl · 320 ml", grams:320, kcal:272, p:11, c:29, f:13, fibre:5, sugar:10, sodium:1216, tone:1, desc:"Creamy sweet corn soup with finely chopped vegetables and spring onion."},

  {id:"mulligatawnySoup", name:"Mulligatawny Soup", ml:"மிளகு தண்ணீர்", cat:"Soups", serving:"1 bowl · 320 ml", grams:320, kcal:304, p:18, c:42, f:7, fibre:11, sugar:6, sodium:1056, tone:2, desc:"Anglo-Indian lentil soup with pepper, curry spices and shredded chicken."},

  /* ── Expanded pantry · Fruits ── */
  {id:"dragonFruit", name:"Dragon Fruit", ml:"Dragon Fruit (Pitaya)", cat:"Fruits", serving:"1 cup cubes · 150 g", grams:150, kcal:90, p:1, c:21, f:0, fibre:3, sugar:15, sodium:8, tone:6, desc:"Vibrant pink-skinned fruit with white flesh, mild sweetness and crunchy seeds."},

  {id:"passionFruit", name:"Passion Fruit", ml:"Passion Fruit", cat:"Fruits", serving:"2 fruits · 100 g", grams:100, kcal:60, p:1, c:14, f:0, fibre:2, sugar:10, sodium:5, tone:3, desc:"Intensely aromatic golden pulp with tart, tropical sweetness and edible seeds."},

  {id:"rambutan", name:"Rambutan", ml:"Rambutan", cat:"Fruits", serving:"5 fruits · 150 g", grams:150, kcal:90, p:1, c:21, f:0, fibre:3, sugar:15, sodium:8, tone:2, desc:"Hairy red tropical fruit with sweet, juicy translucent flesh inside."},

  {id:"freshLychee", name:"Fresh Lychee", ml:"Fresh Lychee", cat:"Fruits", serving:"10 pieces · 150 g", grams:150, kcal:90, p:1, c:21, f:0, fibre:3, sugar:15, sodium:8, tone:5, desc:"Fragrant pink-red fruits with juicy, floral-sweet white flesh."},

  {id:"custardApple", name:"Custard Apple", ml:"सीताफल", cat:"Fruits", serving:"1 half · 150 g", grams:150, kcal:90, p:1, c:21, f:0, fibre:3, sugar:15, sodium:8, tone:0, desc:"Creamy sweet pulp dotted with glossy black seeds, ripe and fragrant."},

  {id:"freshSapota", name:"Fresh Sapota", ml:"चीकू", cat:"Fruits", serving:"1 fruit · 180 g", grams:180, kcal:108, p:1, c:25, f:1, fibre:4, sugar:18, sodium:9, tone:5, desc:"Malt-sweet brown-skinned fruit with soft, grainy caramel-like flesh."},

  {id:"pomegranate", name:"Pomegranate", ml:"अनार", cat:"Fruits", serving:"1 cup arils · 170 g", grams:170, kcal:102, p:1, c:24, f:1, fibre:4, sugar:17, sodium:8, tone:6, desc:"Ruby-red jewel-like arils packed with tart, juicy sweetness and antioxidants."},

  {id:"kiwiFruit", name:"Kiwi Fruit", ml:"Kiwi", cat:"Fruits", serving:"1 fruit · 100 g", grams:100, kcal:60, p:1, c:14, f:0, fibre:2, sugar:10, sodium:5, tone:0, desc:"Tangy-sweet green flesh with tiny black seeds and fuzzy brown skin."},

  {id:"freshStrawberries", name:"Fresh Strawberries", ml:"Fresh Strawberries", cat:"Fruits", serving:"1 cup · 150 g", grams:150, kcal:90, p:1, c:21, f:0, fibre:3, sugar:15, sodium:8, tone:2, desc:"Ripe red berries, sweet and tangy, rich in vitamin C."},

  {id:"starFruit", name:"Star Fruit", ml:"कमरख", cat:"Fruits", serving:"1 fruit · 120 g", grams:120, kcal:72, p:1, c:17, f:0, fibre:3, sugar:12, sodium:6, tone:3, desc:"Crisp star-shaped ridged fruit, juicy and mildly sweet-sour."},

  {id:"woodApple", name:"Wood Apple", ml:"बेल", cat:"Fruits", serving:"1 half · 150 g", grams:150, kcal:90, p:1, c:21, f:0, fibre:3, sugar:15, sodium:8, tone:1, desc:"Aromatic brown-shelled fruit with tangy, fibrous caramel-like pulp."},

  {id:"ripeJackfruit", name:"Ripe Jackfruit Pods", ml:"ചക്ക", cat:"Fruits", serving:"8 pods · 150 g", grams:150, kcal:90, p:1, c:21, f:0, fibre:3, sugar:15, sodium:8, tone:1, desc:"Golden sweet jackfruit pods with a strong fruity, honeyed aroma."},

  {id:"sweetLime", name:"Sweet Lime", ml:"मौसंबी", cat:"Fruits", serving:"1 fruit · 180 g", grams:180, kcal:108, p:1, c:25, f:1, fibre:4, sugar:18, sodium:9, tone:3, desc:"Refreshing pale green citrus with mild sweetness and plenty of juice."},

  {id:"freshPeach", name:"Fresh Peach", ml:"Fresh Peach", cat:"Fruits", serving:"1 fruit · 150 g", grams:150, kcal:90, p:1, c:21, f:0, fibre:3, sugar:15, sodium:8, tone:2, desc:"Velvety-skinned stone fruit, juicy, floral and sweet when ripe."},

  {id:"freshAvocado", name:"Fresh Avocado", ml:"Fresh Avocado", cat:"Fruits", serving:"1 half · 100 g", grams:100, kcal:60, p:1, c:14, f:0, fibre:2, sugar:10, sodium:5, tone:0, desc:"Buttery green flesh with a mild, nutty taste and healthy fats."},

  {id:"jamun", name:"Jamun (Indian Blackberry)", ml:"जामुन", cat:"Fruits", serving:"1 cup · 140 g", grams:140, kcal:84, p:1, c:20, f:0, fibre:3, sugar:14, sodium:7, tone:6, desc:"Purple-black monsoon berries with sweet astringent flesh and tangy finish."},

  {id:"ber", name:"Ber (Indian Jujube)", ml:"बेर", cat:"Fruits", serving:"1 cup · 150 g", grams:150, kcal:90, p:1, c:21, f:0, fibre:3, sugar:15, sodium:8, tone:3, desc:"Crisp green-red winter fruit, mildly sweet with a crunchy bite."},

  {id:"driedApricots", name:"Dried Apricots", ml:"सूखी खुबानी", cat:"Fruits", serving:"6 pieces · 40 g", grams:40, kcal:120, p:1, c:27, f:1, fibre:3, sugar:22, sodium:24, tone:1, desc:"Chewy orange dried apricots full of concentrated honeyed tartness."},

  {id:"driedFigs", name:"Dried Figs", ml:"सूखे अंजीर", cat:"Fruits", serving:"3 pieces · 60 g", grams:60, kcal:180, p:2, c:41, f:1, fibre:5, sugar:33, sodium:36, tone:3, desc:"Soft, seedy dried figs with a deep caramel-like natural sweetness."},

  {id:"prunes", name:"Prunes", ml:"Prunes", cat:"Fruits", serving:"5 pieces · 50 g", grams:50, kcal:150, p:2, c:34, f:1, fibre:4, sugar:28, sodium:30, tone:5, desc:"Wrinkled dried plums, chewy and intensely sweet with gentle tartness."},

  {id:"driedCranberries", name:"Dried Cranberries", ml:"Dried Cranberries", cat:"Fruits", serving:"1 handful · 40 g", grams:40, kcal:120, p:1, c:27, f:1, fibre:3, sugar:22, sodium:24, tone:2, desc:"Ruby dried berries, tangy and lightly sweetened, great in trail mixes."},

  {id:"sultanaRaisins", name:"Sultana Raisins", ml:"किशमिश", cat:"Fruits", serving:"1 handful · 30 g", grams:30, kcal:90, p:1, c:20, f:0, fibre:2, sugar:16, sodium:18, tone:1, desc:"Golden-green seedless raisins, chewy and naturally honey-sweet."},

  {id:"cashewNuts", name:"Cashew Nuts", ml:"काजू", cat:"Fruits", serving:"1 handful · 30 g", grams:30, kcal:180, p:5, c:4, f:16, fibre:2, sugar:1, sodium:3, tone:1, desc:"Buttery crescent-shaped nuts, rich and creamy when raw or roasted."},

  {id:"pistachios", name:"Pistachios", ml:"पिस्ता", cat:"Fruits", serving:"1 handful · 30 g", grams:30, kcal:180, p:5, c:4, f:16, fibre:2, sugar:1, sodium:3, tone:0, desc:"Green kernels in split shells with a sweet, distinctly nutty flavour."},

  {id:"macadamiaNuts", name:"Macadamia Nuts", ml:"Macadamia Nuts", cat:"Fruits", serving:"10 nuts · 30 g", grams:30, kcal:180, p:5, c:4, f:16, fibre:2, sugar:1, sodium:3, tone:3, desc:"Rich buttery round nuts with a crisp bite and creamy centre."},

  {id:"pecans", name:"Pecans", ml:"Pecans", cat:"Fruits", serving:"10 halves · 30 g", grams:30, kcal:180, p:5, c:4, f:16, fibre:2, sugar:1, sodium:3, tone:5, desc:"Sweet, buttery pecan halves with a delicate crunch and toasted aroma."},

  {id:"hazelnuts", name:"Hazelnuts", ml:"Hazelnuts", cat:"Fruits", serving:"1 handful · 30 g", grams:30, kcal:180, p:5, c:4, f:16, fibre:2, sugar:1, sodium:3, tone:3, desc:"Round roasted nuts with a sweet, creamy flavour and crisp skin."},

  {id:"pineNuts", name:"Pine Nuts", ml:"Pine Nuts", cat:"Fruits", serving:"2 tbsp · 20 g", grams:20, kcal:120, p:4, c:2, f:10, fibre:1, sugar:1, sodium:2, tone:1, desc:"Tiny ivory kernels with a delicate buttery taste, toasted golden."},

  /* ── Expanded pantry · Drinks ── */
  {id:"kokumSherbet", name:"Kokum Sherbet", ml:"कोकम सरबत", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:150, p:3, c:30, f:2, fibre:2, sugar:20, sodium:150, tone:6, desc:"Tangy deep-red kokum cooler sweetened with sugar and roasted cumin."},

  {id:"roseSarbath", name:"Rose Sarbath", ml:"ரோஸ் சர்பத்", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:138, p:1, c:32, f:0, fibre:1, sugar:28, sodium:50, tone:5, desc:"Fragrant rose syrup with lime, basil seeds and chilled water."},

  {id:"nimbuPani", name:"Nimbu Pani", ml:"नींबू पानी", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:150, p:3, c:30, f:2, fibre:2, sugar:20, sodium:150, tone:1, desc:"Fresh Indian lemonade with lime, sugar, black salt and mint."},

  {id:"pudinaChaas", name:"Pudina Chaas", ml:"पुदीना छाश", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:88, p:5, c:10, f:3, fibre:0, sugar:7, sodium:600, tone:0, desc:"Refreshing spiced buttermilk blended with mint, cumin and ginger."},

  {id:"masalaChaas", name:"Masala Chaas", ml:"मसाला छाश", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:88, p:5, c:10, f:3, fibre:0, sugar:7, sodium:600, tone:3, desc:"Tangy yoghurt cooler with roasted cumin, green chilli and coriander."},

  {id:"belSharbat", name:"Bel Sharbat", ml:"बेल शरबत", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:150, p:3, c:30, f:2, fibre:2, sugar:20, sodium:150, tone:1, desc:"Wood apple pulp whisked with jaggery, lemon and a pinch of cardamom."},

  {id:"khusSharbat", name:"Khus Sharbat", ml:"खस शरबत", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:150, p:3, c:30, f:2, fibre:2, sugar:20, sodium:150, tone:0, desc:"Earthy vetiver cooler with lime and sugar, perfect for hot afternoons."},

  {id:"roohAfzaMilk", name:"Rooh Afza Milk", ml:"रूह अफ़ज़ा दूध", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:325, p:9, c:48, f:12, fibre:2, sugar:38, sodium:138, tone:5, desc:"Chilled milk swirled with rose-red sherbet syrup and basil seeds."},

  {id:"turmericMilk", name:"Turmeric Milk", ml:"हल्दी दूध", cat:"Drinks", serving:"1 cup · 220 ml", grams:220, kcal:132, p:3, c:26, f:2, fibre:2, sugar:18, sodium:132, tone:1, desc:"Warm golden milk with turmeric, black pepper, ginger and honey."},

  {id:"ragiMalt", name:"Ragi Malt", ml:"ರಾಗಿ ಮಾಲ್ಟ್", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:150, p:3, c:30, f:2, fibre:2, sugar:20, sodium:150, tone:3, desc:"Nourishing finger-millet drink blended with buttermilk or milk and jaggery."},

  {id:"pomegranateJuice", name:"Pomegranate Juice", ml:"अनार जूस", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:125, p:2, c:30, f:0, fibre:2, sugar:25, sodium:20, tone:6, desc:"Freshly pressed ruby juice, tart, sweet and brimming with antioxidants."},

  {id:"pineappleJuice", name:"Pineapple Juice", ml:"Pineapple Juice", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:125, p:2, c:30, f:0, fibre:2, sugar:25, sodium:20, tone:1, desc:"Sunny tropical juice with a lively sweet-tart edge, served chilled."},

  {id:"guavaJuice", name:"Guava Juice", ml:"Guava Juice", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:125, p:2, c:30, f:0, fibre:2, sugar:25, sodium:20, tone:2, desc:"Fragrant pink guava blended smooth with a squeeze of lime."},

  {id:"beetrootCarrotJuice", name:"Beetroot & Carrot Juice", ml:"Beetroot & Carrot Juice", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:125, p:2, c:30, f:0, fibre:2, sugar:25, sodium:20, tone:2, desc:"Earthy beetroot and sweet carrot juice with ginger and lemon."},

  {id:"amlaJuice", name:"Amla Juice", ml:"आँवला जूस", cat:"Drinks", serving:"1 glass · 200 ml", grams:200, kcal:100, p:1, c:24, f:0, fibre:1, sugar:20, sodium:16, tone:0, desc:"Bracing Indian gooseberry juice, tart and rich in vitamin C."},

  {id:"laukiJuice", name:"Lauki Juice", ml:"लौकी जूस", cat:"Drinks", serving:"1 glass · 250 ml", grams:250, kcal:125, p:2, c:30, f:0, fibre:2, sugar:25, sodium:20, tone:0, desc:"Mild bottle-gourd juice with mint, lemon and a pinch of salt."},

  {id:"mixedBerrySmoothie", name:"Mixed Berry Yogurt Smoothie", ml:"Mixed Berry Yogurt Smoothie", cat:"Drinks", serving:"1 glass · 300 ml", grams:300, kcal:210, p:7, c:39, f:4, fibre:4, sugar:30, sodium:75, tone:5, desc:"Strawberries, blueberries and yoghurt blended into a creamy purple smoothie."},

  {id:"strawberryBananaSmoothie", name:"Strawberry Banana Smoothie", ml:"Strawberry Banana Smoothie", cat:"Drinks", serving:"1 glass · 300 ml", grams:300, kcal:210, p:7, c:39, f:4, fibre:4, sugar:30, sodium:75, tone:2, desc:"Sweet banana and strawberries blended with milk and a touch of honey."},

  {id:"bananaDateSmoothie", name:"Banana Date Smoothie", ml:"Banana Date Smoothie", cat:"Drinks", serving:"1 glass · 300 ml", grams:300, kcal:210, p:7, c:39, f:4, fibre:4, sugar:30, sodium:75, tone:1, desc:"Creamy banana and date smoothie with milk, oats and cinnamon."},

  {id:"mangoPineappleSmoothie", name:"Mango Pineapple Smoothie", ml:"Mango Pineapple Smoothie", cat:"Drinks", serving:"1 glass · 300 ml", grams:300, kcal:210, p:7, c:39, f:4, fibre:4, sugar:30, sodium:75, tone:1, desc:"Tropical mango and pineapple blended with yoghurt and coconut water."},

  /* ── Expanded pantry · Dinner ── */
  {id:"kothuPorottaChicken", name:"Chicken Kothu Porotta", ml:"ചിക്കൻ കോത്തു പറോട്ട", cat:"Dinner", serving:"1 plate · 260 g", grams:260, kcal:546, p:29, c:57, f:23, fibre:4, sugar:5, sodium:1248, tone:1, desc:"Shredded Kerala porotta tossed on the tawa with chicken, egg, onion and curry leaves."},

  {id:"kothuPorottaBeef", name:"Beef Kothu Porotta", ml:"ബീഫ് കോത്തു പറോട്ട", cat:"Dinner", serving:"1 plate · 260 g", grams:260, kcal:585, p:31, c:55, f:27, fibre:4, sugar:5, sodium:1300, tone:5, desc:"Flaky porotta shredded and stir-fried with spicy beef, egg and shallots."},

  {id:"kothuPorottaEgg", name:"Egg Kothu Porotta", ml:"മുട്ട കോത്തു പറോട്ട", cat:"Dinner", serving:"1 plate · 240 g", grams:240, kcal:480, p:20, c:55, f:20, fibre:3, sugar:4, sodium:1056, tone:3, desc:"Roadside-style kothu porotta with egg, onion, green chilli and a splash of curry."},

  {id:"kothuPorottaVeg", name:"Veg Kothu Porotta", ml:"വെജ് കോത്തു പറോട്ട", cat:"Dinner", serving:"1 plate · 230 g", grams:230, kcal:414, p:13, c:57, f:16, fibre:5, sugar:6, sodium:966, tone:2, desc:"Porotta chopped with carrot, beans, onion and pepper on a hot tawa."},

  {id:"malabarPorotta", name:"Malabar Porotta", ml:"മലബാർ പൊറോട്ട", cat:"Dinner", serving:"1 porotta · 100 g", grams:100, kcal:300, p:7, c:42, f:11, fibre:2, sugar:1, sodium:390, tone:1, desc:"Soft layered Malabar porotta, beaten thin and cooked on a wide tawa."},

  {id:"wheatPorotta", name:"Wheat Porotta", ml:"ഗോതമ്പ് പൊറോട്ട", cat:"Dinner", serving:"1 porotta · 90 g", grams:90, kcal:225, p:7, c:34, f:7, fibre:4, sugar:1, sodium:297, tone:3, desc:"Whole-wheat porotta with fewer layers and less oil — lighter, still flaky."},

  {id:"nadanChickenRoast", name:"Nadan Chicken Roast", ml:"നാടൻ ചിക്കൻ റോസ്റ്റ്", cat:"Dinner", serving:"1 serving · 180 g", grams:180, kcal:351, p:38, c:9, f:18, fibre:2, sugar:4, sodium:846, tone:2, desc:"Chicken roasted dry in coconut oil with onion, pepper and curry leaves."},

  /* ── Expanded pantry · Lunch ── */
  {id:"chickenPerattu", name:"Chicken Perattu", ml:"ചിക്കൻ പെരട്ട്", cat:"Lunch", serving:"1 serving · 160 g", grams:160, kcal:288, p:35, c:6, f:14, fibre:2, sugar:2, sodium:768, tone:5, desc:"Dry-roasted chicken pieces with crushed pepper, shallots and curry leaves."},

  /* ── Expanded pantry · Dinner ── */
  {id:"malabarChickenCurry", name:"Malabar Chicken Curry", ml:"മലബാർ ചിക്കൻ കറി", cat:"Dinner", serving:"1 serving · 170 g", grams:170, kcal:289, p:32, c:12, f:14, fibre:3, sugar:5, sodium:782, tone:2, desc:"Malabar chicken in a coconut-shallot masala finished with fried curry leaves."},

  /* ── Expanded pantry · Lunch ── */
  {id:"varutharachaChicken", name:"Varutharacha Chicken Curry", ml:"വറുത്തരച്ച ചിക്കൻ കറി", cat:"Lunch", serving:"1 serving · 170 g", grams:170, kcal:323, p:32, c:14, f:17, fibre:3, sugar:5, sodium:799, tone:5, desc:"Chicken simmered in a gravy of roasted coconut and whole spices."},

  {id:"nadanKozhiCurry", name:"Nadan Chicken Curry", ml:"നാടൻ കോഴി കറി", cat:"Lunch", serving:"1 serving · 160 g", grams:160, kcal:280, p:32, c:10, f:14, fibre:2, sugar:4, sodium:720, tone:5, desc:"Country chicken cooked slowly with coconut, pepper and coconut oil."},

  /* ── Expanded pantry · Dinner ── */
  {id:"beefChaps", name:"Beef Chaps", ml:"ബീഫ് ചാപ്സ്", cat:"Dinner", serving:"1 serving · 150 g", grams:150, kcal:390, p:33, c:12, f:22, fibre:2, sugar:4, sodium:780, tone:5, desc:"Malabar-style beef chaps in a thick coconut-shallot masala."},

  {id:"muttonChaps", name:"Mutton Chaps", ml:"മട്ടൻ ചാപ്സ്", cat:"Dinner", serving:"1 serving · 160 g", grams:160, kcal:400, p:34, c:11, f:26, fibre:2, sugar:5, sodium:800, tone:5, desc:"Tender mutton chaps braised with pepper, onion and coconut milk."},

  {id:"duckMappas", name:"Duck Mappas", ml:"ഡക്ക് മാപ്പസ്", cat:"Dinner", serving:"1 serving · 200 g", grams:200, kcal:440, p:36, c:16, f:26, fibre:4, sugar:7, sodium:960, tone:5, desc:"Duck simmered in coconut milk with potato, tomato and whole spices."},

  /* ── Expanded pantry · Lunch ── */
  {id:"nadanMeenCurry", name:"Nadan Meen Curry", ml:"നാടൻ മീൻ കറി", cat:"Lunch", serving:"1 piece with gravy · 150 g", grams:150, kcal:202, p:22, c:8, f:10, fibre:2, sugar:3, sodium:690, tone:2, desc:"Home-style fish curry with shallots, ginger and curry leaves."},

  {id:"kottayamMeenCurry", name:"Kottayam Meen Curry", ml:"കോട്ടയം മീൻ കറി", cat:"Lunch", serving:"1 piece with gravy · 160 g", grams:160, kcal:208, p:22, c:10, f:10, fibre:2, sugar:4, sodium:768, tone:5, desc:"Dark, tangy fish curry simmered in a clay pot with kudampuli and coconut oil."},

  {id:"meenVevichathu", name:"Meen Vevichathu", ml:"മീൻ വേവിച്ചത്", cat:"Lunch", serving:"1 piece with gravy · 160 g", grams:160, kcal:200, p:24, c:8, f:8, fibre:2, sugar:3, sodium:752, tone:5, desc:"Kerala-style fish gently poached in a mild coconut gravy."},

  /* ── Expanded pantry · Seafood ── */
  {id:"netholiFry", name:"Netholi Fry", ml:"നെത്തോലി ഫ്രൈ", cat:"Seafood", serving:"1 serving · 100 g", grams:100, kcal:210, p:20, c:8, f:11, fibre:1, sugar:2, sodium:480, tone:5, desc:"Tiny anchovies coated in rice flour, turmeric and chilli, fried crisp."},

  {id:"koonthalRoast", name:"Koonthal Roast", ml:"കൂന്തൽ റോസ്റ്റ്", cat:"Seafood", serving:"1 serving · 150 g", grams:150, kcal:240, p:27, c:9, f:11, fibre:2, sugar:3, sodium:690, tone:2, desc:"Squid rings roasted dry with pepper, shallots and coconut oil."},

  {id:"kallummakkayaCurry", name:"Kallummakkaya Curry", ml:"കല്ലുമ്മക്കായ കറി", cat:"Seafood", serving:"1 bowl · 180 g", grams:180, kcal:270, p:25, c:14, f:14, fibre:3, sugar:4, sodium:900, tone:2, desc:"Mussels in a fiery coconut-chilli masala — Malabar's beloved street bowl."},

  {id:"kakkaIrachiThoran", name:"Kakka Irachi Thoran", ml:"കാക്ക ഇറച്ചി തോരൻ", cat:"Seafood", serving:"1 serving · 140 g", grams:140, kcal:217, p:20, c:10, f:11, fibre:3, sugar:3, sodium:658, tone:1, desc:"Clams stir-fried with grated coconut, shallots and curry leaves."},

  /* ── Expanded pantry · Dinner ── */
  {id:"thalaCurry", name:"Thala Curry", ml:"തല കറി", cat:"Dinner", serving:"1 serving · 180 g", grams:180, kcal:414, p:36, c:11, f:25, fibre:3, sugar:4, sodium:936, tone:5, desc:"Peppery mutton head curry from Malabar — a slow, deeply savoury specialty."},

  /* ── Expanded pantry · Snacks ── */
  {id:"chickenKondattam", name:"Chicken Kondattam", ml:"ചിക്കൻ കൊണ്ടാട്ടം", cat:"Snacks", serving:"1 serving · 80 g", grams:80, kcal:200, p:24, c:5, f:10, fibre:1, sugar:2, sodium:720, tone:5, desc:"Sun-dried chicken tossed with chilli and shallots — a Konkan-Kerala pantry snack."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"cherupayarKanji", name:"Cherupayar Kanji", ml:"ചെറുപയർ കഞ്ഞി", cat:"Breakfast", serving:"1 bowl · 250 ml", grams:250, kcal:212, p:11, c:32, f:5, fibre:6, sugar:2, sodium:550, tone:3, desc:"Green gram simmered with rice and coconut milk — a gentle Kerala breakfast porridge."},

  {id:"koovaPuzhukku", name:"Koova Puzhukku", ml:"കൂവ പുഴുക്ക്", cat:"Breakfast", serving:"1 serving · 180 g", grams:180, kcal:252, p:3, c:56, f:2, fibre:4, sugar:2, sodium:324, tone:3, desc:"Arrowroot mashed warm with coconut and shallots — an old North Kerala staple."},

  {id:"kappaVevichathu", name:"Kappa Vevichathu", ml:"കപ്പ വേവിച്ചത്", cat:"Breakfast", serving:"1 serving · 180 g", grams:180, kcal:225, p:2, c:50, f:2, fibre:5, sugar:2, sodium:432, tone:3, desc:"Boiled tapioca chunks served with coconut chutney and hot kanji."},

  /* ── Expanded pantry · Dinner ── */
  {id:"chickenMappas", name:"Kozhi Mappas", ml:"ചിക്കൻ മാപ്പസ്", cat:"Dinner", serving:"1 serving · 190 g", grams:190, kcal:361, p:34, c:15, f:19, fibre:3, sugar:6, sodium:893, tone:2, desc:"Chicken in a mild coconut-milk gravy with tomato, potato and shallots."},

  /* ── Expanded pantry · Lunch ── */
  {id:"pavakkaThoran", name:"Pavakka Thoran", ml:"പാവയ്ക്ക തോരൻ", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:114, p:3, c:11, f:7, fibre:5, sugar:3, sodium:312, tone:1, desc:"Bitter gourd finely chopped with coconut, shallots and a mustard tempering."},

  {id:"cheeraThoran", name:"Cheera Thoran", ml:"ചീര തോരൻ", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:90, p:4, c:8, f:5, fibre:4, sugar:2, sodium:300, tone:0, desc:"Red and green amaranth leaves tossed with coconut and garlic."},

  {id:"kovakkaMezhukkupuratti", name:"Kovakka Mezhukkupuratti", ml:"കോവയ്ക്ക മെഴുക്കുപുരട്ടി", cat:"Lunch", serving:"1 serving · 120 g", grams:120, kcal:126, p:3, c:11, f:8, fibre:4, sugar:3, sodium:336, tone:3, desc:"Ivy gourd stir-fried with onion, turmeric and crushed chilli."},

  {id:"vazhakkaMezhukkupuratti", name:"Vazhakka Mezhukkupuratti", ml:"വാഴക്ക മെഴുക്കുപുരട്ടി", cat:"Lunch", serving:"1 serving · 130 g", grams:130, kcal:162, p:3, c:26, f:6, fibre:4, sugar:5, sodium:351, tone:2, desc:"Raw plantain stir-fried with shallots, turmeric and crushed chilli."},

  {id:"muringakkaMezhukkupuratti", name:"Muringakka Mezhukkupuratti", ml:"മുരിങ്ങയ്ക്ക മെഴുക്കുപുരട്ടി", cat:"Lunch", serving:"1 serving · 130 g", grams:130, kcal:136, p:4, c:14, f:8, fibre:5, sugar:3, sodium:364, tone:1, desc:"Drumstick pieces sautéed with onion, coconut oil and crushed pepper."},

  {id:"chakkakuruThoran", name:"Chakkakuru Thoran", ml:"ചക്കക്കുരു തോരൻ", cat:"Lunch", serving:"1 serving · 140 g", grams:140, kcal:210, p:8, c:22, f:10, fibre:6, sugar:3, sodium:364, tone:2, desc:"Jackfruit seeds stir-fried with coconut, shallots and pepper — nutty and filling."},

  {id:"thengaChammanthi", name:"Pacha Thenga Chammanthi", ml:"തേങ്ങ ചമ്മന്തി", cat:"Lunch", serving:"2 tbsp · 40 g", grams:40, kcal:96, p:2, c:3, f:9, fibre:3, sugar:1, sodium:128, tone:1, desc:"Coconut, shallot and chilli chutney pounded with a little tamarind — for kanji and dosa."},

  {id:"chakkaPuzhukku", name:"Chakka Puzhukku", ml:"ചക്ക പുഴുക്ക്", cat:"Lunch", serving:"1 serving · 180 g", grams:180, kcal:198, p:4, c:40, f:4, fibre:5, sugar:11, sodium:360, tone:1, desc:"Tender jackfruit mashed with coconut and turmeric — a monsoon staple."},

  /* ── Expanded pantry · Snacks ── */
  {id:"kariveppilaPodi", name:"Kariveppila Podi", ml:"കറിവേപ്പില പൊടി", cat:"Snacks", serving:"1 tbsp · 10 g", grams:10, kcal:38, p:1, c:4, f:2, fibre:2, sugar:0, sodium:60, tone:0, desc:"Dry-roasted curry leaf powder with urad dal and chilli — stir into rice with ghee."},

  {id:"unakkaMeenChammanthi", name:"Unakka Meen Chammanthi", ml:"ഉണക്ക മീൻ ചമ്മന്തി", cat:"Snacks", serving:"2 tbsp · 40 g", grams:40, kcal:84, p:9, c:3, f:4, fibre:2, sugar:1, sodium:560, tone:5, desc:"Dried fish roasted with coconut, shallots and chillies — a fiery chutney for kanji."},

  {id:"madhuraKizhanguFry", name:"Madhura Kizhangu Fry", ml:"മധുരക്കിഴങ്ങ് ഫ്രൈ", cat:"Snacks", serving:"1 serving · 120 g", grams:120, kcal:216, p:2, c:36, f:7, fibre:4, sugar:10, sodium:216, tone:2, desc:"Sweet potato wedges shallow-fried with curry leaves and a pinch of salt."},

  /* ── Expanded pantry · Fruits ── */
  {id:"nendranBanana", name:"Nendran Banana (ripe)", ml:"നേന്ത്രപ്പഴം", cat:"Fruits", serving:"1 medium · 120 g", grams:120, kcal:114, p:1, c:28, f:0, fibre:3, sugar:18, sodium:6, tone:1, desc:"Kerala's own cooking banana, eaten ripe and soft with tea or puttu."},

  /* ── Expanded pantry · Desserts ── */
  {id:"muttaSurka", name:"Mutta Surka", ml:"മുട്ട സുർക്ക", cat:"Desserts", serving:"1 piece · 100 g", grams:100, kcal:250, p:8, c:32, f:10, fibre:0, sugar:20, sodium:80, tone:1, desc:"Malabar sweet omelette with coconut and cardamom, cooked in ghee."},

  {id:"avaloseUnda", name:"Avalose Unda", ml:"അവലോസ് ഉണ്ട", cat:"Desserts", serving:"2 pieces · 50 g", grams:50, kcal:190, p:2, c:30, f:7, fibre:1, sugar:13, sodium:20, tone:1, desc:"Roasted rice-flour and coconut sweets rolled with cardamom — an old tea-time treat."},

  /* ── Expanded pantry · Drinks ── */
  {id:"kattanKappi", name:"Kattan Kappi", ml:"കട്ടൻ കാപ്പി", cat:"Drinks", serving:"1 cup · 150 ml", grams:150, kcal:6, p:0, c:1, f:0, fibre:0, sugar:0, sodium:8, tone:5, desc:"Strong black coffee, no milk, no sugar — the way Kerala kitchens run."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"mysoredosa", name:"Mysore Dosa", ml:"ಮೈಸೂರು ದೋಸೆ", cat:"Breakfast", serving:"1 dosa · 150 g", grams:150, kcal:255, p:6, c:40, f:8, fibre:3, sugar:2, sodium:390, tone:0, desc:"Crisp dosa brushed with fiery red chutney and stuffed with potato palya."},

  {id:"ravadosa", name:"Rava Dosa", ml:"ರವಾ ದೋಸೆ", cat:"Breakfast", serving:"1 dosa · 130 g", grams:130, kcal:173, p:4, c:31, f:4, fibre:2, sugar:1, sodium:273, tone:2, desc:"Lacy semolina crepe with onion, green chilli and cashew — crisp without fermentation."},

  {id:"onionravadosa", name:"Onion Rava Dosa", ml:"ರವಾ ದೋಸೆ", cat:"Breakfast", serving:"1 dosa · 140 g", grams:140, kcal:186, p:5, c:34, f:4, fibre:2, sugar:1, sodium:294, tone:2, desc:"Extra onion-heavy rava dosa, griddled thin and shatteringly crisp at the rim."},

  {id:"paperdosa", name:"Paper Dosa", ml:"ಪೇಪರ್ ದೋಸೆ", cat:"Breakfast", serving:"1 large dosa · 120 g", grams:120, kcal:160, p:4, c:29, f:3, fibre:1, sugar:1, sodium:252, tone:4, desc:"Rolled metre-long dosa, thin as parchment and blistered on the tawa."},

  {id:"gheeroastdosa", name:"Ghee Roast Dosa", ml:"நெய் ரோஸ்ட் தோசை", cat:"Breakfast", serving:"1 dosa · 140 g", grams:140, kcal:186, p:5, c:34, f:4, fibre:2, sugar:1, sodium:294, tone:1, desc:"Thick dosa roasted golden in ghee, soft inside with a crackling edge."},

  {id:"podidosa", name:"Podi Dosa", ml:"பொடி தோசை", cat:"Breakfast", serving:"1 dosa · 135 g", grams:135, kcal:180, p:4, c:32, f:4, fibre:2, sugar:1, sodium:284, tone:3, desc:"Dosa dusted with gunpowder podi and a slick of sesame oil — simple, sharp, addictive."},

  {id:"cheesedosa", name:"Cheese Dosa", ml:"ಚೀಸ್ ದೋಸೆ", cat:"Breakfast", serving:"1 dosa · 160 g", grams:160, kcal:312, p:11, c:42, f:12, fibre:3, sugar:2, sodium:528, tone:1, desc:"Dosa folded around molten cheese and pepper — the late-night comfort order."},

  {id:"paneerdosa", name:"Paneer Dosa", ml:"ಪನೀರ್ ದೋಸೆ", cat:"Breakfast", serving:"1 dosa · 175 g", grams:175, kcal:298, p:7, c:47, f:9, fibre:4, sugar:2, sodium:455, tone:1, desc:"Spiced crumbled paneer tucked into a crisp dosa with mint chutney."},

  {id:"eggDosa", name:"Egg Dosa", ml:"முட்டை தோசை", cat:"Breakfast", serving:"1 dosa · 165 g", grams:165, kcal:280, p:7, c:45, f:8, fibre:3, sugar:2, sodium:429, tone:5, desc:"Dosa topped with beaten egg, onion and pepper, cooked straight on the griddle."},

  {id:"chickenkeemadosa", name:"Chicken Keema Dosa", ml:"கீமா தோசை", cat:"Breakfast", serving:"1 dosa · 190 g", grams:190, kcal:323, p:8, c:51, f:10, fibre:4, sugar:2, sodium:494, tone:2, desc:"Crisp dosa stuffed with peppery minced chicken keema — a hearty brunch plate."},

  {id:"ragidosa", name:"Ragi Dosa", ml:"ರಾಗಿ ದೋಸೆ", cat:"Breakfast", serving:"1 dosa · 120 g", grams:120, kcal:174, p:5, c:30, f:4, fibre:4, sugar:1, sodium:276, tone:3, desc:"Finger-millet dosa, earthy and iron-rich, with a gentle nutty finish."},

  {id:"oatsdosa", name:"Oats Dosa", ml:"ஓட்ஸ் தோசை", cat:"Breakfast", serving:"1 dosa · 120 g", grams:120, kcal:186, p:6, c:30, f:4, fibre:4, sugar:1, sodium:288, tone:3, desc:"Quick oats-and-rava dosa, light and fibre-friendly for busy mornings."},

  {id:"moongdaldosa", name:"Moong Dal Dosa", ml:"మూంగ్ దాల్ దోసె", cat:"Breakfast", serving:"1 dosa · 130 g", grams:130, kcal:202, p:6, c:32, f:5, fibre:5, sugar:1, sodium:312, tone:1, desc:"Green-gram dosa, protein-forward and soft, with ginger and green chilli."},

  {id:"wheatdosa", name:"Wheat Dosa", ml:"கோதுமை தோசை", cat:"Breakfast", serving:"1 dosa · 110 g", grams:110, kcal:160, p:5, c:28, f:3, fibre:3, sugar:1, sodium:253, tone:3, desc:"Instant whole-wheat dosa with curd and cumin — soft, quick, no grinding."},

  {id:"tomatodosa", name:"Tomato Dosa", ml:"தக்காளி தோசை", cat:"Breakfast", serving:"1 dosa · 130 g", grams:130, kcal:173, p:4, c:31, f:4, fibre:2, sugar:1, sodium:273, tone:2, desc:"Tangy tomato-and-rava dosa, crisp at the edges with a sunny colour."},

  {id:"spinachdosa", name:"Palak Dosa", ml:"पालक डोसा", cat:"Breakfast", serving:"1 dosa · 125 g", grams:125, kcal:181, p:6, c:31, f:4, fibre:4, sugar:1, sodium:288, tone:0, desc:"Spinach purée whisked into dosa batter — green, savoury and quietly nourishing."},

  {id:"beetrootdosa", name:"Beetroot Dosa", ml:"ಬೀಟ್ರೂಟ್ ದೋಸೆ", cat:"Breakfast", serving:"1 dosa · 125 g", grams:125, kcal:181, p:6, c:31, f:4, fibre:4, sugar:1, sodium:288, tone:6, desc:"Ruby-red beetroot dosa, naturally sweet and soft with a hint of ginger."},

  {id:"carrotdosa", name:"Carrot Dosa", ml:"கேரட் தோசை", cat:"Breakfast", serving:"1 dosa · 125 g", grams:125, kcal:181, p:6, c:31, f:4, fibre:4, sugar:1, sodium:288, tone:1, desc:"Grated carrot and coriander in a thin dosa — bright, mildly sweet and crisp."},

  {id:"kaldosa", name:"Kal Dosa", ml:"கல் தோசை", cat:"Breakfast", serving:"2 dosas · 150 g", grams:150, kcal:248, p:7, c:40, f:7, fibre:3, sugar:2, sodium:450, tone:3, desc:"Thick, soft dosas cooked on a heavy stone griddle, best with spicy kari."},

  {id:"eggappam", name:"Egg Appam", ml:"മുട്ട അപ്പം", cat:"Breakfast", serving:"1 appam · 110 g", grams:110, kcal:182, p:5, c:30, f:5, fibre:2, sugar:1, sodium:330, tone:1, desc:"Lacy appam with an egg cracked into the centre, steamed until just set."},

  {id:"paalappam", name:"Paal Appam", ml:"പാലപ്പം", cat:"Breakfast", serving:"1 appam · 95 g", grams:95, kcal:157, p:4, c:26, f:4, fibre:2, sugar:1, sodium:285, tone:4, desc:"Milk-and-coconut appam with a caramelised rim and custardy middle."},

  {id:"idliSambar", name:"Idli Sambar (2 pc)", ml:"இட்லி சாம்பார்", cat:"Breakfast", serving:"2 idlis with sambar · 200 g", grams:200, kcal:230, p:9, c:44, f:3, fibre:4, sugar:1, sodium:640, tone:4, desc:"Steamed idlis soaked in hot sambar — the simplest, steadiest breakfast there is."},

  {id:"ravaidli", name:"Rava Idli", ml:"ರವಾ ಇಡ್ಲಿ", cat:"Breakfast", serving:"2 idlis · 120 g", grams:120, kcal:138, p:5, c:26, f:2, fibre:2, sugar:1, sodium:384, tone:1, desc:"Semolina idlis with mustard, curry leaves and cashew — instant and fluffy."},

  {id:"kancheepuramidli", name:"Kancheepuram Idli", ml:"காஞ்சிபுரம் இட்லி", cat:"Breakfast", serving:"2 idlis · 130 g", grams:130, kcal:150, p:6, c:29, f:2, fibre:3, sugar:1, sodium:416, tone:3, desc:"Temple-style idlis scented with ginger, cumin and black pepper."},

  {id:"podiidli", name:"Podi Idli", ml:"பொடி இட்லி", cat:"Breakfast", serving:"3 pieces · 140 g", grams:140, kcal:161, p:6, c:31, f:2, fibre:3, sugar:1, sodium:448, tone:2, desc:"Idli cubes tossed in idli podi and ghee — crunchy, warm and dangerously snackable."},

  {id:"friedidli", name:"Fried Idli", ml:"ಫ್ರೈಡ್ ಇಡ್ಲಿ", cat:"Breakfast", serving:"1 bowl · 150 g", grams:150, kcal:172, p:7, c:33, f:2, fibre:3, sugar:1, sodium:480, tone:5, desc:"Pan-fried idli chunks with onions, curry leaves and chilli — leftovers reborn."},

  {id:"miniidliSambar", name:"Mini Idli Sambar", ml:"மினி இட்லி", cat:"Breakfast", serving:"1 bowl · 220 g", grams:220, kcal:253, p:10, c:48, f:3, fibre:4, sugar:1, sodium:704, tone:4, desc:"Button idlis swimming in sambar with a spoon of ghee — comfort in a bowl."},

  {id:"oatsidli", name:"Oats Idli", ml:"ஓட்ஸ் இட்லி", cat:"Breakfast", serving:"3 idlis · 120 g", grams:120, kcal:138, p:5, c:26, f:2, fibre:2, sugar:1, sodium:384, tone:0, desc:"Steamed oats-and-carrot idlis, light and fibre-rich for a gentle start."},

  {id:"ravaupma", name:"Rava Upma", ml:"ರವಾ ಉಪ್ಮಾ", cat:"Breakfast", serving:"1 bowl · 180 g", grams:180, kcal:225, p:6, c:34, f:7, fibre:4, sugar:2, sodium:594, tone:2, desc:"Semolina upma with mustard, cashew, ginger and a mound of hot rava."},

  {id:"vegetableupma", name:"Vegetable Upma", ml:"வெஜிடபிள் உಪ್ಮಾ", cat:"Breakfast", serving:"1 bowl · 200 g", grams:200, kcal:250, p:7, c:38, f:8, fibre:5, sugar:2, sodium:660, tone:0, desc:"Rava upma loaded with carrot, beans, peas and curry leaves."},

  {id:"vermicelliupma", name:"Vermicelli Upma", ml:"ಸೆಮಿಯ ಉಪ್ಮಾ", cat:"Breakfast", serving:"1 bowl · 180 g", grams:180, kcal:225, p:6, c:34, f:7, fibre:4, sugar:2, sodium:594, tone:3, desc:"Roasted vermicelli tossed with vegetables and lemon — light and springy."},

  {id:"breadupma", name:"Bread Upma", ml:"ಬ್ರೆಡ್ ಉಪ್ಮಾ", cat:"Breakfast", serving:"1 plate · 180 g", grams:180, kcal:225, p:6, c:34, f:7, fibre:4, sugar:2, sodium:594, tone:1, desc:"Torn bread cubes stir-fried with onion, tomato and turmeric — five-minute breakfast."},

  {id:"indoriPoha", name:"Indori Poha", ml:"इंदौरी पोहा", cat:"Breakfast", serving:"1 plate · 180 g", grams:180, kcal:234, p:5, c:41, f:6, fibre:4, sugar:3, sodium:558, tone:1, desc:"Fluffy poha with jeeravan masala, sev and sweet-tangy toppings — Indore's morning ritual."},

  {id:"kandapoha", name:"Kanda Poha", ml:"कांदा पोहा", cat:"Breakfast", serving:"1 plate · 180 g", grams:180, kcal:234, p:5, c:41, f:6, fibre:4, sugar:3, sodium:558, tone:3, desc:"Maharashtrian poha with onion, peanuts, lemon and a pinch of sugar."},

  {id:"avalpoha", name:"Aval Poha", ml:"அவல் பொங்கல்", cat:"Breakfast", serving:"1 plate · 170 g", grams:170, kcal:221, p:5, c:39, f:6, fibre:3, sugar:3, sodium:527, tone:4, desc:"South Indian beaten-rice poha with peanuts, curry leaves and lemon."},

  {id:"chudaupma", name:"Chuda Upma", ml:"ଚୁଡ଼ା ଉପମା", cat:"Breakfast", serving:"1 plate · 170 g", grams:170, kcal:221, p:5, c:39, f:6, fibre:3, sugar:3, sodium:527, tone:3, desc:"Odia-style flattened rice with ginger, chilli and fresh coconut."},

  {id:"venpongal", name:"Ven Pongal Bowl", ml:"வெண் பொங்கல்", cat:"Breakfast", serving:"1 bowl · 250 g", grams:250, kcal:312, p:14, c:48, f:8, fibre:9, sugar:4, sodium:800, tone:1, desc:"Rice and moong dal cooked soft with pepper, cumin, ginger and ghee."},

  {id:"kharaPongal", name:"Khara Pongal", ml:"ಖಾರಾ ಪೊಂಗಲ್", cat:"Breakfast", serving:"1 bowl · 250 g", grams:250, kcal:312, p:14, c:48, f:8, fibre:9, sugar:4, sodium:800, tone:3, desc:"Karnataka-style pongal with cashew, pepper and a generous ghee finish."},

  {id:"chakkaraPongal", name:"Sakkarai Pongal", ml:"சக்கரை பொங்கல்", cat:"Breakfast", serving:"1 bowl · 200 g", grams:200, kcal:520, p:12, c:68, f:22, fibre:1, sugar:52, sodium:220, tone:1, desc:"Jaggery-sweetened rice and dal pongal with cardamom, cashew and raisins."},

  {id:"alooParatha", name:"Aloo Paratha", ml:"आलू पराठा", cat:"Breakfast", serving:"1 paratha · 150 g", grams:150, kcal:390, p:10, c:54, f:15, fibre:6, sugar:2, sodium:690, tone:1, desc:"Griddled wheat paratha stuffed with spiced potato, served with curd and pickle."},

  {id:"gobiParatha", name:"Tawa Gobi Paratha", ml:"गोबी पराठा", cat:"Breakfast", serving:"1 paratha · 150 g", grams:150, kcal:390, p:10, c:54, f:15, fibre:6, sugar:2, sodium:690, tone:3, desc:"Stuffed cauliflower paratha with ajwain and green chilli."},

  {id:"paneerParatha", name:"Paneer Paratha", ml:"पनीर पराठा", cat:"Breakfast", serving:"1 paratha · 160 g", grams:160, kcal:416, p:11, c:58, f:16, fibre:6, sugar:2, sodium:736, tone:1, desc:"Soft paratha packed with crumbled paneer, coriander and mild spices."},

  {id:"mooliParatha", name:"Mooli Paratha", ml:"मूली पराठा", cat:"Breakfast", serving:"1 paratha · 150 g", grams:150, kcal:390, p:10, c:54, f:15, fibre:6, sugar:2, sodium:690, tone:0, desc:"Peppery radish paratha, crisp on the tawa and best with white butter."},

  {id:"dalParatha", name:"Dal Paratha", ml:"दाल पराठा", cat:"Breakfast", serving:"1 paratha · 140 g", grams:140, kcal:364, p:10, c:50, f:14, fibre:6, sugar:2, sodium:644, tone:3, desc:"Leftover dal kneaded into wheat dough and griddled golden."},

  {id:"eggParatha", name:"Egg Paratha", ml:"अंडा पराठा", cat:"Breakfast", serving:"1 paratha · 180 g", grams:180, kcal:468, p:13, c:65, f:18, fibre:7, sugar:3, sodium:828, tone:5, desc:"Paratha layered with beaten egg, onion and chilli — a street-side favourite."},

  {id:"lachhaParatha", name:"Lachha Paratha", ml:"लच्छा पराठा", cat:"Breakfast", serving:"1 paratha · 130 g", grams:130, kcal:390, p:9, c:55, f:14, fibre:4, sugar:1, sodium:546, tone:1, desc:"Flaky multi-layered paratha pulled apart at the table."},

  {id:"pudinaParatha", name:"Pudina Paratha", ml:"पुदीना पराठा", cat:"Breakfast", serving:"1 paratha · 120 g", grams:120, kcal:360, p:8, c:50, f:13, fibre:4, sugar:1, sodium:504, tone:0, desc:"Mint-flecked whole-wheat paratha, fresh and fragrant."},

  {id:"rumaliiRoti", name:"Rumali Roti", ml:"रुमाली रोटी", cat:"Breakfast", serving:"1 roti · 70 g", grams:70, kcal:168, p:5, c:31, f:4, fibre:4, sugar:1, sodium:224, tone:3, desc:"Handkerchief-thin roti tossed on an inverted tawa — folds like silk."},

  {id:"tandooriRoti", name:"Tandoori Roti", ml:"तंदूरी रोटी", cat:"Breakfast", serving:"1 roti · 90 g", grams:90, kcal:216, p:6, c:40, f:4, fibre:4, sugar:1, sodium:288, tone:5, desc:"Whole-wheat roti slapped onto a hot tandoor wall, smoky and chewy."},

  {id:"butterNaan", name:"Butter Naan", ml:"बटर नान", cat:"Breakfast", serving:"1 naan · 110 g", grams:110, kcal:330, p:9, c:53, f:9, fibre:3, sugar:2, sodium:572, tone:1, desc:"Pillowy leavened naan brushed with melting butter."},

  {id:"garlicNaan", name:"Garlic Naan", ml:"गार्लिक नान", cat:"Breakfast", serving:"1 naan · 115 g", grams:115, kcal:345, p:9, c:55, f:9, fibre:3, sugar:2, sodium:598, tone:1, desc:"Naan studded with roasted garlic and coriander, blistered in the tandoor."},

  {id:"cheeseNaan", name:"Cheese Naan", ml:"चीज़ नान", cat:"Breakfast", serving:"1 naan · 130 g", grams:130, kcal:390, p:10, c:62, f:10, fibre:3, sugar:3, sodium:676, tone:1, desc:"Naan stuffed with a molten cheese blend and a pinch of chilli flakes."},

  {id:"peshawariNaan", name:"Peshawari Naan", ml:"پشاوری نان", cat:"Breakfast", serving:"1 naan · 130 g", grams:130, kcal:390, p:10, c:62, f:10, fibre:3, sugar:3, sodium:676, tone:3, desc:"Sweet naan filled with coconut, raisins, cashew and a touch of sugar."},

  {id:"amritsariKulchaRev", name:"Amritsari Kulcha (Stuffed)", ml:"ਅੰਮ੍ਰਿਤਸਰੀ ਕੁਲਚਾ", cat:"Breakfast", serving:"1 kulcha · 160 g", grams:160, kcal:464, p:11, c:70, f:14, fibre:4, sugar:3, sodium:896, tone:1, desc:"Crisp masala kulcha with potato-paneer filling, served with chole and butter."},

  {id:"paneerKulcha", name:"Paneer Kulcha", ml:"पनीर कुलचा", cat:"Breakfast", serving:"1 kulcha · 150 g", grams:150, kcal:435, p:10, c:66, f:14, fibre:4, sugar:3, sodium:840, tone:3, desc:"Soft kulcha stuffed with spiced grated paneer and green chilli."},

  /* ── Expanded pantry · Snacks ── */
  {id:"tandooriAloo", name:"Tandoori Aloo", ml:"तंदूरी आलू", cat:"Snacks", serving:"1 bowl · 180 g", grams:180, kcal:396, p:10, c:58, f:14, fibre:4, sugar:5, sodium:648, tone:2, desc:"Baby potatoes roasted in a yoghurt-spice marinade with charred edges."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"bhaturaRev", name:"Chole Bhature (1 pc)", ml:"छोले भटूरे", cat:"Breakfast", serving:"1 bhatura · 100 g", grams:100, kcal:340, p:7, c:46, f:15, fibre:2, sugar:1, sodium:420, tone:1, desc:"Puffed, golden bhatura from the kadhai — pair it with a bowl of chole."},

  {id:"alooPuri", name:"Aloo Puri", ml:"आलू पूरी", cat:"Breakfast", serving:"4 puris with aloo · 200 g", grams:200, kcal:660, p:12, c:80, f:32, fibre:5, sugar:2, sodium:700, tone:1, desc:"Small crisp puris with a homely potato curry — Sunday breakfast material."},

  {id:"bedmiPuri", name:"Bedmi Puri", ml:"बेडमी पूरी", cat:"Breakfast", serving:"2 puris with aloo · 180 g", grams:180, kcal:594, p:11, c:72, f:29, fibre:4, sugar:2, sodium:630, tone:2, desc:"Moong-dal-stuffed puris with spicy hing aloo sabzi, a Braj specialty."},

  {id:"choleKulche", name:"Chole Kulche", ml:"छोले कुलचे", cat:"Breakfast", serving:"1 plate · 300 g", grams:300, kcal:405, p:16, c:51, f:16, fibre:9, sugar:9, sodium:1140, tone:1, desc:"Soft kulchas alongside tangy, chatpata chole with chopped onions."},

  {id:"misalPavRev", name:"Misal Pav Bowl", ml:"मिसळ पाव", cat:"Breakfast", serving:"1 bowl with pav · 350 g", grams:350, kcal:472, p:19, c:60, f:18, fibre:10, sugar:10, sodium:1330, tone:2, desc:"Sprouted moth beans in fiery kat, topped with farsan, onion and lemon."},

  {id:"usalPav", name:"Usal Pav", ml:"उसळ पाव", cat:"Breakfast", serving:"1 bowl with pav · 300 g", grams:300, kcal:405, p:16, c:51, f:16, fibre:9, sugar:9, sodium:1140, tone:4, desc:"Maharashtrian mixed-bean usal with soft pav for dipping."},

  {id:"pavBhajiRev", name:"Pav Bhaji Plate", ml:"पाव भाजी", cat:"Breakfast", serving:"1 plate · 330 g", grams:330, kcal:446, p:18, c:56, f:17, fibre:10, sugar:10, sodium:1254, tone:1, desc:"Buttery mashed-vegetable bhaji with toasted pav, onion and lime."},

  /* ── Expanded pantry · Snacks ── */
  {id:"vadaPavRev", name:"Vada Pav (with chutney)", ml:"वडा पाव", cat:"Snacks", serving:"1 vada pav · 150 g", grams:150, kcal:262, p:8, c:36, f:10, fibre:6, sugar:6, sodium:645, tone:1, desc:"Batata vada in a soft pav with dry garlic chutney and fried chilli."},

  {id:"dabeliMasala", name:"Masala Dabeli", ml:"कच्छी दाबेली", cat:"Snacks", serving:"1 dabeli · 140 g", grams:140, kcal:245, p:7, c:34, f:9, fibre:6, sugar:6, sodium:602, tone:2, desc:"Sweet-spicy potato filling, pomegranate, sev and butter-toasted pav."},

  {id:"khandvi", name:"Khandvi", ml:"ખાંડવી", cat:"Snacks", serving:"1 plate · 130 g", grams:130, kcal:286, p:7, c:42, f:10, fibre:3, sugar:4, sodium:468, tone:1, desc:"Silky gram-flour rolls with mustard tempering and fresh coconut."},

  {id:"dhoklaRev", name:"Khaman Dhokla Plate", ml:"ખમણ ઢોકળા", cat:"Snacks", serving:"1 plate · 150 g", grams:150, kcal:330, p:8, c:48, f:12, fibre:4, sugar:4, sodium:540, tone:3, desc:"Spongy steamed besan cakes with mustard seeds, curry leaves and coriander."},

  {id:"sevdhokla", name:"Sev Khamani", ml:"સેવ ખમણી", cat:"Snacks", serving:"1 bowl · 140 g", grams:140, kcal:308, p:8, c:45, f:11, fibre:4, sugar:4, sodium:504, tone:1, desc:"Crumbled khaman tossed with sev, onion, pomegranate and green chilli."},

  {id:"patra", name:"Patra (Alu Vadi)", ml:"પાત્રા", cat:"Snacks", serving:"3 pieces · 140 g", grams:140, kcal:308, p:8, c:45, f:11, fibre:4, sugar:4, sodium:504, tone:0, desc:"Colocasia leaves rolled with sweet-spicy gram-flour paste and steamed."},

  {id:"fafda", name:"Fafda", ml:"ફાફડા", cat:"Snacks", serving:"1 plate · 120 g", grams:120, kcal:336, p:7, c:36, f:18, fibre:3, sugar:3, sodium:504, tone:1, desc:"Thin crisp gram-flour ribbons with papaya sambharo — a Gujarati Sunday must."},

  {id:"jalebiFafda", name:"Jalebi & Fafda", ml:"જલેબી ફાફડા", cat:"Snacks", serving:"1 plate · 180 g", grams:180, kcal:612, p:8, c:83, f:28, fibre:2, sugar:36, sodium:162, tone:3, desc:"The classic Gujarati sweet-savoury pairing of syrupy jalebi and crunchy fafda."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"theplaRev", name:"Methi Thepla Plate", ml:"મેથી થેપલા", cat:"Breakfast", serving:"2 theplas · 100 g", grams:100, kcal:230, p:7, c:42, f:4, fibre:6, sugar:1, sodium:280, tone:3, desc:"Fenugreek flatbreads with curd, chundo and a cup of chai."},

  /* ── Expanded pantry · Snacks ── */
  {id:"khakhra", name:"Masala Khakhra", ml:"ખાખરા", cat:"Snacks", serving:"3 khakhras · 90 g", grams:90, kcal:198, p:5, c:29, f:7, fibre:2, sugar:3, sodium:324, tone:3, desc:"Paper-thin roasted wheat crisp with cumin, chilli and turmeric."},

  {id:"muthiyaRev", name:"Muthiya Bowl", ml:"મુઠિયા", cat:"Snacks", serving:"1 bowl · 160 g", grams:160, kcal:352, p:9, c:51, f:13, fibre:4, sugar:5, sodium:576, tone:0, desc:"Steamed bottle-gourd and wheat dumplings finished with sesame tempering."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"pohaJalebi", name:"Poha Jalebi", ml:"पोहा जलेबी", cat:"Breakfast", serving:"1 plate · 250 g", grams:250, kcal:850, p:11, c:115, f:39, fibre:3, sugar:50, sodium:225, tone:2, desc:"Indore's iconic sweet-and-savoury breakfast duo served side by side."},

  {id:"sabudanaKhichdiRev", name:"Sabudana Khichdi Bowl", ml:"साबुदाणा खिचडी", cat:"Breakfast", serving:"1 bowl · 220 g", grams:220, kcal:275, p:8, c:42, f:9, fibre:6, sugar:2, sodium:726, tone:3, desc:"Sago pearls tossed with peanuts, potato, cumin and green chilli."},

  /* ── Expanded pantry · Snacks ── */
  {id:"sabudanaVadaRev", name:"Sabudana Vada Plate", ml:"साबुदाणा वडा", cat:"Snacks", serving:"3 vadas · 150 g", grams:150, kcal:420, p:9, c:45, f:22, fibre:4, sugar:4, sodium:630, tone:1, desc:"Crisp sago-peanut patties with sweet curd chutney."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"thalipeeth", name:"Thalipeeth", ml:"थालीपीठ", cat:"Breakfast", serving:"1 thalipeeth · 130 g", grams:130, kcal:299, p:9, c:55, f:6, fibre:8, sugar:1, sodium:364, tone:3, desc:"Multigrain Maharashtrian flatbread with onion, coriander and buttermilk."},

  /* ── Expanded pantry · Snacks ── */
  {id:"kothimbirVadi", name:"Kothimbir Vadi", ml:"कोथिंबीर वडी", cat:"Snacks", serving:"4 pieces · 140 g", grams:140, kcal:308, p:8, c:45, f:11, fibre:4, sugar:4, sodium:504, tone:0, desc:"Steamed coriander-and-besan squares, pan-fried crisp."},

  /* ── Expanded pantry · Desserts ── */
  {id:"puranPoliRev", name:"Puran Poli Plate", ml:"पुरण पोळी", cat:"Desserts", serving:"1 poli · 120 g", grams:120, kcal:360, p:6, c:50, f:15, fibre:2, sugar:34, sodium:144, tone:1, desc:"Sweet chana-jaggery stuffed poli with a generous spoon of ghee."},

  {id:"modak", name:"Ukadiche Modak", ml:"उकडीचे मोदक", cat:"Desserts", serving:"2 modaks · 120 g", grams:120, kcal:360, p:6, c:50, f:15, fibre:2, sugar:34, sodium:144, tone:1, desc:"Steamed rice-flour dumplings with coconut-jaggery filling — Ganesh Chaturthi's blessing."},

  /* ── Expanded pantry · Snacks ── */
  {id:"shankarpali", name:"Shankarpali", ml:"शंकरपाळी", cat:"Snacks", serving:"1 handful · 50 g", grams:50, kcal:170, p:2, c:23, f:8, fibre:1, sugar:10, sodium:45, tone:3, desc:"Sweet diamond-shaped fried biscuits, crisp and lightly cardamom-scented."},

  {id:"chivda", name:"Poha Chivda", ml:"पोहा चिवडा", cat:"Snacks", serving:"1 bowl · 60 g", grams:60, kcal:150, p:4, c:18, f:7, fibre:1, sugar:1, sodium:240, tone:1, desc:"Thin flattened-rice mixture with peanuts, coconut, raisins and curry leaves."},

  /* ── Expanded pantry · Desserts ── */
  {id:"ladoo", name:"Besan Ladoo", ml:"बेसन लड्डू", cat:"Desserts", serving:"2 ladoos · 100 g", grams:100, kcal:300, p:5, c:42, f:12, fibre:2, sugar:28, sodium:120, tone:1, desc:"Roasted gram-flour balls bound with ghee and cardamom — melt-in-mouth festive sweet."},

  {id:"motichoor", name:"Motichoor Ladoo", ml:"मोतीचूर लड्डू", cat:"Desserts", serving:"2 ladoos · 100 g", grams:100, kcal:340, p:4, c:46, f:16, fibre:1, sugar:20, sodium:90, tone:1, desc:"Tiny boondi pearls set in sugar syrup and shaped into soft golden ladoos."},

  {id:"kajuKatli", name:"Kaju Katli", ml:"काजू कतली", cat:"Desserts", serving:"3 diamonds · 60 g", grams:60, kcal:180, p:3, c:25, f:8, fibre:1, sugar:17, sodium:72, tone:3, desc:"Smooth cashew fudge with edible silver leaf — Diwali's elegant classic."},

  {id:"peda", name:"Mathura Peda", ml:"मथुरा पेड़ा", cat:"Desserts", serving:"2 pieces · 80 g", grams:80, kcal:208, p:5, c:27, f:9, fibre:0, sugar:21, sodium:88, tone:1, desc:"Slow-cooked khoya peda, grainy, rich and gently caramelised."},

  {id:"kalakand", name:"Kalakand", ml:"कलाकंद", cat:"Desserts", serving:"2 pieces · 100 g", grams:100, kcal:260, p:6, c:34, f:11, fibre:0, sugar:26, sodium:110, tone:1, desc:"Milky, grainy cottage-cheese fudge finished with pistachio slivers."},

  {id:"barfi", name:"Coconut Barfi (Extra)", ml:"बर्फी", cat:"Desserts", serving:"2 pieces · 60 g", grams:60, kcal:180, p:3, c:25, f:8, fibre:1, sugar:17, sodium:72, tone:3, desc:"Diamond-cut coconut barfi with cardamom and a whisper of rose."},

  {id:"imarti", name:"Imarti", ml:"इमरती", cat:"Desserts", serving:"1 piece · 90 g", grams:90, kcal:306, p:4, c:41, f:14, fibre:1, sugar:18, sodium:81, tone:1, desc:"Urad-flour flower-shaped sweet soaked in saffron syrup."},

  {id:"gujiya", name:"Gujiya", ml:"गुजिया", cat:"Desserts", serving:"2 pieces · 120 g", grams:120, kcal:408, p:5, c:55, f:19, fibre:1, sugar:24, sodium:108, tone:1, desc:"Stuffed sweet pastry with khoya, coconut and dry fruit — Holi's fried treasure."},

  {id:"malpua", name:"Malpua", ml:"मालपुआ", cat:"Desserts", serving:"2 pieces · 120 g", grams:120, kcal:408, p:5, c:55, f:19, fibre:1, sugar:24, sodium:108, tone:2, desc:"Syrup-soaked flour pancakes, soft and fragrant with fennel."},

  {id:"rabri", name:"Rabri", ml:"रबड़ी", cat:"Desserts", serving:"1 bowl · 150 g", grams:150, kcal:390, p:9, c:51, f:16, fibre:1, sugar:39, sodium:165, tone:3, desc:"Reduced milk with layered malai, cardamom and slivered nuts."},

  {id:"kulfiFalooda", name:"Kulfi Falooda", ml:"कुल्फी फालूदा", cat:"Desserts", serving:"1 glass · 220 g", grams:220, kcal:484, p:9, c:62, f:24, fibre:1, sugar:55, sodium:154, tone:3, desc:"Dense kulfi with rose syrup, vermicelli, basil seeds and nuts."},

  {id:"phirni", name:"Phirni", ml:"फिरनी", cat:"Desserts", serving:"1 bowl · 160 g", grams:160, kcal:288, p:7, c:45, f:10, fibre:2, sugar:32, sodium:144, tone:1, desc:"Ground-rice milk pudding set in earthen bowls, chilled and cardamom-scented."},

  /* ── Expanded pantry · Grill ── */
  {id:"seekhKebabRev", name:"Mutton Seekh Kebab Plate", ml:"सीख कबाब", cat:"Grill", serving:"4 kebabs · 180 g", grams:180, kcal:405, p:36, c:11, f:24, fibre:2, sugar:3, sodium:936, tone:5, desc:"Charred minced-mutton skewers with mint chutney and onion rings."},

  {id:"reshmiKebab", name:"Reshmi Kebab", ml:"रेशमी कबाब", cat:"Grill", serving:"4 kebabs · 180 g", grams:180, kcal:405, p:36, c:11, f:24, fibre:2, sugar:3, sodium:936, tone:1, desc:"Silky chicken kebabs in cream-cheese marinade, grilled until tender."},

  {id:"malaiTikka", name:"Chicken Malai Tikka", ml:"मलाई टिक्का", cat:"Grill", serving:"1 plate · 180 g", grams:180, kcal:324, p:43, c:5, f:14, fibre:1, sugar:3, sodium:936, tone:1, desc:"Creamy, mild chicken tikka with cardamom and sharp cheddar notes."},

  {id:"tandooriFish", name:"Tandoori Fish Tikka", ml:"तंदूरी फिश टिक्का", cat:"Grill", serving:"1 plate · 180 g", grams:180, kcal:270, p:43, c:2, f:10, fibre:0, sugar:1, sodium:648, tone:4, desc:"Ajwain and yoghurt marinated fish chunks roasted in the tandoor."},

  {id:"soyaChaap", name:"Soya Chaap Tikka", ml:"सोया चाप", cat:"Grill", serving:"2 pieces · 180 g", grams:180, kcal:324, p:43, c:5, f:14, fibre:1, sugar:3, sodium:936, tone:3, desc:"Chewy soya chaap marinated in spiced yoghurt and charred on skewers."},

  {id:"mushroomTikka", name:"Mushroom Tikka", ml:"मशरूम टिक्का", cat:"Grill", serving:"1 plate · 160 g", grams:160, kcal:344, p:22, c:13, f:22, fibre:2, sugar:5, sodium:832, tone:3, desc:"Button mushrooms in a smoky yoghurt marinade, grilled with peppers."},

  {id:"paneerMalai", name:"Paneer Malai Tikka", ml:"पनीर मलाई टिक्का", cat:"Grill", serving:"1 plate · 180 g", grams:180, kcal:387, p:25, c:14, f:25, fibre:3, sugar:5, sodium:936, tone:1, desc:"Soft paneer cubes in a cream-and-cheese marinade, kissed by charcoal."},

  {id:"hariyaliTikka", name:"Hariyali Chicken Tikka", ml:"हरियाली टिक्का", cat:"Grill", serving:"1 plate · 180 g", grams:180, kcal:324, p:43, c:5, f:14, fibre:1, sugar:3, sodium:936, tone:0, desc:"Mint-coriander marinated chicken, bright green and juicy from the grill."},

  {id:"tangdiKebab", name:"Tangdi Kebab", ml:"टंगड़ी कबाब", cat:"Grill", serving:"1 leg piece · 180 g", grams:180, kcal:324, p:43, c:5, f:14, fibre:1, sugar:3, sodium:936, tone:2, desc:"Whole chicken drumstick marinated in red masala and roasted till charred."},

  {id:"muttonBurrah", name:"Mutton Burrah Kebab", ml:"मटन बुर्रा", cat:"Grill", serving:"1 plate · 200 g", grams:200, kcal:560, p:44, c:4, f:40, fibre:1, sugar:2, sodium:840, tone:5, desc:"Smoky mutton chops marinated in raw papaya and warm spices."},

  {id:"fishAmritsariRev", name:"Amritsari Fish Tikka", ml:"अमृतसरी फिश", cat:"Grill", serving:"1 plate · 180 g", grams:180, kcal:342, p:36, c:9, f:18, fibre:2, sugar:3, sodium:936, tone:4, desc:"Carom-spiced fish fillets, crisp outside and flaky within."},

  {id:"chickenSeekh", name:"Chicken Seekh Kebab", ml:"चिकन सीख कबाब", cat:"Grill", serving:"4 kebabs · 160 g", grams:160, kcal:360, p:32, c:10, f:22, fibre:2, sugar:3, sodium:832, tone:2, desc:"Juicy minced-chicken skewers with green chilli, coriander and garam masala."},

  {id:"shamiKebab", name:"Shami Kebab", ml:"शामी कबाब", cat:"Grill", serving:"4 kebabs · 150 g", grams:150, kcal:338, p:30, c:9, f:20, fibre:2, sugar:3, sodium:780, tone:5, desc:"Chana-dal and mutton patties, delicate and aromatic with whole spices."},

  {id:"chickenTikkaRev", name:"Chicken Tikka (Dry)", ml:"चिकन टिक्का", cat:"Grill", serving:"6 pieces · 180 g", grams:180, kcal:324, p:43, c:5, f:14, fibre:1, sugar:3, sodium:936, tone:2, desc:"Charred boneless chicken in a classic red tandoori marinade."},

  {id:"achariTikka", name:"Achari Chicken Tikka", ml:"अचारी टिक्का", cat:"Grill", serving:"1 plate · 180 g", grams:180, kcal:324, p:43, c:5, f:14, fibre:1, sugar:3, sodium:936, tone:3, desc:"Pickle-spiced chicken tikka with mustard, fennel and nigella."},

  {id:"buffaloWings", name:"Tandoori Chicken Wings", ml:"तंदूरी विंग्स", cat:"Grill", serving:"6 wings · 180 g", grams:180, kcal:477, p:38, c:22, f:27, fibre:2, sugar:3, sodium:1008, tone:2, desc:"Oven-roasted wings glazed with tangy tandoori masala."},

  /* ── Expanded pantry · Snacks ── */
  {id:"cornCheeseBalls", name:"Corn Cheese Balls", ml:"कॉर्न चीज़ बॉल्स", cat:"Snacks", serving:"6 balls · 150 g", grams:150, kcal:420, p:9, c:45, f:22, fibre:4, sugar:4, sodium:630, tone:1, desc:"Crisp breaded spheres of sweet corn and stretchy cheese."},

  /* ── Expanded pantry · Bakery ── */
  {id:"cheeseGarlicBread", name:"Cheese Garlic Bread", ml:"चीज़ गार्लिक ब्रेड", cat:"Bakery", serving:"4 slices · 180 g", grams:180, kcal:540, p:16, c:65, f:24, fibre:4, sugar:5, sodium:936, tone:1, desc:"Toasted baguette with garlic butter, herbs and bubbling mozzarella."},

  /* ── Expanded pantry · Snacks ── */
  {id:"vegCutletRev", name:"Vegetable Cutlet Plate", ml:"वेज कटलेट", cat:"Snacks", serving:"2 cutlets · 160 g", grams:160, kcal:448, p:10, c:48, f:24, fibre:4, sugar:4, sodium:672, tone:3, desc:"Spiced vegetable and potato patties crumbed and shallow-fried."},

  /* ── Expanded pantry · Indian ── */
  {id:"paneerTikkaMasala", name:"Paneer Tikka Masala", ml:"पनीर टिक्का मसाला", cat:"Indian", serving:"1 bowl · 220 g", grams:220, kcal:374, p:20, c:20, f:25, fibre:4, sugar:8, sodium:946, tone:1, desc:"Charred paneer simmered in a velvety onion-tomato masala with kasuri methi."},

  {id:"shahiPaneer", name:"Shahi Paneer", ml:"शाही पनीर", cat:"Indian", serving:"1 bowl · 220 g", grams:220, kcal:374, p:20, c:20, f:25, fibre:4, sugar:8, sodium:946, tone:3, desc:"Mughlai paneer in a saffron-cashew cream gravy, rich and mildly sweet."},

  {id:"kadaiPaneer", name:"Kadai Paneer", ml:"कड़ाही पनीर", cat:"Indian", serving:"1 bowl · 230 g", grams:230, kcal:391, p:21, c:21, f:26, fibre:5, sugar:8, sodium:989, tone:1, desc:"Paneer tossed with peppers, onion and freshly pounded kadai masala."},

  {id:"paneerLababdar", name:"Paneer Lababdar", ml:"पनीर लबाबदार", cat:"Indian", serving:"1 bowl · 230 g", grams:230, kcal:391, p:21, c:21, f:26, fibre:5, sugar:8, sodium:989, tone:1, desc:"Grated and cubed paneer in a silky tomato gravy finished with cream."},

  {id:"paneerDoPyaza", name:"Paneer Do Pyaza", ml:"पनीर दो प्याज़ा", cat:"Indian", serving:"1 bowl · 230 g", grams:230, kcal:391, p:21, c:21, f:26, fibre:5, sugar:8, sodium:989, tone:2, desc:"Paneer with double the onions — some sautéed, some charred, all sweet."},

  {id:"methiMalaiPaneer", name:"Methi Malai Paneer", ml:"मेथी मलाई पनीर", cat:"Indian", serving:"1 bowl · 230 g", grams:230, kcal:391, p:21, c:21, f:26, fibre:5, sugar:8, sodium:989, tone:0, desc:"Fenugreek leaves and paneer in a mild, creamy white gravy."},

  {id:"paneerBhurji", name:"Paneer Bhurji", ml:"पनीर भुर्जी", cat:"Indian", serving:"1 bowl · 180 g", grams:180, kcal:387, p:25, c:14, f:25, fibre:3, sugar:5, sodium:936, tone:1, desc:"Crumbled paneer scrambled with onion, tomato, capsicum and pav bhaji masala."},

  {id:"matarPaneer", name:"Matar Paneer", ml:"मटर पनीर", cat:"Indian", serving:"1 bowl · 220 g", grams:220, kcal:374, p:20, c:20, f:25, fibre:4, sugar:8, sodium:946, tone:0, desc:"Green peas and paneer in a familiar homely tomato-onion curry."},

  {id:"malaiKofta", name:"Shahi Malai Kofta", ml:"मलाई कोफ्ता", cat:"Indian", serving:"1 bowl · 240 g", grams:240, kcal:444, p:18, c:29, f:30, fibre:5, sugar:8, sodium:1104, tone:3, desc:"Soft paneer-potato dumplings floating in a fragrant cashew-cream sauce."},

  {id:"navratanKorma", name:"Navratan Korma", ml:"नवरतन कोरमा", cat:"Indian", serving:"1 bowl · 230 g", grams:230, kcal:425, p:17, c:28, f:29, fibre:5, sugar:8, sodium:1058, tone:1, desc:"Nine-jewel vegetable korma with paneer, nuts, fruit and a creamy gravy."},

  {id:"vegKolhapuri", name:"Veg Kolhapuri", ml:"वेज कोल्हापुरी", cat:"Indian", serving:"1 bowl · 220 g", grams:220, kcal:231, p:7, c:24, f:12, fibre:7, sugar:8, sodium:836, tone:2, desc:"Mixed vegetables in a fiery Kolhapuri masala with fresh coconut and dry chillies."},

  {id:"mixVegCurry", name:"Mix Veg Curry", ml:"मिक्स वेज करी", cat:"Indian", serving:"1 bowl · 220 g", grams:220, kcal:231, p:7, c:24, f:12, fibre:7, sugar:8, sodium:836, tone:0, desc:"Seasonal vegetables in a lightly spiced onion-tomato gravy."},

  {id:"chanaMasala", name:"Chana Masala (Dry)", ml:"छना मसाला", cat:"Indian", serving:"1 bowl · 200 g", grams:200, kcal:250, p:7, c:24, f:14, fibre:8, sugar:5, sodium:700, tone:1, desc:"Dhaba-style chickpeas tossed with onion, ginger, amchur and coriander."},

  {id:"amritsariChole", name:"Amritsari Chole", ml:"ਅੰਮ੍ਰਿਤਸਰੀ ਛੋਲੇ", cat:"Indian", serving:"1 bowl · 220 g", grams:220, kcal:231, p:7, c:24, f:12, fibre:7, sugar:8, sodium:836, tone:2, desc:"Dark, tea-simmered chickpeas with pomegranate seed and chole masala."},

  {id:"dalFryRev", name:"Dal Fry Bowl", ml:"दाल फ्राई", cat:"Indian", serving:"1 bowl · 200 g", grams:200, kcal:290, p:14, c:38, f:10, fibre:9, sugar:4, sodium:720, tone:1, desc:"Yellow dal tempered with cumin, garlic, tomato and a bright ghee tadka."},

  {id:"lasooniDal", name:"Lasooni Dal Tadka", ml:"लहसुनी दाल", cat:"Indian", serving:"1 bowl · 200 g", grams:200, kcal:290, p:14, c:38, f:10, fibre:9, sugar:4, sodium:720, tone:3, desc:"Toor dal with a bold garlic-and-dried-red-chilli tempering."},

  {id:"dalPalak", name:"Dal Palak", ml:"दाल पालक", cat:"Indian", serving:"1 bowl · 220 g", grams:220, kcal:242, p:14, c:35, f:6, fibre:9, sugar:4, sodium:660, tone:0, desc:"Moong dal simmered with spinach, ginger and cumin — light and iron-rich."},

  {id:"moongDalTadka", name:"Moong Dal Tadka", ml:"मूंग दाल तड़का", cat:"Indian", serving:"1 bowl · 200 g", grams:200, kcal:220, p:13, c:32, f:5, fibre:8, sugar:4, sodium:600, tone:3, desc:"Yellow moong dal with a crackling cumin and curry-leaf tadka."},

  {id:"panchmelDal", name:"Panchmel Dal", ml:"पंचमेल दाल", cat:"Indian", serving:"1 bowl · 210 g", grams:210, kcal:231, p:14, c:34, f:5, fibre:8, sugar:4, sodium:630, tone:1, desc:"Rajasthani five-lentil dal, balanced and gently spiced."},

  {id:"dalBaatiChurma", name:"Dal Baati Churma", ml:"दाल बाटी चूरमा", cat:"Indian", serving:"1 plate · 300 g", grams:300, kcal:405, p:16, c:51, f:16, fibre:9, sugar:9, sodium:1140, tone:1, desc:"Ghee-dipped baati with panchmel dal and sweet crumbled churma."},

  {id:"kadhiPakora", name:"Kadhi Pakora", ml:"कढ़ी पकोड़ा", cat:"Indian", serving:"1 bowl · 240 g", grams:240, kcal:252, p:8, c:26, f:13, fibre:7, sugar:8, sodium:912, tone:3, desc:"Golden onion pakoras in a tangy besan-yoghurt kadhi."},

  {id:"rajmaMasala", name:"Rajma Masala Bowl", ml:"राजमा मसाला", cat:"Indian", serving:"1 bowl · 220 g", grams:220, kcal:231, p:7, c:24, f:12, fibre:7, sugar:8, sodium:836, tone:5, desc:"Kidney beans slow-cooked in a thick tomato-onion gravy with kasuri methi."},

  {id:"soyaChunkCurry", name:"Soya Chunk Curry", ml:"सोया चंक करी", cat:"Indian", serving:"1 bowl · 220 g", grams:220, kcal:231, p:7, c:24, f:12, fibre:7, sugar:8, sodium:836, tone:3, desc:"Protein-rich soya chunks in a spiced onion-tomato masala."},

  {id:"alooMatar", name:"Aloo Matar", ml:"आलू मटर", cat:"Indian", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:1, desc:"Potato and pea curry — the everyday north Indian comfort bowl."},

  {id:"alooPalak", name:"Aloo Palak", ml:"आलू पालक", cat:"Indian", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:0, desc:"Spinach and potato curry with garlic and a soft ghee finish."},

  {id:"gobiMatar", name:"Gobi Matar", ml:"गोबी मटर", cat:"Indian", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:3, desc:"Cauliflower and green peas in a mild home-style masala."},

  {id:"bhindiDoPyaza", name:"Bhindi Do Pyaza", ml:"भिंडी दो प्याज़ा", cat:"Indian", serving:"1 bowl · 180 g", grams:180, kcal:225, p:6, c:22, f:13, fibre:7, sugar:4, sodium:630, tone:0, desc:"Okra sautéed with twice the onions until crisp and caramelised."},

  {id:"bharwaBhindi", name:"Bharwa Bhindi", ml:"भरवां भिंडी", cat:"Indian", serving:"1 bowl · 180 g", grams:180, kcal:225, p:6, c:22, f:13, fibre:7, sugar:4, sodium:630, tone:3, desc:"Okra slit and stuffed with roasted peanut-spice mixture."},

  {id:"tindaMasala", name:"Tinda Masala", ml:"टिंडा मसाला", cat:"Indian", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:0, desc:"Tender apple gourds simmered in a light onion-tomato masala."},

  {id:"kadduKhatta", name:"Kaddu ka Khatta", ml:"कद्दू का खट्टा", cat:"Indian", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:1, desc:"Sweet-sour pumpkin curry with jaggery, tamarind and fenugreek."},

  {id:"laukiKofta", name:"Lauki Kofta", ml:"लौकी कोफ्ता", cat:"Indian", serving:"1 bowl · 230 g", grams:230, kcal:425, p:17, c:28, f:29, fibre:5, sugar:8, sodium:1058, tone:0, desc:"Bottle-gourd dumplings in a smooth spiced tomato gravy."},

  {id:"kashmiriDumAloo", name:"Kashmiri Dum Aloo", ml:"कश्मीरी दम आलू", cat:"Indian", serving:"1 bowl · 220 g", grams:220, kcal:231, p:7, c:24, f:12, fibre:7, sugar:8, sodium:836, tone:2, desc:"Baby potatoes slow-cooked in a fennel-and-yoghurt Kashmiri gravy."},

  /* ── Expanded pantry · Dinner ── */
  {id:"muttonKorma", name:"Mutton Korma", ml:"मटन कोरमा", cat:"Dinner", serving:"1 bowl · 220 g", grams:220, kcal:462, p:40, c:13, f:29, fibre:4, sugar:6, sodium:1012, tone:5, desc:"Tender mutton in a pale, aromatic korma gravy with curd and nuts."},

  {id:"chickenKorma", name:"Chicken Korma", ml:"चिकन कोरमा", cat:"Dinner", serving:"1 bowl · 220 g", grams:220, kcal:418, p:37, c:18, f:23, fibre:4, sugar:8, sodium:1056, tone:3, desc:"Chicken braised in a mild cashew-and-yoghurt korma with fried onions."},

  {id:"chickenRara", name:"Chicken Rara", ml:"चिकन रारा", cat:"Dinner", serving:"1 bowl · 230 g", grams:230, kcal:437, p:39, c:18, f:24, fibre:5, sugar:8, sodium:1104, tone:2, desc:"Chicken pieces and minced keema cooked together in a robust Punjabi masala."},

  {id:"chickenHandi", name:"Chicken Handi", ml:"चिकन हांडी", cat:"Dinner", serving:"1 bowl · 240 g", grams:240, kcal:456, p:41, c:19, f:25, fibre:5, sugar:8, sodium:1152, tone:1, desc:"Buttery chicken curry with onion, capsicum and cream, served in a handi."},

  {id:"chickenLababdar", name:"Chicken Lababdar", ml:"चिकन लबाबदार", cat:"Dinner", serving:"1 bowl · 240 g", grams:240, kcal:456, p:41, c:19, f:25, fibre:5, sugar:8, sodium:1152, tone:2, desc:"Rich tomato-cream chicken curry with fenugreek and ginger juliennes."},

  {id:"chickenSaagwala", name:"Chicken Saagwala", ml:"चिकन सागवाला", cat:"Dinner", serving:"1 bowl · 230 g", grams:230, kcal:345, p:37, c:14, f:16, fibre:3, sugar:6, sodium:966, tone:0, desc:"Chicken simmered with spinach, garlic and warming spices."},

  {id:"methiChicken", name:"Methi Chicken", ml:"मेथी चिकन", cat:"Dinner", serving:"1 bowl · 230 g", grams:230, kcal:345, p:37, c:14, f:16, fibre:3, sugar:6, sodium:966, tone:3, desc:"Home-style chicken curry loaded with fresh fenugreek leaves."},

  {id:"chickenDoPyaza", name:"Chicken Do Pyaza", ml:"चिकन दो प्याज़ा", cat:"Dinner", serving:"1 bowl · 240 g", grams:240, kcal:456, p:41, c:19, f:25, fibre:5, sugar:8, sodium:1152, tone:1, desc:"Chicken with sautéed and charred onions in a glossy brown gravy."},

  {id:"kolhapuriChicken", name:"Kolhapuri Chicken", ml:"कोल्हापुरी चिकन", cat:"Dinner", serving:"1 bowl · 240 g", grams:240, kcal:456, p:41, c:19, f:25, fibre:5, sugar:8, sodium:1152, tone:2, desc:"Bold, fiery chicken curry with coconut, dry red chillies and kanda-lasun masala."},

  {id:"muttonNihari", name:"Mutton Nihari", ml:"मटन निहारी", cat:"Dinner", serving:"1 bowl · 260 g", grams:260, kcal:546, p:47, c:16, f:34, fibre:5, sugar:6, sodium:1196, tone:5, desc:"Slow-cooked mutton shank in a deep, spice-laden nihari gravy."},

  {id:"keemaMatar", name:"Keema Matar", ml:"कीमा मटर", cat:"Dinner", serving:"1 bowl · 220 g", grams:220, kcal:462, p:40, c:13, f:29, fibre:4, sugar:6, sodium:1012, tone:2, desc:"Minced mutton cooked with green peas and whole garam masala."},

  {id:"punjabiEggCurry", name:"Punjabi Egg Curry", ml:"पंजाबी अंडा करी", cat:"Dinner", serving:"1 bowl · 220 g", grams:220, kcal:341, p:22, c:13, f:22, fibre:3, sugar:6, sodium:880, tone:1, desc:"Boiled eggs in a thick onion-tomato gravy with a smoky dhaba finish."},

  {id:"eggMasalaRoast", name:"Egg Masala Roast", ml:"ஆண்டா மசாலா", cat:"Dinner", serving:"2 eggs with masala · 200 g", grams:200, kcal:310, p:20, c:12, f:20, fibre:2, sugar:5, sodium:800, tone:2, desc:"Roasted eggs coated in a pepper-onion masala, Chettinad style."},

  /* ── Expanded pantry · Seafood ── */
  {id:"fishTikkaMasala", name:"Fish Tikka Masala", ml:"फिश टिक्का मसाला", cat:"Seafood", serving:"1 bowl · 220 g", grams:220, kcal:264, p:31, c:13, f:11, fibre:3, sugar:6, sodium:924, tone:4, desc:"Grilled fish tucked into a creamy tomato-fenugreek gravy."},

  {id:"prawnKoliwada", name:"Prawns Koliwada", ml:"कोळीवाडा प्रॉन्स", cat:"Seafood", serving:"1 plate · 180 g", grams:180, kcal:369, p:32, c:18, f:18, fibre:2, sugar:3, sodium:900, tone:2, desc:"Mumbai's crisp batter-fried prawns with carom seeds and a squeeze of lime."},

  {id:"bangdaFry", name:"Bangda Fry", ml:"बांगडा फ्राय", cat:"Seafood", serving:"1 fish · 160 g", grams:160, kcal:304, p:32, c:8, f:16, fibre:2, sugar:2, sodium:832, tone:2, desc:"Mackerel coated in coastal red masala and shallow-fried crisp."},

  {id:"surmaiRawaFry", name:"Surmai Rawa Fry", ml:"सुरमई रवा फ्राय", cat:"Seafood", serving:"1 slice · 160 g", grams:160, kcal:304, p:32, c:8, f:16, fibre:2, sugar:2, sodium:832, tone:4, desc:"Kingfish steak crusted in semolina and pan-fried golden."},

  {id:"bombilFry", name:"Bombil Fry", ml:"बोंबिल फ्राय", cat:"Seafood", serving:"2 fish · 140 g", grams:140, kcal:266, p:28, c:7, f:14, fibre:1, sugar:2, sodium:728, tone:5, desc:"Malvani Bombay-duck fry, delicately crisp and impossible to stop eating."},

  /* ── Expanded pantry · Dinner ── */
  {id:"kolhapuriMutton", name:"Kolhapuri Mutton", ml:"कोल्हापुरी मटण", cat:"Dinner", serving:"1 bowl · 240 g", grams:240, kcal:504, p:43, c:14, f:31, fibre:4, sugar:6, sodium:1104, tone:5, desc:"Fiery mutton curry with freshly roasted Kolhapuri kanda masala."},

  /* ── Expanded pantry · Lunch ── */
  {id:"zunkaBhakri", name:"Zunka Bhakar", ml:"झुणका भाकर", cat:"Lunch", serving:"1 plate · 250 g", grams:250, kcal:338, p:14, c:42, f:13, fibre:8, sugar:8, sodium:950, tone:3, desc:"Rustic jowar bhakri with soft, spiced gram-flour zunka."},

  {id:"pithlaBhakri", name:"Pithla Bhakri", ml:"पिठला भाकरी", cat:"Lunch", serving:"1 plate · 240 g", grams:240, kcal:324, p:13, c:41, f:12, fibre:7, sugar:7, sodium:912, tone:1, desc:"Besan pithla with a millet bhakri and raw onion — village kitchen staple."},

  {id:"pavtaBhaaji", name:"Pavta Bhaji", ml:"पावटा भाजी", cat:"Lunch", serving:"1 bowl · 180 g", grams:180, kcal:225, p:6, c:22, f:13, fibre:7, sugar:4, sodium:630, tone:0, desc:"Tender green peas cooked with goda masala and fresh coconut."},

  {id:"vangiBath", name:"Vangi Bath", ml:"ವಾಂಗಿ ಬಾತ್", cat:"Lunch", serving:"1 plate · 250 g", grams:250, kcal:400, p:10, c:65, f:11, fibre:5, sugar:4, sodium:975, tone:3, desc:"Karnataka-style spiced rice with roasted brinjal and vangi bath masala."},

  {id:"bisiBeleBathBowl", name:"Bisi Bele Bath Bowl", ml:"ಬಿಸಿ ಬೇಳೆ ಬಾತ್", cat:"Lunch", serving:"1 bowl · 260 g", grams:260, kcal:325, p:14, c:49, f:8, fibre:9, sugar:4, sodium:832, tone:2, desc:"Rice, dal and vegetables cooked with fragrant bisi bele bath masala."},

  {id:"chitranna", name:"Chitranna", ml:"ಚಿತ್ರಾನ್ನ", cat:"Lunch", serving:"1 plate · 240 g", grams:240, kcal:360, p:7, c:58, f:12, fibre:4, sugar:4, sodium:864, tone:3, desc:"Turmeric rice with lemon, peanuts and curry leaves — Karnataka's prasadam rice."},

  /* ── Expanded pantry · Snacks ── */
  {id:"maddurVada", name:"Maddur Vada", ml:"ಮದ್ದೂರು ವಡೆ", cat:"Snacks", serving:"2 vadas · 110 g", grams:110, kcal:308, p:7, c:33, f:16, fibre:3, sugar:3, sodium:462, tone:1, desc:"Crisp semolina-rice-onion fritters from the highway town of Maddur."},

  {id:"mysoreBonda", name:"Mysore Bonda", ml:"ಮೈಸೂರು ಬೋಂಡ", cat:"Snacks", serving:"3 bondas · 120 g", grams:120, kcal:336, p:7, c:36, f:18, fibre:3, sugar:3, sodium:504, tone:1, desc:"Fluffy fried urad-and-curd dumplings, best with coconut chutney."},

  {id:"punugulu", name:"Punugulu", ml:"పునుగులు", cat:"Snacks", serving:"8 pieces · 120 g", grams:120, kcal:336, p:7, c:36, f:18, fibre:3, sugar:3, sodium:504, tone:2, desc:"Andhra dosa-batter fritters, crisp outside and pillowy inside."},

  /* ── Expanded pantry · Lunch ── */
  {id:"ragiMudde", name:"Ragi Mudde", ml:"ರಾಗಿ ಮುದ್ದೆ", cat:"Lunch", serving:"2 balls · 220 g", grams:220, kcal:286, p:6, c:62, f:1, fibre:1, sugar:0, sodium:9, tone:3, desc:"Steamed finger-millet balls, swallowed with a hearty saaru."},

  {id:"saagu", name:"Vegetable Saagu", ml:"ಸಾಗು", cat:"Lunch", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:1, desc:"Mild coconut-and-dal vegetable curry, set dosa's traditional partner."},

  /* ── Expanded pantry · Dinner ── */
  {id:"andhraChickenCurry", name:"Andhra Chicken Curry", ml:"ఆంధ్రా చికెన్ కర్రీ", cat:"Dinner", serving:"1 bowl · 230 g", grams:230, kcal:437, p:39, c:18, f:24, fibre:5, sugar:8, sodium:1104, tone:2, desc:"Spicy Rayalaseema chicken curry with poppy seeds, coconut and red chillies."},

  {id:"gonguraMutton", name:"Gongura Mutton", ml:"గోంగూర మటన్", cat:"Dinner", serving:"1 bowl · 240 g", grams:240, kcal:504, p:43, c:14, f:31, fibre:4, sugar:6, sodium:1104, tone:2, desc:"Mutton slow-cooked with tart sorrel leaves and green chillies."},

  /* ── Expanded pantry · Seafood ── */
  {id:"royyalaIguru", name:"Royyala Iguru", ml:"రొయ్యల ఇగురు", cat:"Seafood", serving:"1 bowl · 180 g", grams:180, kcal:270, p:27, c:13, f:13, fibre:3, sugar:5, sodium:864, tone:2, desc:"Andhra-style prawns braised dry with onions, curry leaves and chilli."},

  {id:"chepalaPulusu", name:"Chepala Pulusu", ml:"చేపల పులుసు", cat:"Seafood", serving:"1 bowl · 240 g", grams:240, kcal:288, p:34, c:14, f:12, fibre:4, sugar:6, sodium:1008, tone:4, desc:"Tamarind-heavy Andhra fish curry, tangy and best with hot rice."},

  /* ── Expanded pantry · Lunch ── */
  {id:"pulihora", name:"Pulihora (Tamarind Rice)", ml:"పులిహోర", cat:"Lunch", serving:"1 plate · 230 g", grams:230, kcal:356, p:7, c:57, f:12, fibre:5, sugar:6, sodium:920, tone:1, desc:"Temple-style tamarind rice with peanuts, chana dal and curry leaves."},

  {id:"mamidikayaPulihora", name:"Mango Rice", ml:"మామిడికాయ పులిహోర", cat:"Lunch", serving:"1 plate · 230 g", grams:230, kcal:345, p:7, c:55, f:12, fibre:4, sugar:3, sodium:828, tone:3, desc:"Raw-mango rice, tart and fragrant with mustard and green chilli."},

  {id:"thakkaliSadam", name:"Tomato Rice", ml:"தக்காளி சாதம்", cat:"Lunch", serving:"1 plate · 240 g", grams:240, kcal:360, p:7, c:58, f:12, fibre:4, sugar:4, sodium:864, tone:2, desc:"Tangy tomato rice with curry leaves and roasted peanuts."},

  {id:"elluSadam", name:"Sesame Rice", ml:"எள்ளு சதம்", cat:"Lunch", serving:"1 plate · 230 g", grams:230, kcal:379, p:7, c:64, f:12, fibre:2, sugar:1, sodium:552, tone:3, desc:"Rice tossed in freshly ground sesame-coconut masala."},

  {id:"kashmiriPulao", name:"Kashmiri Pulao", ml:"कश्मीरी पुलाव", cat:"Lunch", serving:"1 plate · 280 g", grams:280, kcal:448, p:11, c:73, f:13, fibre:6, sugar:4, sodium:1092, tone:1, desc:"Fragrant rice with saffron, dried fruit, pomegranate and cashews."},

  {id:"matarPulao", name:"Matar Pulao", ml:"मटर पुलाव", cat:"Lunch", serving:"1 plate · 260 g", grams:260, kcal:416, p:10, c:68, f:12, fibre:5, sugar:4, sodium:1014, tone:0, desc:"Basmati rice steamed with sweet green peas and whole spices."},

  {id:"chanaPulao", name:"Chana Pulao", ml:"छना पुलाव", cat:"Lunch", serving:"1 plate · 280 g", grams:280, kcal:448, p:11, c:73, f:13, fibre:6, sugar:4, sodium:1092, tone:3, desc:"Spiced chickpea pilaf with caramelised onions and mint."},

  {id:"vegPulao", name:"Veg Pulao", ml:"वेज पुलाव", cat:"Lunch", serving:"1 plate · 260 g", grams:260, kcal:416, p:10, c:68, f:12, fibre:5, sugar:4, sodium:1014, tone:1, desc:"Mixed vegetable pilaf with cumin, bay leaf and a spoon of ghee."},

  {id:"vegTehri", name:"Veg Tehri", ml:"वेज तहरी", cat:"Lunch", serving:"1 bowl · 280 g", grams:280, kcal:448, p:11, c:73, f:13, fibre:6, sugar:4, sodium:1092, tone:3, desc:"One-pot UP-style rice with seasonal vegetables and turmeric."},

  {id:"soyaPulao", name:"Soya Chunks Pulao", ml:"सोया पुलाव", cat:"Lunch", serving:"1 plate · 280 g", grams:280, kcal:448, p:11, c:73, f:13, fibre:6, sugar:4, sodium:1092, tone:3, desc:"Protein-rich soya chunks cooked into a fragrant rice pilaf."},

  /* ── Expanded pantry · Chinese ── */
  {id:"eggFriedRice", name:"Egg Fried Rice", ml:"अंडा फ्राइड राइस", cat:"Chinese", serving:"1 plate · 280 g", grams:280, kcal:518, p:14, c:76, f:18, fibre:5, sugar:6, sodium:1344, tone:1, desc:"Wok-tossed rice with scrambled egg, spring onion and light soy."},

  {id:"vegFriedRice", name:"Veg Fried Rice", ml:"वेज फ्राइड राइस", cat:"Chinese", serving:"1 plate · 280 g", grams:280, kcal:518, p:14, c:76, f:18, fibre:5, sugar:6, sodium:1344, tone:0, desc:"Classic Indo-Chinese vegetable fried rice with crisp carrot and beans."},

  {id:"schezwanRice", name:"Schezwan Fried Rice", ml:"शेज़वान राइस", cat:"Chinese", serving:"1 plate · 280 g", grams:280, kcal:518, p:14, c:76, f:18, fibre:5, sugar:6, sodium:1344, tone:2, desc:"Fiery schezwan-sauce fried rice with garlic and spring onion."},

  {id:"burntGarlicRice", name:"Burnt Garlic Fried Rice", ml:"बर्न्ट गार्लिक राइस", cat:"Chinese", serving:"1 plate · 270 g", grams:270, kcal:500, p:14, c:73, f:18, fibre:5, sugar:5, sodium:1296, tone:3, desc:"Wok-charred garlic fried rice, smoky and aromatic."},

  /* ── Expanded pantry · Healthy ── */
  {id:"moongDalKhichdi", name:"Moong Dal Khichdi", ml:"मूंग दाल खिचड़ी", cat:"Healthy", serving:"1 bowl · 260 g", grams:260, kcal:325, p:14, c:49, f:8, fibre:9, sugar:4, sodium:832, tone:0, desc:"Soft rice and yellow moong dal khichdi with a light ghee tadka."},

  /* ── Expanded pantry · Lunch ── */
  {id:"masalaKhichdi", name:"Masala Khichdi", ml:"मसाला खिचड़ी", cat:"Lunch", serving:"1 bowl · 270 g", grams:270, kcal:338, p:15, c:51, f:8, fibre:9, sugar:4, sodium:864, tone:1, desc:"Vegetable-loaded khichdi with tomato, peas and pav bhaji masala."},

  /* ── Expanded pantry · Healthy ── */
  {id:"bajraKhichdi", name:"Bajra Khichdi", ml:"बाजरा खिचड़ी", cat:"Healthy", serving:"1 bowl · 260 g", grams:260, kcal:325, p:14, c:49, f:8, fibre:9, sugar:4, sodium:832, tone:3, desc:"Pearl-millet and moong dal khichdi, warming and fibre-rich."},

  {id:"jowarKhichdi", name:"Jowar Khichdi", ml:"ज्वार खिचड़ी", cat:"Healthy", serving:"1 bowl · 250 g", grams:250, kcal:312, p:14, c:48, f:8, fibre:9, sugar:4, sodium:800, tone:3, desc:"Gluten-free jowar and dal khichdi with cumin and ginger."},

  /* ── Expanded pantry · Lunch ── */
  {id:"tamarindRiceRev", name:"Puliyogare", ml:"ಪುಳಿಯೋಗರೆ", cat:"Lunch", serving:"1 plate · 230 g", grams:230, kcal:356, p:7, c:57, f:12, fibre:5, sugar:6, sodium:920, tone:2, desc:"Karnataka-style tamarind rice with a dark, tangy gojju and peanuts."},

  {id:"coconutRiceRev", name:"Thengai Sadam", ml:"தேங்காய் சாதம்", cat:"Lunch", serving:"1 plate · 230 g", grams:230, kcal:391, p:8, c:57, f:16, fibre:6, sugar:3, sodium:690, tone:3, desc:"South Indian coconut rice with cashews, mustard and curry leaves."},

  {id:"curdRiceRev", name:"Thayir Sadam Bowl", ml:"தயிர் சாதம்", cat:"Lunch", serving:"1 bowl · 240 g", grams:240, kcal:288, p:9, c:48, f:7, fibre:4, sugar:6, sodium:672, tone:4, desc:"Creamy curd rice finished with pomegranate, ginger and a mustard tadka."},

  /* ── Expanded pantry · Seafood ── */
  {id:"shorsheIlish", name:"Shorshe Ilish", ml:"সর্ষে ইলিশ", cat:"Seafood", serving:"1 serving · 200 g", grams:200, kcal:270, p:28, c:14, f:12, fibre:3, sugar:5, sodium:860, tone:4, desc:"Hilsa steamed in a pungent mustard gravy — Bengal's monsoon treasure."},

  /* ── Expanded pantry · Dinner ── */
  {id:"koshaMangsho", name:"Kosha Mangsho", ml:"কষা মাংস", cat:"Dinner", serving:"1 bowl · 220 g", grams:220, kcal:462, p:40, c:13, f:29, fibre:4, sugar:6, sodium:1012, tone:5, desc:"Slow-cooked Bengali mutton curry, dark, spicy and deeply caramelised."},

  /* ── Expanded pantry · Seafood ── */
  {id:"doiMaach", name:"Doi Maach", ml:"দই মাছ", cat:"Seafood", serving:"1 bowl · 220 g", grams:220, kcal:264, p:31, c:13, f:11, fibre:3, sugar:6, sodium:924, tone:1, desc:"Fish gently simmered in a mild yoghurt gravy with garam masala."},

  /* ── Expanded pantry · Lunch ── */
  {id:"cholarDal", name:"Cholar Dal", ml:"ছোলার ডাল", cat:"Lunch", serving:"1 bowl · 200 g", grams:200, kcal:290, p:14, c:38, f:10, fibre:9, sugar:4, sodium:720, tone:1, desc:"Bengali chana dal with coconut bits, raisins and a hint of sugar."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"luchi", name:"Luchi", ml:"লুচি", cat:"Breakfast", serving:"3 luchis · 120 g", grams:120, kcal:396, p:7, c:48, f:19, fibre:3, sugar:1, sodium:420, tone:1, desc:"Feather-light maida puris, a Bengali breakfast and festival staple."},

  {id:"radhaballabhi", name:"Radhaballabhi", ml:"রাধাবল্লভী", cat:"Breakfast", serving:"2 pieces · 150 g", grams:150, kcal:390, p:10, c:54, f:15, fibre:6, sugar:2, sodium:690, tone:1, desc:"Stuffed Bengali puris with spiced urad dal and a hint of asafoetida."},

  /* ── Expanded pantry · Snacks ── */
  {id:"jhalMuri", name:"Jhal Muri", ml:"ঝাল মুড়ি", cat:"Snacks", serving:"1 cup · 80 g", grams:80, kcal:200, p:5, c:24, f:10, fibre:2, sugar:2, sodium:320, tone:1, desc:"Puffed rice tossed with mustard oil, onion, tomato and chanachur."},

  {id:"puchka", name:"Puchka", ml:"পুচকা", cat:"Snacks", serving:"6 pieces · 160 g", grams:160, kcal:280, p:8, c:38, f:10, fibre:6, sugar:6, sodium:688, tone:2, desc:"Crisp semolina shells filled with spiced potato and tangy tamarind water."},

  /* ── Expanded pantry · Lunch ── */
  {id:"mishtiPulao", name:"Mishti Pulao", ml:"মিষ্টি পোলাও", cat:"Lunch", serving:"1 plate · 250 g", grams:250, kcal:400, p:10, c:65, f:11, fibre:5, sugar:4, sodium:975, tone:1, desc:"Bengali sweet pilaf with gobindobhog rice, raisins and cashews."},

  {id:"basantiPulao", name:"Basanti Pulao", ml:"বাসন্তী পোলাও", cat:"Lunch", serving:"1 plate · 260 g", grams:260, kcal:416, p:10, c:68, f:12, fibre:5, sugar:4, sodium:1014, tone:1, desc:"Saffron-yellow sweet pulao with ghee-fried nuts and raisins."},

  {id:"alooPotolPosto", name:"Aloo Potol Posto", ml:"আলু পটল পোস্ত", cat:"Lunch", serving:"1 bowl · 200 g", grams:200, kcal:250, p:7, c:24, f:14, fibre:8, sugar:5, sodium:700, tone:0, desc:"Pointed gourd and potato in a creamy poppy-seed paste."},

  /* ── Expanded pantry · Dinner ── */
  {id:"dhansak", name:"Dhansak", ml:"ધાનસક", cat:"Dinner", serving:"1 bowl · 260 g", grams:260, kcal:546, p:47, c:16, f:34, fibre:5, sugar:6, sodium:1196, tone:5, desc:"Parsi mutton and lentil stew with pumpkin, mint and dhansak masala."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"surtiLocho", name:"Surti Locho", ml:"સુરતી લોચો", cat:"Breakfast", serving:"1 plate · 180 g", grams:180, kcal:396, p:10, c:58, f:14, fibre:4, sugar:5, sodium:648, tone:1, desc:"Steamed besan-and-chana-dal locho with butter, sev and chutney."},

  /* ── Expanded pantry · Lunch ── */
  {id:"sevTameta", name:"Sev Tameta", ml:"સેવ ટમેટા", cat:"Lunch", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:2, desc:"Sweet-tangy Gujarati tomato curry topped generously with sev."},

  /* ── Expanded pantry · Snacks ── */
  {id:"farsiPuri", name:"Farsi Puri", ml:"ફરસી પુરી", cat:"Snacks", serving:"4 puris · 70 g", grams:70, kcal:196, p:4, c:21, f:10, fibre:2, sugar:2, sodium:294, tone:3, desc:"Flaky deep-fried maida crisps with cumin and ajwain."},

  /* ── Expanded pantry · Lunch ── */
  {id:"papadKiSabzi", name:"Papad ki Sabzi", ml:"पापड़ की सब्ज़ी", cat:"Lunch", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:1, desc:"Rajasthani curd curry with crushed papad and gentle spices."},

  /* ── Expanded pantry · Snacks ── */
  {id:"mirchiVada", name:"Mirchi Vada", ml:"मिर्ची वड़ा", cat:"Snacks", serving:"1 vada · 110 g", grams:110, kcal:308, p:7, c:33, f:16, fibre:3, sugar:3, sodium:462, tone:2, desc:"Jodhpur's giant chilli fritter stuffed with spiced potato."},

  {id:"pyazKachori", name:"Pyaz Kachori", ml:"प्याज़ कचौरी", cat:"Snacks", serving:"1 kachori · 100 g", grams:100, kcal:280, p:6, c:30, f:15, fibre:2, sugar:2, sodium:420, tone:1, desc:"Flaky Jodhpuri kachori with a sweet-spicy onion filling."},

  /* ── Expanded pantry · Desserts ── */
  {id:"mawaKachori", name:"Mawa Kachori", ml:"मावा कचौरी", cat:"Desserts", serving:"1 kachori · 110 g", grams:110, kcal:374, p:5, c:51, f:17, fibre:1, sugar:22, sodium:99, tone:1, desc:"Rajasthani fried pastry filled with khoya and nuts, soaked in syrup."},

  {id:"ghevar", name:"Ghevar", ml:"घेवर", cat:"Desserts", serving:"1 piece · 100 g", grams:100, kcal:340, p:4, c:46, f:16, fibre:1, sugar:20, sodium:90, tone:1, desc:"Rajasthani honeycomb-edged disc topped with rabri and pistachios."},

  {id:"churmaLadoo", name:"Churma Ladoo", ml:"चूरमा लड्डू", cat:"Desserts", serving:"2 ladoos · 100 g", grams:100, kcal:300, p:5, c:42, f:12, fibre:2, sugar:28, sodium:120, tone:3, desc:"Crumbly whole-wheat and jaggery ladoos bound with ghee."},

  /* ── Expanded pantry · Lunch ── */
  {id:"chickenPulao", name:"Chicken Pulao", ml:"चिकन पुलाव", cat:"Lunch", serving:"1 plate · 300 g", grams:300, kcal:600, p:30, c:72, f:22, fibre:5, sugar:6, sodium:1440, tone:3, desc:"Home-style chicken pilaf with whole spices and fried onions."},

  {id:"muttonPulao", name:"Mutton Pulao", ml:"मटन पुलाव", cat:"Lunch", serving:"1 plate · 310 g", grams:310, kcal:666, p:33, c:74, f:28, fibre:6, sugar:6, sodium:1550, tone:5, desc:"Fragrant mutton pilaf cooked in a light stock with warm spices."},

  /* ── Expanded pantry · Seafood ── */
  {id:"prawnPulao", name:"Prawn Pulao", ml:"चिंगड़ी पुलाव", cat:"Seafood", serving:"1 plate · 300 g", grams:300, kcal:540, p:33, c:69, f:17, fibre:4, sugar:5, sodium:1500, tone:4, desc:"Coastal prawn pilaf with coconut, curry leaves and green chilli."},

  {id:"fishPulao", name:"Fish Pulao", ml:"मछली पुलाव", cat:"Seafood", serving:"1 plate · 300 g", grams:300, kcal:555, p:33, c:69, f:18, fibre:4, sugar:5, sodium:1440, tone:4, desc:"Flaky fish folded through spiced rice with fresh coriander."},

  /* ── Expanded pantry · Biriyani ── */
  {id:"kacchiChickenBiryani", name:"Kacchi Chicken Biryani", ml:"कच्ची चिकन बिरयानी", cat:"Biriyani", serving:"1 plate · 330 g", grams:330, kcal:660, p:33, c:79, f:25, fibre:6, sugar:7, sodium:1584, tone:2, desc:"Raw marinated chicken layered with rice and slow-cooked on dum."},

  {id:"sindhiBiryani", name:"Sindhi Biryani", ml:"سنڌي برياني", cat:"Biriyani", serving:"1 plate · 340 g", grams:340, kcal:680, p:34, c:82, f:26, fibre:6, sugar:7, sodium:1632, tone:2, desc:"Tangy, spicy Sindhi biryani with potato, yoghurt and dried plums."},

  {id:"bohriBiryani", name:"Bohri Biryani", ml:"بوهري برياني", cat:"Biriyani", serving:"1 plate · 340 g", grams:340, kcal:731, p:36, c:82, f:31, fibre:6, sugar:7, sodium:1700, tone:5, desc:"Bohra-style biryani with tender mutton, fried onions and tangy yogurt."},

  {id:"kalyaniBiryani", name:"Kalyani Biryani", ml:"कल्याणी बिरयानी", cat:"Biriyani", serving:"1 plate · 340 g", grams:340, kcal:731, p:36, c:82, f:31, fibre:6, sugar:7, sodium:1700, tone:5, desc:"Hyderabadi Kalyani biryani — dark, spicy and generous with mutton chunks."},

  {id:"dhakaiBiryani", name:"Dhakai Biryani", ml:"ঢাকাই বিরিয়ানি", cat:"Biriyani", serving:"1 plate · 340 g", grams:340, kcal:731, p:36, c:82, f:31, fibre:6, sugar:7, sodium:1700, tone:1, desc:"Old Dhaka mutton biryani with potato, ghee and aromatic spice water."},

  {id:"awadhiMuttonBiryani", name:"Awadhi Mutton Biryani", ml:"अवधी मटन बिरयानी", cat:"Biriyani", serving:"1 plate · 330 g", grams:330, kcal:710, p:35, c:79, f:30, fibre:6, sugar:7, sodium:1650, tone:3, desc:"Lucknow's gentle dum biryani, perfumed with kewra and rose water."},

  {id:"thalasseryFishBiryani", name:"Thalassery Fish Biriyani", ml:"തലശ്ശേരി മീൻ ബിരിയാണി", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:592, p:35, c:74, f:19, fibre:5, sugar:6, sodium:1536, tone:4, desc:"Seer fish cooked in Malabar masala and layered with kaima rice."},

  {id:"kozhikodeChickenBiryani", name:"Kozhikode Chicken Biriyani", ml:"കോഴിക്കോട് ചിക്കൻ ബിരിയാണി", cat:"Biriyani", serving:"1 plate · 330 g", grams:330, kcal:660, p:33, c:79, f:25, fibre:6, sugar:7, sodium:1584, tone:2, desc:"Kozhikode-style chicken biryani with short-grain rice and fried shallots."},

  {id:"malabarPrawnBiryani", name:"Malabar Prawn Biriyani", ml:"മലബാർ ചെമ്മീൻ ബിരിയാണി", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:576, p:35, c:74, f:19, fibre:5, sugar:6, sodium:1600, tone:4, desc:"Prawns tossed in coconut masala and folded into fragrant kaima rice."},

  {id:"kannurMuttonBiryani", name:"Kannur Mutton Biriyani", ml:"കണ്ണൂർ മട്ടൻ ബിരിയാണി", cat:"Biriyani", serving:"1 plate · 340 g", grams:340, kcal:731, p:36, c:82, f:31, fibre:6, sugar:7, sodium:1700, tone:5, desc:"Kannur-style mutton biryani with dark roasted masala and cashews."},

  {id:"hyderabadiVegDumBiryani", name:"Hyderabadi Veg Dum Biryani", ml:"హైదరాబాదీ వెజ్ బిర్యానీ", cat:"Biriyani", serving:"1 plate · 310 g", grams:310, kcal:512, p:14, c:78, f:17, fibre:8, sugar:6, sodium:1302, tone:0, desc:"Vegetables and mint layered with basmati and cooked on dum."},

  {id:"chickenTikkaBiryani", name:"Chicken Tikka Biryani", ml:"चिकन टिक्का बिरयानी", cat:"Biriyani", serving:"1 plate · 330 g", grams:330, kcal:660, p:33, c:79, f:25, fibre:6, sugar:7, sodium:1584, tone:2, desc:"Smoky tandoori chicken tikka folded into spiced biryani rice."},

  {id:"mushroomBiryaniRev", name:"Mushroom Dum Biryani", ml:"मशरूम बिरयानी", cat:"Biriyani", serving:"1 plate · 310 g", grams:310, kcal:512, p:14, c:78, f:17, fibre:8, sugar:6, sodium:1302, tone:3, desc:"Earthy mushrooms layered with saffron rice and fried onions."},

  {id:"kathalBiryaniRev", name:"Kathal Dum Biryani", ml:"कटहल बिरयानी", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:528, p:14, c:80, f:18, fibre:8, sugar:6, sodium:1344, tone:3, desc:"Raw jackfruit cooked in biryani masala and layered with rice."},

  {id:"paneerBiryani", name:"Paneer Biryani", ml:"पनीर बिरयानी", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:528, p:14, c:80, f:18, fibre:8, sugar:6, sodium:1344, tone:1, desc:"Paneer cubes in a spiced masala layered with fragrant rice."},

  {id:"soyaBiryani", name:"Soya Chunk Biryani", ml:"सोया बिरयानी", cat:"Biriyani", serving:"1 plate · 320 g", grams:320, kcal:528, p:14, c:80, f:18, fibre:8, sugar:6, sodium:1344, tone:3, desc:"Soya chunks marinated in biryani masala and dum-cooked with rice."},

  {id:"lambShankBiryani", name:"Lamb Shank Biryani", ml:"लैम्ब शैंक बिरयानी", cat:"Biriyani", serving:"1 plate · 360 g", grams:360, kcal:774, p:38, c:86, f:32, fibre:6, sugar:7, sodium:1800, tone:5, desc:"Fall-off-the-bone lamb shank served over saffron biryani rice."},

  /* ── Expanded pantry · Seafood ── */
  {id:"prawnKashmiri", name:"Kashmiri Prawn Curry", ml:"کشمیری جھینگا", cat:"Seafood", serving:"1 bowl · 220 g", grams:220, kcal:330, p:33, c:15, f:15, fibre:3, sugar:7, sodium:1056, tone:1, desc:"Prawns in a Kashmiri chilli-and-fennel gravy, vivid red and aromatic."},

  {id:"troutFry", name:"Kashmiri Trout Fry", ml:"ٹراؤٹ فرائی", cat:"Seafood", serving:"1 fish · 180 g", grams:180, kcal:342, p:36, c:9, f:18, fibre:2, sugar:3, sodium:936, tone:4, desc:"Mountain trout rubbed with Kashmiri chilli and shallow-fried."},

  /* ── Expanded pantry · Dinner ── */
  {id:"tabakMaaz", name:"Tabak Maaz", ml:"تبک ماز", cat:"Dinner", serving:"2 pieces · 180 g", grams:180, kcal:504, p:40, c:4, f:36, fibre:1, sugar:1, sodium:756, tone:5, desc:"Kashmiri fried lamb ribs, crisp and rich with ghee."},

  {id:"rista", name:"Rista", ml:"رستہ", cat:"Dinner", serving:"1 bowl · 230 g", grams:230, kcal:483, p:41, c:14, f:30, fibre:4, sugar:6, sodium:1058, tone:2, desc:"Kashmiri mutton meatballs in a delicate red chilli gravy."},

  /* ── Expanded pantry · Lunch ── */
  {id:"haakSaag", name:"Haak Saag", ml:"ہاک ساگ", cat:"Lunch", serving:"1 bowl · 150 g", grams:150, kcal:188, p:5, c:18, f:10, fibre:6, sugar:4, sodium:525, tone:0, desc:"Kashmiri collard greens simply cooked with mustard oil and dried chilli."},

  {id:"nadruYakhni", name:"Nadru Yakhni", ml:"نڈرو یخنی", cat:"Lunch", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:1, desc:"Lotus stem simmered in a fragrant Kashmiri yoghurt gravy."},

  /* ── Expanded pantry · Dinner ── */
  {id:"dumAlooMutton", name:"Mutton Dum Pukht", ml:"مٹن دم پخت", cat:"Dinner", serving:"1 bowl · 240 g", grams:240, kcal:504, p:43, c:14, f:31, fibre:4, sugar:6, sodium:1104, tone:5, desc:"Slow-cooked mutton with browned onions and rich Awadhi spices."},

  /* ── Expanded pantry · Grill ── */
  {id:"galoutiRev", name:"Galouti Kebab Plate", ml:"गलौटी प्लेट", cat:"Grill", serving:"4 kebabs with paratha · 220 g", grams:220, kcal:495, p:44, c:13, f:30, fibre:3, sugar:4, sodium:1144, tone:5, desc:"Silky mutton galouti kebabs served with warm ulte tawe ka paratha."},

  {id:"kakoriKebab", name:"Kakori Kebab", ml:"काकोरी कबाब", cat:"Grill", serving:"4 kebabs · 180 g", grams:180, kcal:405, p:36, c:11, f:24, fibre:2, sugar:3, sodium:936, tone:3, desc:"Melt-in-mouth Awadhi kakori kebabs scented with rose and kewra."},

  /* ── Expanded pantry · Bakery ── */
  {id:"ulTawaParatha", name:"Ulte Tawe ka Paratha", ml:"उल्टे तवे का पराठा", cat:"Bakery", serving:"1 paratha · 100 g", grams:100, kcal:300, p:7, c:42, f:11, fibre:3, sugar:1, sodium:420, tone:1, desc:"Soft, layered Awadhi paratha cooked upside down on an inverted tawa."},

  {id:"warqiParatha", name:"Warqi Paratha", ml:"वर्की पराठा", cat:"Bakery", serving:"1 paratha · 110 g", grams:110, kcal:330, p:8, c:46, f:12, fibre:3, sugar:1, sodium:462, tone:3, desc:"Flaky warqi paratha with dozens of delicate layers."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"mughlaiParatha", name:"Mughlai Paratha", ml:"মোগলাই পরোটা", cat:"Breakfast", serving:"1 paratha · 220 g", grams:220, kcal:572, p:15, c:79, f:22, fibre:9, sugar:3, sodium:1012, tone:1, desc:"Kolkata's egg-and-keema stuffed pan-fried paratha with a crisp crust."},

  /* ── Expanded pantry · Dinner ── */
  {id:"chickenChaap", name:"Chicken Chaap", ml:"चिकन चाप", cat:"Dinner", serving:"1 serving · 240 g", grams:240, kcal:456, p:41, c:19, f:25, fibre:5, sugar:8, sodium:1152, tone:2, desc:"Bengali-style rich chicken chaap in a thick cashew-and-milk gravy."},

  {id:"muttonChaap", name:"Mutton Chaap", ml:"मटन चाप", cat:"Dinner", serving:"1 serving · 250 g", grams:250, kcal:525, p:45, c:15, f:32, fibre:4, sugar:6, sodium:1150, tone:5, desc:"Slow-cooked mutton chaap with a dense, aromatic spice coating."},

  /* ── Expanded pantry · Seafood ── */
  {id:"bhapaIlish", name:"Bhapa Ilish", ml:"ভাপা ইলিশ", cat:"Seafood", serving:"1 serving · 200 g", grams:200, kcal:270, p:28, c:14, f:12, fibre:3, sugar:5, sodium:860, tone:4, desc:"Steamed hilsa in a mustard-and-coconut marinade — delicate and pungent."},

  /* ── Expanded pantry · Dinner ── */
  {id:"koshaChicken", name:"Kosha Chicken", ml:"কষা চিকেন", cat:"Dinner", serving:"1 bowl · 220 g", grams:220, kcal:418, p:37, c:18, f:23, fibre:4, sugar:8, sodium:1056, tone:2, desc:"Bengali slow-roasted chicken with caramelised onions and whole spices."},

  /* ── Expanded pantry · Seafood ── */
  {id:"chingriMalaiRev", name:"Chingri Malaikari", ml:"চিংড়ি মালাইকারী", cat:"Seafood", serving:"1 bowl · 220 g", grams:220, kcal:330, p:33, c:15, f:15, fibre:3, sugar:7, sodium:1056, tone:1, desc:"Prawns in sweet coconut milk gravy with a subtle mustard-oil kick."},

  /* ── Expanded pantry · Snacks ── */
  {id:"kathiRoll", name:"Kathi Roll (Chicken)", ml:"কাঠি রোল", cat:"Snacks", serving:"1 roll · 200 g", grams:200, kcal:410, p:20, c:46, f:16, fibre:6, sugar:5, sodium:920, tone:2, desc:"Kolkata's flaky paratha roll with smoky chicken, onion and green chutney."},

  {id:"eggRollKolkata", name:"Egg Roll", ml:"এগ রোল", cat:"Snacks", serving:"1 roll · 170 g", grams:170, kcal:348, p:17, c:39, f:14, fibre:5, sugar:4, sodium:782, tone:1, desc:"Egg-coated paratha rolled with crunchy onions and tangy sauce."},

  {id:"macherChop", name:"Macher Chop", ml:"মাছের চপ", cat:"Snacks", serving:"2 pieces · 140 g", grams:140, kcal:392, p:8, c:42, f:21, fibre:4, sugar:4, sodium:588, tone:4, desc:"Bengali fish croquettes with a crisp crumb and soft spiced centre."},

  {id:"beguniRev", name:"Beguni Plate", ml:"বেগুনি প্লেট", cat:"Snacks", serving:"4 pieces · 130 g", grams:130, kcal:364, p:8, c:39, f:20, fibre:3, sugar:3, sodium:546, tone:3, desc:"Thin brinjal slices in spiced gram-flour batter, fried till golden."},

  {id:"jhuriBaja", name:"Jhuri Aloo Bhaja", ml:"ঝুরি আলু ভাজা", cat:"Snacks", serving:"1 bowl · 60 g", grams:60, kcal:168, p:4, c:18, f:9, fibre:2, sugar:2, sodium:252, tone:3, desc:"Wispy shoestring potato crisps — crunchy, salty and irresistible."},

  /* ── Expanded pantry · Desserts ── */
  {id:"basantiDei", name:"Basanti Doi", ml:"বাসন্তী দই", cat:"Desserts", serving:"1 bowl · 150 g", grams:150, kcal:270, p:7, c:42, f:9, fibre:2, sugar:30, sodium:135, tone:1, desc:"Saffron-kissed sweet yoghurt with a soft set and floral aroma."},

  {id:"rabdiJalebi", name:"Rabri Jalebi", ml:"रबड़ी जलेबी", cat:"Desserts", serving:"1 plate · 200 g", grams:200, kcal:680, p:9, c:92, f:31, fibre:2, sugar:40, sodium:180, tone:1, desc:"Hot jalebis paired with chilled, cardamom-flecked rabri."},

  {id:"balushahi", name:"Balushahi", ml:"बालूशाही", cat:"Desserts", serving:"2 pieces · 90 g", grams:90, kcal:306, p:4, c:41, f:14, fibre:1, sugar:18, sodium:81, tone:1, desc:"Flaky, glazed sweet rounds with a melt-in-mouth centre."},

  {id:"imartiRev", name:"Jhangiri", ml:"ஜாங்கிரி", cat:"Desserts", serving:"1 piece · 90 g", grams:90, kcal:306, p:4, c:41, f:14, fibre:1, sugar:18, sodium:81, tone:1, desc:"South Indian urad dal jhangiri, glossy with cardamom syrup."},

  {id:"mysorePak", name:"Mysore Pak (Ghee)", ml:"ಮೈಸೂರು ಪಾಕ", cat:"Desserts", serving:"2 pieces · 80 g", grams:80, kcal:240, p:4, c:34, f:10, fibre:1, sugar:22, sodium:96, tone:1, desc:"Mysore Palace's legendary ghee-rich melt-away sweet."},

  {id:"obbattu", name:"Obbattu", ml:"ಒಬ್ಬಟ್ಟು", cat:"Desserts", serving:"1 piece · 120 g", grams:120, kcal:360, p:6, c:50, f:15, fibre:2, sugar:34, sodium:144, tone:3, desc:"Karnataka's soft flatbread stuffed with jaggery, chana dal and cardamom."},

  {id:"holige", name:"Holige", ml:"ಹೋಳಿಗೆ", cat:"Desserts", serving:"1 piece · 110 g", grams:110, kcal:330, p:6, c:46, f:14, fibre:2, sugar:31, sodium:132, tone:1, desc:"Thin Karnataka sweet poli with coconut-jaggery filling."},

  {id:"kadubu", name:"Kadubu", ml:"ಕಡುಬು", cat:"Desserts", serving:"2 pieces · 120 g", grams:120, kcal:324, p:7, c:46, f:13, fibre:2, sugar:22, sodium:180, tone:3, desc:"Steamed rice dumplings with sweet coconut filling — coastal Karnataka favourite."},

  {id:"payasamRev", name:"Semiya Payasam Bowl", ml:"സേമിയ പായസം", cat:"Desserts", serving:"1 bowl · 180 g", grams:180, kcal:324, p:8, c:50, f:11, fibre:2, sugar:36, sodium:162, tone:1, desc:"Cardamom-scented vermicelli payasam with cashews and raisins."},

  /* ── Expanded pantry · Snacks ── */
  {id:"unniappamRev", name:"Unniyappam", ml:"ഉണ്ണിയപ്പം", cat:"Snacks", serving:"3 pieces · 90 g", grams:90, kcal:252, p:5, c:27, f:14, fibre:2, sugar:2, sodium:378, tone:1, desc:"Kerala's soft banana-jaggery appams fried in ghee, a temple favourite."},

  {id:"kuzhalappam", name:"Kuzhalappam", ml:"കുഴലപ്പം", cat:"Snacks", serving:"4 pieces · 60 g", grams:60, kcal:168, p:4, c:18, f:9, fibre:2, sugar:2, sodium:252, tone:3, desc:"Crisp fried rice-flour tubes with coconut and sesame — tea-time crunch."},

  {id:"pazhamPoriRev", name:"Pazham Pori (2 pc)", ml:"പഴം പൊരി", cat:"Snacks", serving:"2 pieces · 160 g", grams:160, kcal:448, p:10, c:48, f:24, fibre:4, sugar:4, sodium:672, tone:1, desc:"Ripe banana fritters with a crisp golden shell, best with evening chai."},

  {id:"sukhiyanRev", name:"Sukhiyan Sweet Balls", ml:"സുഖിയൻ", cat:"Snacks", serving:"2 pieces · 120 g", grams:120, kcal:408, p:5, c:55, f:19, fibre:1, sugar:24, sodium:108, tone:1, desc:"Green-gram and jaggery sweet balls in a light crispy coating."},

  /* ── Expanded pantry · Lunch ── */
  {id:"avialRev", name:"Avial Bowl", ml:"അവിയൽ", cat:"Lunch", serving:"1 bowl · 180 g", grams:180, kcal:189, p:6, c:20, f:10, fibre:5, sugar:6, sodium:684, tone:0, desc:"Mixed vegetables in coconut, curd and cumin — a sadhya essential."},

  {id:"thoranRev", name:"Cabbage Thoran Bowl", ml:"കാബേജ് തോരൻ", cat:"Lunch", serving:"1 bowl · 150 g", grams:150, kcal:188, p:5, c:18, f:10, fibre:6, sugar:4, sodium:525, tone:0, desc:"Cabbage tossed with coconut, mustard, turmeric and curry leaves."},

  {id:"erisseryRev", name:"Pumpkin Erissery", ml:"എരിശ്ശേരി", cat:"Lunch", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:1, desc:"Pumpkin and cowpeas simmered with coconut and finished with fried coconut."},

  {id:"kalanRev", name:"Kalan (Raw Banana)", ml:"കാളൻ", cat:"Lunch", serving:"1 bowl · 180 g", grams:180, kcal:189, p:6, c:20, f:10, fibre:5, sugar:6, sodium:684, tone:1, desc:"Raw banana and yam in a tangy yoghurt-coconut gravy with black pepper."},

  {id:"olanRev", name:"Olan (Ash Gourd)", ml:"ഓലൻ", cat:"Lunch", serving:"1 bowl · 180 g", grams:180, kcal:189, p:6, c:20, f:10, fibre:5, sugar:6, sodium:684, tone:3, desc:"Ash gourd and cowpeas in gentle coconut milk with a drizzle of coconut oil."},

  {id:"kappaRev", name:"Kappa Puzhukku Bowl", ml:"കപ്പ പുഴുക്ക്", cat:"Lunch", serving:"1 bowl · 220 g", grams:220, kcal:231, p:7, c:24, f:12, fibre:7, sugar:8, sodium:836, tone:1, desc:"Mashed tapioca with coconut, shallots and cumin — fish curry's best mate."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"idiyappamRev", name:"Idiyappam (3 pc)", ml:"ഇടിയപ്പം", cat:"Breakfast", serving:"3 pieces · 150 g", grams:150, kcal:172, p:7, c:33, f:2, fibre:3, sugar:1, sodium:480, tone:4, desc:"Soft steamed string hoppers, delicate and ready for stew or egg curry."},

  /* ── Expanded pantry · Dinner ── */
  {id:"pathiriRev", name:"Pathiri (2 pc)", ml:"പത്തിരി", cat:"Dinner", serving:"2 pieces · 120 g", grams:120, kcal:288, p:8, c:53, f:6, fibre:6, sugar:2, sodium:384, tone:0, desc:"Rice-flour pan-cakes, soft and pale, made for curries."},

  {id:"parottaRev", name:"Kerala Parotta (1)", ml:"പരോട്ട", cat:"Dinner", serving:"1 parotta · 100 g", grams:100, kcal:300, p:7, c:42, f:11, fibre:3, sugar:1, sodium:420, tone:1, desc:"Layered maida parotta, flaky outside and chewy inside."},

  {id:"beefFryRev", name:"Beef Ularthiyathu Bowl", ml:"ബീഫ് ഉലർത്തിയത്", cat:"Dinner", serving:"1 bowl · 180 g", grams:180, kcal:351, p:36, c:9, f:20, fibre:3, sugar:4, sodium:792, tone:5, desc:"Dry-roasted beef with coconut slices, black pepper and curry leaves."},

  {id:"fishMappasRev", name:"Fish Mappas Bowl", ml:"മീൻ മാപ്പാസ്", cat:"Dinner", serving:"1 bowl · 230 g", grams:230, kcal:276, p:32, c:14, f:12, fibre:3, sugar:6, sodium:966, tone:1, desc:"Fish in a mild coconut-milk curry with tomato and pearl onions."},

  {id:"chickenMappasRev", name:"Chicken Mappas Bowl", ml:"ചിക്കൻ മാപ്പാസ്", cat:"Dinner", serving:"1 bowl · 230 g", grams:230, kcal:345, p:37, c:14, f:16, fibre:3, sugar:6, sodium:966, tone:1, desc:"Kerala chicken stewed in coconut milk with green chilli and tomato."},

  {id:"prawnMoileeRev", name:"Chemmeen Moilee Bowl", ml:"ചെമ്മീൻ മോളി", cat:"Dinner", serving:"1 bowl · 220 g", grams:220, kcal:330, p:33, c:15, f:15, fibre:3, sugar:7, sodium:1056, tone:1, desc:"Prawns in a pale coconut-milk moilee with ginger and curry leaves."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"kadalaRev", name:"Kadala Curry Bowl", ml:"കടല കറി", cat:"Breakfast", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:2, desc:"Black chickpeas in roasted coconut gravy with a smoky tempering."},

  {id:"puttuRev", name:"Puttu (Rice & Coconut)", ml:"പുട്ട്", cat:"Breakfast", serving:"1 puttu · 120 g", grams:120, kcal:138, p:5, c:26, f:2, fibre:2, sugar:1, sodium:384, tone:1, desc:"Steamed rice flour and coconut cylinder, fluffy and fragrant."},

  /* ── Expanded pantry · Snacks ── */
  {id:"rasavada", name:"Rasa Vada", ml:"ரச வடை", cat:"Snacks", serving:"2 vadas in rasam · 200 g", grams:200, kcal:250, p:7, c:38, f:8, fibre:5, sugar:2, sodium:660, tone:1, desc:"Crisp urad vadas soaked in hot tomato-rasam — a Chettinad tea-time classic."},

  {id:"bondaSoup", name:"Bonda Soup", ml:"ಬೋಂಡಾ ಸೂಪ್", cat:"Snacks", serving:"2 bondas in soup · 220 g", grams:220, kcal:209, p:12, c:29, f:5, fibre:8, sugar:4, sodium:726, tone:1, desc:"Mysore's soft onion bondas served in a peppery dal soup."},

  {id:"churmuri", name:"Churmuri", ml:"ಚುರುಮುರಿ", cat:"Snacks", serving:"1 cup · 90 g", grams:90, kcal:225, p:5, c:27, f:11, fibre:2, sugar:2, sodium:360, tone:1, desc:"Puffed rice with onion, tomato, coriander and spicy masala oil."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"congeeRev", name:"Rice Kanji Bowl", ml:"കഞ്ഞി", cat:"Breakfast", serving:"1 bowl · 250 g", grams:250, kcal:150, p:4, c:30, f:1, fibre:1, sugar:0, sodium:450, tone:3, desc:"Simple rice kanji with green chilli, shallots and coconut chutney."},

  /* ── Expanded pantry · Drinks ── */
  {id:"kattanRev", name:"Kattan Chaya (Large)", ml:"കട്ടൻ ചായ", cat:"Drinks", serving:"1 glass · 250 g", grams:250, kcal:5, p:0, c:1, f:0, fibre:0, sugar:0, sodium:8, tone:4, desc:"Strong black tea with no milk and just a whisper of sugar."},

  {id:"sulaimani", name:"Sulaimani Tea", ml:"സുലൈമാനി ചായ", cat:"Drinks", serving:"1 glass · 220 g", grams:220, kcal:77, p:2, c:13, f:2, fibre:0, sugar:12, sodium:33, tone:4, desc:"Malabar spiced black tea with cardamom, cloves and a squeeze of lemon."},

  {id:"nannariRev", name:"Nannari Sarbath Glass", ml:"നന്നാരി ശർബത്ത്", cat:"Drinks", serving:"1 glass · 250 g", grams:250, kcal:150, p:3, c:30, f:2, fibre:2, sugar:20, sodium:150, tone:4, desc:"Cooling sarsaparilla syrup with lime and basil seeds."},

  {id:"sambaramRev", name:"Sambaram Glass", ml:"സംബാരം", cat:"Drinks", serving:"1 glass · 250 g", grams:250, kcal:88, p:5, c:10, f:3, fibre:0, sugar:7, sodium:600, tone:4, desc:"Spiced buttermilk with ginger, green chilli and curry leaves."},

  {id:"karikku", name:"Karikku (Tender Coconut)", ml:"കരിക്ക്", cat:"Drinks", serving:"1 coconut · 300 g", grams:300, kcal:180, p:4, c:36, f:2, fibre:3, sugar:24, sodium:180, tone:3, desc:"Sweet tender-coconut water and soft malai straight from the shell."},

  /* ── Expanded pantry · Snacks ── */
  {id:"pazhamNirachathu", name:"Pazham Nirachathu Special", ml:"പഴം നിറച്ചത്", cat:"Snacks", serving:"1 piece · 150 g", grams:150, kcal:510, p:7, c:69, f:23, fibre:2, sugar:30, sodium:135, tone:1, desc:"Stuffed ripe banana with coconut-jaggery filling, pan-fried in ghee."},

  {id:"chakkaUpperi", name:"Chakka Upperi", ml:"ചക്ക ഉപ്പേരി", cat:"Snacks", serving:"1 handful · 40 g", grams:40, kcal:112, p:2, c:12, f:6, fibre:1, sugar:1, sodium:168, tone:1, desc:"Crunchy jackfruit chips fried in coconut oil with a pinch of salt."},

  {id:"sharkaraVaratti", name:"Sharkara Varatti", ml:"ശർക്കര വരട്ടി", cat:"Snacks", serving:"3 pieces · 60 g", grams:60, kcal:204, p:3, c:28, f:9, fibre:1, sugar:12, sodium:54, tone:1, desc:"Jaggery-coated fried jackfruit chips — sweet, crisp and very Kerala."},

  {id:"kozhukattaRev", name:"Kozhukatta (Coconut)", ml:"കൊഴുകട്ട", cat:"Snacks", serving:"2 pieces · 120 g", grams:120, kcal:324, p:7, c:46, f:13, fibre:2, sugar:22, sodium:180, tone:1, desc:"Steamed rice balls with sweet coconut and cardamom filling."},

  /* ── Expanded pantry · Desserts ── */
  {id:"adaPradhamanRev", name:"Ada Pradhaman Bowl", ml:"അട പ്രഥമൻ", cat:"Desserts", serving:"1 bowl · 200 g", grams:200, kcal:360, p:9, c:56, f:12, fibre:2, sugar:40, sodium:180, tone:5, desc:"Rice ada slow-cooked in jaggery and coconut milk with ghee-fried nuts."},

  {id:"chakkaPradhamanRev", name:"Chakka Pradhaman Bowl", ml:"ചക്ക പ്രഥമൻ", cat:"Desserts", serving:"1 bowl · 200 g", grams:200, kcal:360, p:9, c:56, f:12, fibre:2, sugar:40, sodium:180, tone:1, desc:"Jackfruit payasam with coconut milk, jaggery and roasted coconut bits."},

  {id:"parippuPradhamanRev", name:"Parippu Pradhaman Bowl", ml:"പരിപ്പ് പ്രഥമൻ", cat:"Desserts", serving:"1 bowl · 200 g", grams:200, kcal:360, p:9, c:56, f:12, fibre:2, sugar:40, sodium:180, tone:5, desc:"Moong dal payasam with jaggery and thick first-press coconut milk."},

  {id:"muttaMala", name:"Egg Malai (Mutta Mala)", ml:"മുട്ട മാല", cat:"Desserts", serving:"2 pieces · 100 g", grams:100, kcal:300, p:5, c:42, f:12, fibre:2, sugar:28, sodium:120, tone:1, desc:"Egg-yolk strands simmered in cardamom syrup — a Malabar wedding sweet."},

  /* ── Expanded pantry · Drinks ── */
  {id:"thariKanji", name:"Thari Kanji", ml:"തരി കഞ്ഞി", cat:"Drinks", serving:"1 glass · 200 g", grams:200, kcal:360, p:9, c:56, f:12, fibre:2, sugar:40, sodium:180, tone:1, desc:"Warm semolina milk drink with cardamom, cashew and raisins."},

  /* ── Expanded pantry · Desserts ── */
  {id:"kozhikodenHalwa", name:"Kozhikode Halwa (Wheat)", ml:"കോഴിക്കോടൻ ഹൽവ", cat:"Desserts", serving:"1 slice · 70 g", grams:70, kcal:210, p:4, c:29, f:9, fibre:1, sugar:20, sodium:84, tone:1, desc:"Chewy, glossy wheat halwa loaded with ghee and cashew."},

  /* ── Expanded pantry · Snacks ── */
  {id:"unnakkayaRev", name:"Unnakkaya (Malabar)", ml:"ഉന്നക്കായ", cat:"Snacks", serving:"1 piece · 110 g", grams:110, kcal:374, p:5, c:51, f:17, fibre:1, sugar:22, sodium:99, tone:1, desc:"Malabar's stuffed banana-and-coconut fried snack with a crisp shell."},

  {id:"kumbilappam", name:"Kumbilappam", ml:"കുമ്പിളപ്പം", cat:"Snacks", serving:"1 piece · 90 g", grams:90, kcal:243, p:5, c:34, f:10, fibre:2, sugar:16, sodium:135, tone:3, desc:"Steamed jackfruit-coconut rice cakes wrapped in bay leaves."},

  {id:"nendranChips", name:"Nendran Banana Chips", ml:"നേന്ദ്രൻ ചിപ്സ്", cat:"Snacks", serving:"1 small pack · 50 g", grams:50, kcal:140, p:3, c:15, f:8, fibre:1, sugar:1, sodium:210, tone:1, desc:"Thin nendran banana chips fried in fresh coconut oil."},

  {id:"kayaVaruthathu", name:"Kaya Varuthathu", ml:"കായ വറുത്തത്", cat:"Snacks", serving:"1 bowl · 80 g", grams:80, kcal:224, p:5, c:24, f:12, fibre:2, sugar:2, sodium:336, tone:3, desc:"Raw banana chips with turmeric and salt — the classic tea-time crunch."},

  {id:"pappadamRev", name:"Uzhunnu Pappadam", ml:"ഉഴുന്ന് പപ്പടം", cat:"Snacks", serving:"2 pieces · 30 g", grams:30, kcal:96, p:5, c:14, f:2, fibre:2, sugar:1, sodium:390, tone:1, desc:"Crisp urad papad, roasted or fried, a must on every sadhya leaf."},

  {id:"upperiRev", name:"Jaggery Banana Chips (Sharkara Upperi)", ml:"ശർക്കര ഉപ്പേരി", cat:"Snacks", serving:"1 handful · 50 g", grams:50, kcal:170, p:2, c:23, f:8, fibre:1, sugar:10, sodium:45, tone:1, desc:"Jaggery-coated banana chips with ginger and cumin — sadhya's sweet crunch."},

  /* ── Expanded pantry · Lunch ── */
  {id:"injiCurryRev", name:"Inji Curry (Puli Inji)", ml:"ഇഞ്ചി കറി", cat:"Lunch", serving:"2 tbsp · 60 g", grams:60, kcal:72, p:1, c:6, f:5, fibre:2, sugar:1, sodium:840, tone:1, desc:"Sweet-tangy-spicy ginger and tamarind relish, the sadhya palate cleanser."},

  {id:"mangaCurryRev", name:"Mango Curry (Kerala)", ml:"മാങ്ങ കറി", cat:"Lunch", serving:"1 bowl · 180 g", grams:180, kcal:189, p:6, c:20, f:10, fibre:5, sugar:6, sodium:684, tone:1, desc:"Raw mango simmered in coconut milk with jaggery and chilli."},

  {id:"kadukuMangaRev", name:"Kaduku Manga", ml:"കടുക് മാങ്ങ", cat:"Lunch", serving:"1 serving · 60 g", grams:60, kcal:72, p:1, c:6, f:5, fibre:2, sugar:1, sodium:840, tone:1, desc:"Raw mango pickled in brine, chilli and crushed mustard."},

  {id:"pachadiRev", name:"Kerala Pineapple Pachadi", ml:"പൈനാപ്പിൾ പച്ചടി", cat:"Lunch", serving:"1 bowl · 150 g", grams:150, kcal:158, p:5, c:16, f:8, fibre:4, sugar:5, sodium:570, tone:1, desc:"Pineapple in a sweet coconut-yoghurt gravy with mustard tempering."},

  {id:"koottuRev", name:"Koottu Curry Bowl", ml:"കൂട്ടുകറി", cat:"Lunch", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:3, desc:"Yam, raw banana and chickpeas in roasted coconut gravy."},

  {id:"olanRev2", name:"Vegetable Olan", ml:"വെജിറ്റബിൾ ഓലൻ", cat:"Lunch", serving:"1 bowl · 180 g", grams:180, kcal:189, p:6, c:20, f:10, fibre:5, sugar:6, sodium:684, tone:3, desc:"Ash gourd, pumpkin and cowpeas in mellow coconut milk."},

  /* ── Expanded pantry · Dinner ── */
  {id:"chemmeenTheeyal", name:"Chemmeen Theeyal", ml:"ചെമ്മീൻ തീയൽ", cat:"Dinner", serving:"1 bowl · 220 g", grams:220, kcal:330, p:33, c:15, f:15, fibre:3, sugar:7, sodium:1056, tone:5, desc:"Prawns in a dark, roasted-coconut tamarind gravy."},

  /* ── Expanded pantry · Lunch ── */
  {id:"muringaTheeyalRev", name:"Drumstick Theeyal", ml:"മുരിങ്ങ തീയൽ", cat:"Lunch", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:5, desc:"Drumstick in a roasted coconut and tamarind gravy, deep and savoury."},

  {id:"koorkaMezhukkupurattiRev", name:"Koorka Pepper Stir-fry", ml:"കൂർക്ക മെഴുക്കുപുരട്ടി", cat:"Lunch", serving:"1 bowl · 160 g", grams:160, kcal:200, p:6, c:19, f:11, fibre:6, sugar:4, sodium:560, tone:5, desc:"Chinese-potato stir-fry with shallots, chilli and curry leaves."},

  {id:"chakkakuruMangaCurryRev", name:"Jackfruit Seed Mango Curry", ml:"ചക്കക്കുരു മാങ്ങ കറി", cat:"Lunch", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:3, desc:"Jackfruit seeds and raw mango in a coconut-chilli gravy."},

  {id:"vazhapindiThoranRev", name:"Vazhapindi Thoran", ml:"വാഴപ്പിണ്ടി തോരൻ", cat:"Lunch", serving:"1 bowl · 160 g", grams:160, kcal:200, p:6, c:19, f:11, fibre:6, sugar:4, sodium:560, tone:0, desc:"Banana-stem thoran with coconut, turmeric and mustard."},

  {id:"chakkakuruMezhukkupurattiRev", name:"Jackfruit Seed Stir-fry", ml:"ചക്കക്കുരു മെഴുക്കുപുരട്ടി", cat:"Lunch", serving:"1 bowl · 160 g", grams:160, kcal:200, p:6, c:19, f:11, fibre:6, sugar:4, sodium:560, tone:3, desc:"Jackfruit seeds pan-roasted with turmeric, chilli and shallots."},

  {id:"ulliTheeyal", name:"Shallot Theeyal", ml:"ഉള്ളി തീയൽ", cat:"Lunch", serving:"1 bowl · 180 g", grams:180, kcal:189, p:6, c:20, f:10, fibre:5, sugar:6, sodium:684, tone:5, desc:"Pearl onions in a roasted-coconut tamarind gravy — tangy and deep."},

  {id:"pavakkaTheeyal", name:"Bitter Gourd Theeyal", ml:"പാവയ്ക്ക തീയൽ", cat:"Lunch", serving:"1 bowl · 180 g", grams:180, kcal:189, p:6, c:20, f:10, fibre:5, sugar:6, sodium:684, tone:5, desc:"Bitter gourd simmered in roasted coconut and tamarind."},

  {id:"narangaCurry", name:"Naranga Curry", ml:"നാരങ്ങ കറി", cat:"Lunch", serving:"1 bowl · 150 g", grams:150, kcal:180, p:3, c:15, f:12, fibre:6, sugar:3, sodium:2100, tone:3, desc:"Citron pickle curry, tart and warming, a sadhya staple."},

  {id:"kumbalangaCurry", name:"Kumbalanga Curry", ml:"കുമ്പളങ്ങ കറി", cat:"Lunch", serving:"1 bowl · 180 g", grams:180, kcal:189, p:6, c:20, f:10, fibre:5, sugar:6, sodium:684, tone:0, desc:"Ash gourd in a mild coconut-chilli curry with a mustard finish."},

  {id:"cheeraCurryRev", name:"Red Spinach Coconut Curry", ml:"ചീര കറി", cat:"Lunch", serving:"1 bowl · 160 g", grams:160, kcal:168, p:5, c:18, f:9, fibre:5, sugar:6, sodium:608, tone:0, desc:"Red spinach cooked with coconut, shallots and a touch of tamarind."},

  /* ── Expanded pantry · Dinner ── */
  {id:"mathiPeera", name:"Mathi Peera", ml:"മത്തി പീര", cat:"Dinner", serving:"1 serving · 150 g", grams:150, kcal:285, p:30, c:8, f:15, fibre:2, sugar:2, sodium:780, tone:4, desc:"Sardines crushed with grated coconut, green chilli and curry leaves."},

  {id:"njanduRoastRev", name:"Njandu Roast Bowl", ml:"ഞണ്ട് റോസ്റ്റ്", cat:"Dinner", serving:"1 bowl · 200 g", grams:200, kcal:270, p:28, c:14, f:12, fibre:3, sugar:5, sodium:860, tone:5, desc:"Crab roasted in a thick onion-pepper masala with coconut oil."},

  {id:"kallummakayaFryRev", name:"Pepper Mussels Fry", ml:"കല്ലുമ്മക്കായ ഫ്രൈ", cat:"Dinner", serving:"1 plate · 160 g", grams:160, kcal:328, p:29, c:16, f:16, fibre:2, sugar:2, sodium:800, tone:4, desc:"Mussels shelled and pan-fried with coconut, chilli and shallots."},

  {id:"koonthalFryRev", name:"Pepper Squid Fry", ml:"കൂന്തൽ ഫ്രൈ", cat:"Dinner", serving:"1 plate · 150 g", grams:150, kcal:308, p:27, c:15, f:15, fibre:2, sugar:2, sodium:750, tone:5, desc:"Squid rings flash-fried with pepper, onion and curry leaves."},

  /* ── Expanded pantry · Seafood ── */
  {id:"meenPeeraRev", name:"Meen Peera", ml:"മീൻ പീര", cat:"Seafood", serving:"1 serving · 150 g", grams:150, kcal:285, p:30, c:8, f:15, fibre:2, sugar:2, sodium:780, tone:4, desc:"Shredded fish with coconut, ginger and green chilli — homely and punchy."},

  {id:"chalaCurryRev", name:"Chala Curry", ml:"ചാള കറി", cat:"Seafood", serving:"1 bowl · 220 g", grams:220, kcal:264, p:31, c:13, f:11, fibre:3, sugar:6, sodium:924, tone:4, desc:"Sardine curry with kudampuli and coconut oil, best the next day."},

  /* ── Expanded pantry · Dinner ── */
  {id:"erachiMulakittathu", name:"Erachi Mulakittathu", ml:"ഇറച്ചി മുളകിട്ടത്", cat:"Dinner", serving:"1 bowl · 220 g", grams:220, kcal:429, p:44, c:11, f:24, fibre:3, sugar:4, sodium:968, tone:5, desc:"Beef simmered with roasted chilli, shallots and coconut-oil tempering."},

  {id:"kadaiChickenRev", name:"Kadai Chicken", ml:"कड़ाही चिकन", cat:"Dinner", serving:"1 bowl · 240 g", grams:240, kcal:456, p:41, c:19, f:25, fibre:5, sugar:8, sodium:1152, tone:2, desc:"Chicken sautéed with bell peppers, onion and coarse kadai masala."},

  {id:"chickenChettinadRev", name:"Chicken Chettinad Bowl", ml:"செட்டிநாடு சிக்கன்", cat:"Dinner", serving:"1 bowl · 240 g", grams:240, kcal:456, p:41, c:19, f:25, fibre:5, sugar:8, sodium:1152, tone:2, desc:"Robust Chettinad chicken curry with roasted coconut, pepper and star anise."},

  {id:"chickenPepperFry", name:"Chicken Pepper Fry", ml:"சிக்கன் மிளகு வறுவல்", cat:"Dinner", serving:"1 bowl · 200 g", grams:200, kcal:300, p:32, c:12, f:14, fibre:3, sugar:5, sodium:840, tone:5, desc:"Dry-roasted chicken with crushed black pepper and curry leaves."},

  {id:"muttonPepperFry", name:"Mutton Pepper Fry", ml:"ஆட்டு மிளகு வறுவல்", cat:"Dinner", serving:"1 bowl · 220 g", grams:220, kcal:462, p:40, c:13, f:29, fibre:4, sugar:6, sodium:1012, tone:5, desc:"Tender mutton tossed with onions, pepper and fennel until glossy."},

  /* ── Expanded pantry · Seafood ── */
  {id:"nethiliFry", name:"Nethili Fish Fry", ml:"நெத்திலி வறுவல்", cat:"Seafood", serving:"1 plate · 140 g", grams:140, kcal:266, p:28, c:7, f:14, fibre:1, sugar:2, sodium:728, tone:4, desc:"Anchovies dusted with chilli and rice flour, fried crisp."},

  {id:"suraPutti", name:"Sura Putti", ml:"சுரா புட்டி", cat:"Seafood", serving:"1 bowl · 200 g", grams:200, kcal:380, p:40, c:10, f:20, fibre:2, sugar:3, sodium:1040, tone:5, desc:"Shark meat shredded and stir-fried with pepper, onion and coconut."},

  /* ── Expanded pantry · Snacks ── */
  {id:"kolaUrundai", name:"Kola Urundai", ml:"கோழி உருண்டை", cat:"Snacks", serving:"4 balls · 140 g", grams:140, kcal:392, p:8, c:42, f:21, fibre:4, sugar:4, sodium:588, tone:2, desc:"Spiced minced-meat balls with roasted gram and fennel — Chettinad special."},

  /* ── Expanded pantry · Lunch ── */
  {id:"paruppuUrundai", name:"Paruppu Urundai", ml:"பருப்பு உருண்டை", cat:"Lunch", serving:"2 balls · 160 g", grams:160, kcal:176, p:10, c:26, f:4, fibre:6, sugar:3, sodium:480, tone:1, desc:"Steamed lentil dumplings in a tangy tamarind curry."},

  {id:"kootu", name:"Vegetable Kootu", ml:"கூட்டு", cat:"Lunch", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:1, desc:"Mixed vegetables and dal in a gentle coconut-pepper kootu."},

  {id:"poriyal", name:"Beans Poriyal", ml:"பீன்ஸ் பொரியல்", cat:"Lunch", serving:"1 bowl · 150 g", grams:150, kcal:188, p:5, c:18, f:10, fibre:6, sugar:4, sodium:525, tone:0, desc:"Beans stir-fried with coconut, cumin and a crackle of mustard."},

  {id:"avialTamil", name:"Tamil Avial", ml:"அவியல்", cat:"Lunch", serving:"1 bowl · 180 g", grams:180, kcal:189, p:6, c:20, f:10, fibre:5, sugar:6, sodium:684, tone:0, desc:"Mixed vegetables in coconut-curd gravy with a raw coconut-oil finish."},

  {id:"vazhakkaiPodimas", name:"Vazhakkai Podimas", ml:"வாழைக்காய் பொடிமாஸ்", cat:"Lunch", serving:"1 bowl · 160 g", grams:160, kcal:200, p:6, c:19, f:11, fibre:6, sugar:4, sodium:560, tone:0, desc:"Raw banana mashed with coconut, ginger and curry leaves."},

  {id:"morkuzhambu", name:"Mor Kuzhambu", ml:"மோர் குழம்பு", cat:"Lunch", serving:"1 bowl · 180 g", grams:180, kcal:189, p:6, c:20, f:10, fibre:5, sugar:6, sodium:684, tone:3, desc:"Buttermilk curry with ash gourd, coconut and a fragrant tempering."},

  {id:"vathalKuzhambu", name:"Vathal Kuzhambu", ml:"வத்தல் குழம்பு", cat:"Lunch", serving:"1 bowl · 160 g", grams:160, kcal:192, p:3, c:16, f:13, fibre:6, sugar:3, sodium:2240, tone:3, desc:"Tangy tamarind curry with sun-dried vegetables and roasted spices."},

  {id:"ennaiKathirikai", name:"Ennai Kathirikai", ml:"எண்ணைக் கத்தரிக்காய்", cat:"Lunch", serving:"1 bowl · 180 g", grams:180, kcal:189, p:6, c:20, f:10, fibre:5, sugar:6, sodium:684, tone:2, desc:"Baby brinjals stuffed with peanut-sesame masala and simmered in oil."},

  /* ── Expanded pantry · Dinner ── */
  {id:"andhraVepudu", name:"Andhra Chicken Vepudu", ml:"ఆంధ్రా చికెన్ వేపుడు", cat:"Dinner", serving:"1 bowl · 200 g", grams:200, kcal:300, p:32, c:12, f:14, fibre:3, sugar:5, sodium:840, tone:2, desc:"Dry chicken fry with onions, curry leaves and Guntur chilli."},

  {id:"royyalaVepudu", name:"Royyala Vepudu", ml:"రొయ్యల వేపుడు", cat:"Dinner", serving:"1 plate · 180 g", grams:180, kcal:270, p:27, c:13, f:13, fibre:3, sugar:5, sodium:864, tone:2, desc:"Andhra prawn fry, crisp with curry leaves and crushed pepper."},

  /* ── Expanded pantry · Lunch ── */
  {id:"menthiKuraPappu", name:"Menthi Kura Pappu", ml:"మెంతికూర పప్పు", cat:"Lunch", serving:"1 bowl · 210 g", grams:210, kcal:231, p:14, c:34, f:5, fibre:8, sugar:4, sodium:630, tone:0, desc:"Toor dal cooked with fenugreek greens and finished with garlic tadka."},

  {id:"palakuraPappu", name:"Palakura Pappu", ml:"పాలకూర పప్పు", cat:"Lunch", serving:"1 bowl · 210 g", grams:210, kcal:231, p:14, c:34, f:5, fibre:8, sugar:4, sodium:630, tone:0, desc:"Spinach dal tempered with garlic and dried red chilli."},

  {id:"dosakayaPappu", name:"Dosakaya Pappu", ml:"దోసకాయ పప్పు", cat:"Lunch", serving:"1 bowl · 200 g", grams:200, kcal:220, p:13, c:32, f:5, fibre:8, sugar:4, sodium:600, tone:1, desc:"Yellow cucumber dal, mild, soupy and comfortingly homely."},

  {id:"gonguraPachadiRev", name:"Gongura Pachadi Bowl", ml:"గోంగూర పచ్చడి", cat:"Lunch", serving:"1 serving · 60 g", grams:60, kcal:72, p:1, c:6, f:5, fibre:2, sugar:1, sodium:840, tone:2, desc:"Sorrel-leaf chutney pounded with green chilli and garlic."},

  {id:"pulichaKeerai", name:"Pulicha Keerai", ml:"புளிச்ச கீரை", cat:"Lunch", serving:"1 bowl · 160 g", grams:160, kcal:168, p:5, c:18, f:9, fibre:5, sugar:6, sodium:608, tone:0, desc:"Tangy spinach cooked with tamarind and shallots."},

  /* ── Expanded pantry · Dinner ── */
  {id:"karuveppilaiChicken", name:"Karuveppilai Chicken", ml:"கறிவேப்பிலை சிக்கன்", cat:"Dinner", serving:"1 bowl · 220 g", grams:220, kcal:418, p:37, c:18, f:23, fibre:4, sugar:8, sodium:1056, tone:0, desc:"Chicken roasted with a fresh curry-leaf masala, aromatic and dark."},

  /* ── Expanded pantry · Lunch ── */
  {id:"kadambaSadam", name:"Kadamba Sadam", ml:"கதம்ப சாதம்", cat:"Lunch", serving:"1 plate · 260 g", grams:260, kcal:325, p:14, c:49, f:8, fibre:9, sugar:4, sodium:832, tone:1, desc:"Temple-style mixed rice with dal, vegetables and peppery spices."},

  {id:"sambarSadam", name:"Sambar Sadam", ml:"சாம்பார் சாதம்", cat:"Lunch", serving:"1 plate · 280 g", grams:280, kcal:350, p:15, c:53, f:8, fibre:10, sugar:4, sodium:896, tone:2, desc:"One-pot rice and dal cooked with sambar spices and vegetables."},

  /* ── Expanded pantry · Dinner ── */
  {id:"ragiKali", name:"Ragi Kali", ml:"ராகி களி", cat:"Dinner", serving:"1 serving · 220 g", grams:220, kcal:286, p:6, c:62, f:1, fibre:1, sugar:0, sodium:9, tone:3, desc:"Finger-millet dough ball served with tangy vegetable curry."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"kambuKoozh", name:"Kambu Koozh", ml:"கம்பு கூழ்", cat:"Breakfast", serving:"1 glass · 250 g", grams:250, kcal:150, p:4, c:30, f:1, fibre:1, sugar:0, sodium:450, tone:3, desc:"Bajra millet porridge with buttermilk and raw onion — summer cooler."},

  /* ── Expanded pantry · Desserts ── */
  {id:"pongalRev", name:"Sweet Pongal Bowl", ml:"சக்கரை பொங்கல்", cat:"Desserts", serving:"1 bowl · 180 g", grams:180, kcal:468, p:11, c:61, f:20, fibre:1, sugar:47, sodium:198, tone:1, desc:"Festival jaggery pongal with cashew, ghee and cardamom."},

  {id:"adirasamRev", name:"Adhirasam (2 pc)", ml:"அதிரசம்", cat:"Desserts", serving:"2 pieces · 90 g", grams:90, kcal:306, p:4, c:41, f:14, fibre:1, sugar:18, sodium:81, tone:1, desc:"Rice-flour and jaggery fritters with sesame and cardamom."},

  /* ── Expanded pantry · Drinks ── */
  {id:"karupattiCoffee", name:"Karupatti Coffee", ml:"கருப்பட்டி காபி", cat:"Drinks", serving:"1 cup · 180 g", grams:180, kcal:99, p:3, c:13, f:4, fibre:0, sugar:11, sodium:63, tone:5, desc:"Filter coffee sweetened with palm jaggery — earthy and comforting."},

  {id:"panakamRev", name:"Panakam Glass", ml:"பானகம்", cat:"Drinks", serving:"1 glass · 250 g", grams:250, kcal:150, p:3, c:30, f:2, fibre:2, sugar:20, sodium:150, tone:1, desc:"Jaggery, cardamom and dry-ginger cooler served at Ram Navami."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"neeragaram", name:"Neeragaram", ml:"நீராகாரம்", cat:"Breakfast", serving:"1 glass · 250 g", grams:250, kcal:150, p:4, c:30, f:1, fibre:1, sugar:0, sodium:450, tone:3, desc:"Fermented rice water with buttermilk, green chilli and shallots."},

  /* ── Expanded pantry · Soups ── */
  {id:"kolluRasam", name:"Kollu Rasam", ml:"கொள்ளு ரசம்", cat:"Soups", serving:"1 bowl · 200 g", grams:200, kcal:90, p:3, c:14, f:2, fibre:2, sugar:3, sodium:760, tone:5, desc:"Horse-gram rasam with pepper, garlic and tamarind — warming and light."},

  {id:"milaguRasam", name:"Milagu Rasam", ml:"மிளகு ரசம்", cat:"Soups", serving:"1 bowl · 200 g", grams:200, kcal:90, p:3, c:14, f:2, fibre:2, sugar:3, sodium:760, tone:1, desc:"Pepper-cumin rasam, thin and soothing for cold evenings."},

  {id:"tomatoRasamRev", name:"Tomato Rasam Bowl", ml:"தக்காளி ரசம்", cat:"Soups", serving:"1 bowl · 200 g", grams:200, kcal:90, p:3, c:14, f:2, fibre:2, sugar:3, sodium:760, tone:2, desc:"Tangy tomato rasam with coriander and a garlic tempering."},

  {id:"paruppuRasam", name:"Paruppu Rasam", ml:"பருப்பு ரசம்", cat:"Soups", serving:"1 bowl · 200 g", grams:200, kcal:90, p:3, c:14, f:2, fibre:2, sugar:3, sodium:760, tone:1, desc:"Toor-dal rasam, soft and garlicky, poured over hot rice."},

  /* ── Expanded pantry · Seafood ── */
  {id:"keralaFishCurryRev", name:"Kerala Fish Curry Bowl", ml:"മീൻ കറി", cat:"Seafood", serving:"1 bowl · 240 g", grams:240, kcal:288, p:34, c:14, f:12, fibre:4, sugar:6, sodium:1008, tone:4, desc:"Coconut-and-kudampuli fish curry with curry leaves and mustard."},

  /* ── Expanded pantry · Dinner ── */
  {id:"keralaChickenStewRev", name:"Chicken Stew Bowl", ml:"ചിക്കൻ സ്റ്റൂ", cat:"Dinner", serving:"1 bowl · 240 g", grams:240, kcal:360, p:38, c:14, f:17, fibre:4, sugar:6, sodium:1008, tone:1, desc:"Gentle coconut-milk chicken stew with potato, carrot and whole spices."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"vegetableStewRev", name:"Vegetable Stew Bowl", ml:"വെജിറ്റബിൾ സ്റ്റൂ", cat:"Breakfast", serving:"1 bowl · 220 g", grams:220, kcal:231, p:7, c:24, f:12, fibre:7, sugar:8, sodium:836, tone:1, desc:"Coconut-milk stew with potato, carrot, beans and cardamom."},

  {id:"kadalaCurryRev", name:"Black Kadala Curry", ml:"കറുപ്പ കടല", cat:"Breakfast", serving:"1 bowl · 200 g", grams:200, kcal:210, p:6, c:22, f:11, fibre:6, sugar:7, sodium:760, tone:2, desc:"Roasted black chickpeas in a dark coconut gravy, puttu's soulmate."},

  {id:"muringaPuttu", name:"Muringa Puttu", ml:"മുരിങ്ങ പുട്ട്", cat:"Breakfast", serving:"1 puttu · 140 g", grams:140, kcal:161, p:6, c:31, f:2, fibre:3, sugar:1, sodium:448, tone:0, desc:"Puttu layered with drumstick leaves and coconut — savoury and iron-rich."},

  {id:"chembaPuttuRev", name:"Chemba Puttu (Red Rice)", ml:"ചെമ്പ പുട്ട്", cat:"Breakfast", serving:"1 puttu · 130 g", grams:130, kcal:150, p:6, c:29, f:2, fibre:3, sugar:1, sodium:416, tone:1, desc:"Red-rice puttu, nutty and fibre-rich, steamed with fresh coconut."},

  {id:"wheatPuttu", name:"Gothambu Puttu", ml:"ഗോതമ്പ് പുട്ട്", cat:"Breakfast", serving:"1 puttu · 130 g", grams:130, kcal:150, p:6, c:29, f:2, fibre:3, sugar:1, sodium:416, tone:3, desc:"Wheat-flour puttu with coconut, a softer variation on the classic."},

  {id:"idiyappamEgg", name:"Egg Curry Idiyappam Bowl", ml:"ഇടിയപ്പം മുട്ടക്കറി", cat:"Breakfast", serving:"1 bowl · 260 g", grams:260, kcal:403, p:26, c:16, f:26, fibre:3, sugar:6, sodium:1040, tone:1, desc:"Soft string hoppers with a rich egg curry — a Sunday-morning ritual."},

  {id:"appamStew", name:"Appam & Stew Bowl", ml:"അപ്പം സ്റ്റൂ", cat:"Breakfast", serving:"2 appams with stew · 300 g", grams:300, kcal:315, p:10, c:33, f:16, fibre:9, sugar:10, sodium:1140, tone:1, desc:"Lacy appams alongside creamy coconut vegetable stew."},

  {id:"keralaBreakfastPlate", name:"Kerala Breakfast Plate", ml:"കേരള പ്രാതൽ", cat:"Breakfast", serving:"1 plate · 320 g", grams:320, kcal:432, p:18, c:54, f:17, fibre:10, sugar:10, sodium:1216, tone:1, desc:"Puttu, kadala curry and banana — a balanced start to a Kerala morning."},

  /* ── Expanded pantry · Lunch ── */
  {id:"sadhyaPlate", name:"Sadhya Leaf Meal", ml:"സദ്യ", cat:"Lunch", serving:"1 leaf meal · 480 g", grams:480, kcal:648, p:26, c:82, f:25, fibre:14, sugar:14, sodium:1824, tone:1, desc:"Rice with sambar, rasam, avial, thoran, pachadi, pickle and payasam."},

  {id:"thaliPlate", name:"North Indian Thali", ml:"उत्तर भारतीय थाली", cat:"Lunch", serving:"1 thali · 480 g", grams:480, kcal:648, p:26, c:82, f:25, fibre:14, sugar:14, sodium:1824, tone:1, desc:"Roti, dal, seasonal sabzi, rice, salad and pickle in one steel thali."},

  {id:"rajasthaniThali", name:"Rajasthani Thali", ml:"राजस्थानी थाली", cat:"Lunch", serving:"1 thali · 520 g", grams:520, kcal:702, p:29, c:88, f:27, fibre:16, sugar:16, sodium:1976, tone:2, desc:"Dal baati, gatte, ker sangri, roti and churma — desert abundance."},

  {id:"gujaratiThali", name:"Gujarati Thali", ml:"ગુજરાતી થાળી", cat:"Lunch", serving:"1 thali · 460 g", grams:460, kcal:621, p:25, c:78, f:24, fibre:14, sugar:14, sodium:1748, tone:1, desc:"Dal, kadhi, shaak, rotli, rice and a sweet — a balanced Gujarati plate."},

  {id:"andhraMeals", name:"Andhra Meals Plate", ml:"ఆంధ్రా మీల్స్", cat:"Lunch", serving:"1 plate · 500 g", grams:500, kcal:675, p:28, c:85, f:26, fibre:15, sugar:15, sodium:1900, tone:2, desc:"Rice with pappu, gongura, vepudu, rasam and curd — bold Andhra flavours."},

  {id:"bengaliThali", name:"Bengali Thali", ml:"বাঙালি থালি", cat:"Lunch", serving:"1 thali · 470 g", grams:470, kcal:634, p:26, c:80, f:24, fibre:14, sugar:14, sodium:1786, tone:1, desc:"Rice, dal, fish curry, aloo bhaja and chutney on a full Bengali plate."},

  {id:"maharashtrianThali", name:"Maharashtrian Thali", ml:"महाराष्ट्रीयन थाळी", cat:"Lunch", serving:"1 thali · 490 g", grams:490, kcal:662, p:27, c:83, f:25, fibre:15, sugar:15, sodium:1862, tone:3, desc:"Bhakri, pithla, rassa, rice and koshimbir — rustic and satisfying."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"belgianWaffle", name:"Belgian Waffle", ml:"Belgian Waffle", cat:"Breakfast", serving:"1 waffle with syrup · 160 g", grams:160, kcal:464, p:13, c:61, f:19, fibre:3, sugar:14, sodium:768, tone:1, desc:"Deep-pocketed Liège-style waffle with a crisp shell and a dusting of icing sugar."},

  {id:"buttermilkPancakes", name:"Buttermilk Pancakes", ml:"Buttermilk Pancakes", cat:"Breakfast", serving:"3 pancakes with syrup · 220 g", grams:220, kcal:506, p:14, c:73, f:18, fibre:3, sugar:20, sodium:836, tone:1, desc:"Fluffy diner stack with maple syrup and a melting pat of butter."},

  {id:"bananaPancakes", name:"Banana Pancakes", ml:"Banana Pancakes", cat:"Breakfast", serving:"3 pancakes · 230 g", grams:230, kcal:529, p:15, c:76, f:18, fibre:3, sugar:21, sodium:874, tone:3, desc:"Mashed banana folded into the batter for natural sweetness and a tender crumb."},

  {id:"blueberryPancakes", name:"Blueberry Pancakes", ml:"Blueberry Pancakes", cat:"Breakfast", serving:"3 pancakes · 220 g", grams:220, kcal:506, p:14, c:73, f:18, fibre:3, sugar:20, sodium:836, tone:5, desc:"Bursting with blueberries, served with a spoon of yoghurt."},

  /* ── Expanded pantry · Healthy ── */
  {id:"proteinPancakes", name:"Protein Pancakes", ml:"Protein Pancakes", cat:"Healthy", serving:"3 small pancakes · 200 g", grams:200, kcal:460, p:13, c:66, f:16, fibre:3, sugar:18, sodium:760, tone:0, desc:"Oats, egg and whey pancakes — a high-protein, low-sugar breakfast stack."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"frenchToastBrioche", name:"Brioche French Toast", ml:"French Toast", cat:"Breakfast", serving:"2 slices · 220 g", grams:220, kcal:550, p:18, c:66, f:22, fibre:3, sugar:24, sodium:792, tone:1, desc:"Buttery brioche soaked in vanilla custard and griddled golden."},

  {id:"frenchToastBanana", name:"Banana Foster French Toast", ml:"French Toast", cat:"Breakfast", serving:"2 slices · 250 g", grams:250, kcal:625, p:20, c:75, f:25, fibre:3, sugar:28, sodium:900, tone:3, desc:"French toast with caramelised bananas, pecans and a brown-sugar drizzle."},

  {id:"eggsBenedict", name:"Eggs Benedict", ml:"Eggs Benedict", cat:"Breakfast", serving:"2 halves · 240 g", grams:240, kcal:588, p:29, c:60, f:26, fibre:5, sugar:8, sodium:1248, tone:1, desc:"Poached eggs and ham on toasted muffins under silky hollandaise."},

  {id:"eggsFlorentine", name:"Eggs Florentine", ml:"Eggs Florentine", cat:"Breakfast", serving:"2 halves · 220 g", grams:220, kcal:539, p:26, c:55, f:24, fibre:5, sugar:8, sodium:1144, tone:0, desc:"Poached eggs on spinach and muffins with lemony hollandaise."},

  {id:"shakshukaBowl", name:"Shakshuka Bowl", ml:"Shakshuka", cat:"Breakfast", serving:"1 pan serving · 300 g", grams:300, kcal:345, p:21, c:18, f:22, fibre:5, sugar:12, sodium:1140, tone:2, desc:"Eggs poached in a smoky tomato-pepper sauce with crumbled feta."},

  {id:"menemen", name:"Menemen", ml:"Menemen", cat:"Breakfast", serving:"1 pan serving · 260 g", grams:260, kcal:416, p:29, c:13, f:27, fibre:3, sugar:5, sodium:1118, tone:2, desc:"Turkish scrambled eggs with tomato, green pepper and olive oil."},

  {id:"turkishBreakfast", name:"Turkish Breakfast Spread", ml:"Kahvaltı", cat:"Breakfast", serving:"1 plate · 420 g", grams:420, kcal:630, p:23, c:59, f:34, fibre:15, sugar:10, sodium:1680, tone:1, desc:"Cheese, olives, tomato, cucumber, jam, honey and bread — a leisurely spread."},

  {id:"fullEnglish", name:"Full English Breakfast", ml:"Full English", cat:"Breakfast", serving:"1 plate · 520 g", grams:520, kcal:702, p:29, c:88, f:27, fibre:16, sugar:16, sodium:1976, tone:2, desc:"Eggs, bacon, sausage, beans, mushrooms, tomato and toast."},

  {id:"fullIrish", name:"Full Irish Breakfast", ml:"Full Irish", cat:"Breakfast", serving:"1 plate · 540 g", grams:540, kcal:729, p:30, c:92, f:28, fibre:16, sugar:16, sodium:2052, tone:2, desc:"The Irish fry-up with pudding, rashers, egg, beans and soda bread."},

  {id:"scottishBreakfast", name:"Scottish Breakfast Plate", ml:"Scottish Breakfast", cat:"Breakfast", serving:"1 plate · 480 g", grams:480, kcal:648, p:26, c:82, f:25, fibre:14, sugar:14, sodium:1824, tone:5, desc:"Eggs, bacon, haggis slice, tattie scone and grilled tomato."},

  {id:"breakfastBurritoBowl", name:"Breakfast Burrito Bowl", ml:"Breakfast Burrito Bowl", cat:"Breakfast", serving:"1 bowl · 360 g", grams:360, kcal:414, p:22, c:54, f:13, fibre:12, sugar:7, sodium:720, tone:1, desc:"Scrambled eggs, black beans, salsa, avocado and rice in a bowl."},

  {id:"breakfastQuesadilla", name:"Breakfast Quesadilla", ml:"Breakfast Quesadilla", cat:"Breakfast", serving:"1 quesadilla · 280 g", grams:280, kcal:728, p:31, c:70, f:36, fibre:6, sugar:7, sodium:1568, tone:1, desc:"Folded tortilla with scrambled eggs, cheese, peppers and salsa."},

  {id:"huevosRancheros", name:"Huevos Rancheros", ml:"Huevos Rancheros", cat:"Breakfast", serving:"2 eggs · 300 g", grams:300, kcal:345, p:21, c:18, f:22, fibre:5, sugar:12, sodium:1140, tone:2, desc:"Fried eggs over corn tortillas with ranchero salsa, beans and cheese."},

  {id:"chilaquiles", name:"Chilaquiles Rojos", ml:"Chilaquiles", cat:"Breakfast", serving:"1 plate · 340 g", grams:340, kcal:918, p:27, c:102, f:46, fibre:10, sugar:7, sodium:1768, tone:2, desc:"Crisp tortilla chips simmered in red salsa with egg, crema and queso fresco."},

  {id:"congeeChicken", name:"Chicken Congee", ml:"ကြက်သားဆန်ပြုတ်", cat:"Breakfast", serving:"1 bowl · 320 g", grams:320, kcal:240, p:13, c:35, f:5, fibre:3, sugar:3, sodium:1024, tone:4, desc:"Silky rice porridge with shredded chicken, ginger and crisp fried shallots."},

  {id:"congeeCenturyEgg", name:"Century Egg Congee", ml:"皮蛋瘦肉粥", cat:"Breakfast", serving:"1 bowl · 320 g", grams:320, kcal:240, p:13, c:35, f:5, fibre:3, sugar:3, sodium:1024, tone:4, desc:"Cantonese comfort porridge with century egg, pork and spring onion."},

  {id:"jok", name:"Thai Rice Porridge", ml:"โจ๊ก", cat:"Breakfast", serving:"1 bowl · 330 g", grams:330, kcal:248, p:13, c:36, f:5, fibre:3, sugar:3, sodium:1056, tone:1, desc:"Thai jok with minced pork, a soft egg, ginger and fried garlic."},

  {id:"misoSoupBreakfast", name:"Miso Breakfast Set", ml:"味噌汁朝食", cat:"Breakfast", serving:"1 set · 340 g", grams:340, kcal:459, p:19, c:58, f:18, fibre:10, sugar:10, sodium:1292, tone:4, desc:"Grilled salmon, rice, miso soup, tamagoyaki and pickles."},

  {id:"nattoRice", name:"Natto Rice Bowl", ml:"納豆ご飯", cat:"Breakfast", serving:"1 bowl · 300 g", grams:300, kcal:450, p:24, c:66, f:11, fibre:4, sugar:10, sodium:1320, tone:4, desc:"Fermented soybeans over hot rice with mustard, nori and a raw egg."},

  {id:"tamagoyaki", name:"Tamagoyaki", ml:"玉子焼き", cat:"Breakfast", serving:"3 pieces · 130 g", grams:130, kcal:221, p:16, c:4, f:16, fibre:1, sugar:2, sodium:546, tone:1, desc:"Sweet-savoury rolled Japanese omelette, layered and glossy."},

  {id:"okonomiyakiBreakfast", name:"Okonomiyaki", ml:"お好み焼き", cat:"Breakfast", serving:"1 pancake · 350 g", grams:350, kcal:770, p:19, c:112, f:28, fibre:9, sugar:10, sodium:1260, tone:2, desc:"Savory cabbage pancake with egg, pork, okonomi sauce and bonito flakes."},

  /* ── Expanded pantry · Snacks ── */
  {id:"shioOnigiri", name:"Grilled Salmon Onigiri", ml:"鮭おにぎり", cat:"Snacks", serving:"2 rice balls · 200 g", grams:200, kcal:360, p:7, c:76, f:3, fibre:3, sugar:4, sodium:560, tone:4, desc:"Salted rice balls wrapped in nori with flaky grilled salmon inside."},

  {id:"tunaOnigiri", name:"Tuna Mayo Onigiri", ml:"ツナマヨおにぎり", cat:"Snacks", serving:"1 rice ball · 150 g", grams:150, kcal:270, p:5, c:57, f:2, fibre:2, sugar:3, sodium:420, tone:4, desc:"Classic konbini rice ball with creamy tuna-mayo filling."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"koreanBreakfast", name:"Korean Breakfast Set", ml:"아침 식사", cat:"Breakfast", serving:"1 set · 360 g", grams:360, kcal:486, p:20, c:61, f:19, fibre:11, sugar:11, sodium:1368, tone:2, desc:"Rice, doenjang soup, egg roll, kimchi and seasoned greens."},

  {id:"kimchiFriedRice", name:"Kimchi Bokkeum Bap", ml:"김치볶음밥", cat:"Breakfast", serving:"1 plate · 330 g", grams:330, kcal:610, p:16, c:89, f:21, fibre:6, sugar:7, sodium:1584, tone:2, desc:"Day-old rice stir-fried with pungent kimchi, spam and a fried egg."},

  /* ── Expanded pantry · Snacks ── */
  {id:"spamMusubi", name:"Spam Musubi", ml:"Spam Musubi", cat:"Snacks", serving:"1 piece · 200 g", grams:200, kcal:360, p:7, c:76, f:3, fibre:3, sugar:4, sodium:560, tone:4, desc:"Grilled Spam and rice pressed with nori — Hawaii's handheld snack."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"locomoco", name:"Loco Moco", ml:"Loco Moco", cat:"Breakfast", serving:"1 bowl · 560 g", grams:560, kcal:840, p:45, c:123, f:21, fibre:7, sugar:20, sodium:2464, tone:2, desc:"Rice topped with a beef patty, gravy and a sunny-side-up egg."},

  {id:"acaiBowl", name:"Açaí Bowl", ml:"Açaí Bowl", cat:"Breakfast", serving:"1 bowl · 280 g", grams:280, kcal:266, p:11, c:45, f:6, fibre:7, sugar:25, sodium:112, tone:6, desc:"Frozen açaí blended with banana, topped with granola, berries and coconut."},

  {id:"pitayaBowl", name:"Dragon Fruit Bowl", ml:"Dragon Fruit Bowl", cat:"Breakfast", serving:"1 bowl · 250 g", grams:250, kcal:238, p:10, c:40, f:6, fibre:6, sugar:22, sodium:100, tone:6, desc:"Vibrant pink pitaya smoothie bowl with kiwi, mango and chia."},

  /* ── Expanded pantry · Healthy ── */
  {id:"overnightOatsBerry", name:"Berry Overnight Oats", ml:"Berry Overnight Oats", cat:"Healthy", serving:"1 jar · 260 g", grams:260, kcal:390, p:16, c:57, f:12, fibre:9, sugar:21, sodium:156, tone:6, desc:"Rolled oats soaked in milk and yoghurt with mixed berries and chia."},

  {id:"overnightOatsPeanut", name:"Peanut Butter Overnight Oats", ml:"Peanut Butter Overnight Oats", cat:"Healthy", serving:"1 jar · 310 g", grams:310, kcal:465, p:19, c:68, f:14, fibre:11, sugar:25, sodium:186, tone:1, desc:"Oats, peanut butter, banana and a splash of almond milk, chilled overnight."},

  {id:"chiaMango", name:"Mango Chia Pudding", ml:"Mango Chia Pudding", cat:"Healthy", serving:"1 jar · 230 g", grams:230, kcal:299, p:10, c:34, f:14, fibre:14, sugar:18, sodium:103, tone:3, desc:"Coconut chia pudding layered with sweet mango purée."},

  {id:"chiaMatcha", name:"Matcha Chia Pudding", ml:"Matcha Chia Pudding", cat:"Healthy", serving:"1 jar · 210 g", grams:210, kcal:273, p:9, c:32, f:13, fibre:13, sugar:17, sodium:94, tone:0, desc:"Earthy matcha chia pudding with oat milk and honey."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"muesliBircher", name:"Bircher Muesli", ml:"Birchermüesli", cat:"Breakfast", serving:"1 bowl · 290 g", grams:290, kcal:1044, p:29, c:174, f:23, fibre:23, sugar:52, sodium:348, tone:3, desc:"Swiss oats soaked with apple juice, grated apple, yoghurt and nuts."},

  {id:"granolaParfait", name:"Greek Yogurt Granola Parfait", ml:"Granola Parfait", cat:"Breakfast", serving:"1 glass · 250 g", grams:250, kcal:375, p:15, c:55, f:11, fibre:9, sugar:20, sodium:150, tone:1, desc:"Layers of thick yoghurt, crunchy granola and fresh strawberries."},

  /* ── Expanded pantry · Drinks ── */
  {id:"smoothieGreen", name:"Green Detox Smoothie", ml:"Green Smoothie", cat:"Drinks", serving:"1 glass · 220 g", grams:220, kcal:154, p:5, c:29, f:3, fibre:3, sugar:22, sodium:55, tone:0, desc:"Spinach, apple, banana, ginger and lime — fresh and lightly sweet."},

  {id:"smoothiePB", name:"Peanut Butter Protein Smoothie", ml:"PB Smoothie", cat:"Drinks", serving:"1 glass · 280 g", grams:280, kcal:196, p:6, c:36, f:3, fibre:3, sugar:28, sodium:70, tone:1, desc:"Banana, peanut butter, whey and oat milk blended thick."},

  {id:"smoothieMangoLassi", name:"Mango Lassi Smoothie", ml:"Mango Lassi", cat:"Drinks", serving:"1 glass · 260 g", grams:260, kcal:229, p:8, c:31, f:7, fibre:1, sugar:26, sodium:130, tone:1, desc:"Alphonso mango, yoghurt and a pinch of cardamom."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"buttermilkPancakeSavory", name:"Masala French Toast", ml:"Masala French Toast", cat:"Breakfast", serving:"2 slices · 230 g", grams:230, kcal:575, p:18, c:69, f:23, fibre:3, sugar:25, sodium:828, tone:2, desc:"Savoury egg-coated toast with onion, green chilli and coriander."},

  {id:"shakshukaFeta", name:"Feta Shakshuka", ml:"Shakshuka", cat:"Breakfast", serving:"1 pan serving · 280 g", grams:280, kcal:322, p:20, c:17, f:21, fibre:5, sugar:11, sodium:1064, tone:2, desc:"Spicy tomato-pepper shakshuka finished with baked feta."},

  /* ── Expanded pantry · Bakery ── */
  {id:"breakfastBagel", name:"Cream Cheese Bagel", ml:"Cream Cheese Bagel", cat:"Bakery", serving:"1 bagel · 115 g", grams:115, kcal:345, p:10, c:41, f:16, fibre:2, sugar:3, sodium:598, tone:3, desc:"Toasted bagel schmeared generously with cream cheese and chives."},

  {id:"bagelLox", name:"Smoked Salmon Bagel", ml:"Lox Bagel", cat:"Bakery", serving:"1 bagel · 140 g", grams:140, kcal:420, p:13, c:50, f:19, fibre:3, sugar:4, sodium:728, tone:4, desc:"Bagel with cream cheese, smoked salmon, capers and red onion."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"avocadoToastEgg", name:"Avocado Toast with Egg", ml:"Avocado Toast", cat:"Breakfast", serving:"1 toast · 320 g", grams:320, kcal:608, p:18, c:64, f:34, fibre:13, sugar:5, sodium:1216, tone:0, desc:"Smashed avocado on sourdough with a poached egg and chilli flakes."},

  {id:"avocadoToastChili", name:"Chilli Avocado Toast", ml:"Avocado Toast", cat:"Breakfast", serving:"1 toast · 260 g", grams:260, kcal:494, p:14, c:52, f:27, fibre:10, sugar:4, sodium:988, tone:0, desc:"Sourdough, smashed avocado, lime, coriander and toasted seeds."},

  {id:"mushroomToast", name:"Garlic Mushroom Toast", ml:"Mushroom Toast", cat:"Breakfast", serving:"1 toast · 240 g", grams:240, kcal:456, p:13, c:48, f:25, fibre:10, sugar:4, sodium:912, tone:3, desc:"Creamy garlic mushrooms piled on toasted country bread."},

  {id:"beansOnToast", name:"Baked Beans on Toast", ml:"Beans on Toast", cat:"Breakfast", serving:"1 toast · 250 g", grams:250, kcal:625, p:25, c:110, f:9, fibre:16, sugar:10, sodium:1050, tone:2, desc:"Wholemeal toast topped with smoky tomato baked beans."},

  {id:"croissantJam", name:"Butter Croissant & Jam", ml:"Croissant", cat:"Breakfast", serving:"1 croissant with jam · 90 g", grams:90, kcal:369, p:7, c:40, f:20, fibre:2, sugar:8, sodium:387, tone:1, desc:"All-butter croissant with strawberry jam and salted butter."},

  /* ── Expanded pantry · Bakery ── */
  {id:"painAuChocolat", name:"Pain au Chocolat", ml:"Pain au Chocolat", cat:"Bakery", serving:"1 pastry · 85 g", grams:85, kcal:348, p:7, c:38, f:19, fibre:2, sugar:8, sodium:366, tone:5, desc:"Flaky laminated pastry with two batons of dark chocolate."},

  {id:"almondCroissant", name:"Almond Croissant", ml:"Almond Croissant", cat:"Bakery", serving:"1 pastry · 95 g", grams:95, kcal:390, p:8, c:43, f:21, fibre:2, sugar:9, sodium:408, tone:1, desc:"Twice-baked croissant filled with almond frangipane and flaked almonds."},

  {id:"cinnamonRollCream", name:"Iced Cinnamon Roll", ml:"Cinnamon Roll", cat:"Bakery", serving:"1 roll · 120 g", grams:120, kcal:432, p:7, c:58, f:19, fibre:2, sugar:29, sodium:300, tone:3, desc:"Soft enriched dough swirled with cinnamon sugar and cream-cheese glaze."},

  {id:"cinnamonRollPecan", name:"Pecan Sticky Bun", ml:"Sticky Bun", cat:"Bakery", serving:"1 bun · 120 g", grams:120, kcal:432, p:7, c:58, f:19, fibre:2, sugar:29, sodium:300, tone:1, desc:"Caramel pecan sticky bun, gooey at the centre."},

  {id:"blueberryMuffin", name:"Blueberry Muffin", ml:"Blueberry Muffin", cat:"Bakery", serving:"1 muffin · 110 g", grams:110, kcal:374, p:7, c:51, f:16, fibre:2, sugar:24, sodium:352, tone:5, desc:"Tall bakery muffin bursting with juicy blueberries."},

  {id:"bananaNutMuffin", name:"Banana Nut Muffin", ml:"Banana Nut Muffin", cat:"Bakery", serving:"1 muffin · 110 g", grams:110, kcal:374, p:7, c:51, f:16, fibre:2, sugar:24, sodium:352, tone:1, desc:"Moist banana muffin with toasted walnuts and a crumble top."},

  {id:"chocolateMuffin", name:"Double Chocolate Muffin", ml:"Chocolate Muffin", cat:"Bakery", serving:"1 muffin · 110 g", grams:110, kcal:374, p:7, c:51, f:16, fibre:2, sugar:24, sodium:352, tone:5, desc:"Deep cocoa muffin studded with dark chocolate chips."},

  {id:"branMuffin", name:"Bran Muffin", ml:"Bran Muffin", cat:"Bakery", serving:"1 muffin · 100 g", grams:100, kcal:340, p:6, c:46, f:14, fibre:2, sugar:22, sodium:320, tone:3, desc:"Wholesome bran muffin with raisins and a hint of molasses."},

  {id:"sconeCream", name:"Scone with Clotted Cream", ml:"Scone", cat:"Bakery", serving:"1 scone with cream & jam · 130 g", grams:130, kcal:468, p:8, c:62, f:21, fibre:2, sugar:31, sodium:325, tone:1, desc:"Warm scone split with clotted cream and raspberry jam."},

  {id:"cheddarBiscuit", name:"Cheddar Biscuit", ml:"Cheddar Biscuit", cat:"Bakery", serving:"2 biscuits · 280 g", grams:280, kcal:840, p:25, c:101, f:38, fibre:6, sugar:8, sodium:1456, tone:1, desc:"Flaky buttermilk biscuit loaded with sharp cheddar and chives."},

  {id:"pretzelButter", name:"Soft Butter Pretzel", ml:"Soft Pretzel", cat:"Bakery", serving:"1 pretzel · 110 g", grams:110, kcal:330, p:10, c:40, f:15, fibre:2, sugar:3, sodium:572, tone:1, desc:"Chewy lye-baked pretzel brushed with melted butter and sea salt."},

  {id:"pretzelCinnamon", name:"Cinnamon Sugar Pretzel", ml:"Cinnamon Pretzel", cat:"Bakery", serving:"1 pretzel · 110 g", grams:110, kcal:396, p:7, c:53, f:18, fibre:2, sugar:26, sodium:275, tone:1, desc:"Warm soft pretzel rolled in cinnamon sugar with vanilla dip."},

  {id:"baguetteButter", name:"Baguette with Butter", ml:"Baguette", cat:"Bakery", serving:"1/3 baguette · 230 g", grams:230, kcal:644, p:21, c:115, f:9, fibre:6, sugar:9, sodium:1104, tone:1, desc:"Crusty French baguette with cold cultured butter."},

  {id:"focacciaRosemary", name:"Rosemary Focaccia", ml:"Focaccia", cat:"Bakery", serving:"1 square · 240 g", grams:240, kcal:672, p:22, c:120, f:10, fibre:6, sugar:10, sodium:1152, tone:3, desc:"Olive-oil-rich focaccia dimpled with rosemary and flaky salt."},

  {id:"ciabattaSandwich", name:"Ciabatta Caprese Sandwich", ml:"Ciabatta", cat:"Bakery", serving:"1 sandwich · 360 g", grams:360, kcal:810, p:32, c:94, f:32, fibre:9, sugar:13, sodium:1728, tone:0, desc:"Ciabatta with mozzarella, tomato, basil and balsamic glaze."},

  {id:"paniniChicken", name:"Chicken Pesto Panini", ml:"Panini", cat:"Bakery", serving:"1 panini · 300 g", grams:300, kcal:675, p:27, c:78, f:27, fibre:8, sugar:10, sodium:1440, tone:1, desc:"Pressed panini with grilled chicken, pesto, mozzarella and tomato."},

  {id:"paniniTuna", name:"Tuna Melt Panini", ml:"Panini", cat:"Bakery", serving:"1 panini · 280 g", grams:280, kcal:630, p:25, c:73, f:25, fibre:7, sugar:10, sodium:1344, tone:1, desc:"Tuna, sweetcorn and cheddar grilled between sourdough slices."},

  {id:"clubSandwich", name:"Club Sandwich", ml:"Club Sandwich", cat:"Bakery", serving:"1 triple sandwich · 340 g", grams:340, kcal:765, p:31, c:88, f:31, fibre:8, sugar:12, sodium:1632, tone:1, desc:"Toasted triple-decker with chicken, bacon, egg, lettuce and tomato."},

  {id:"bltSandwich", name:"BLT Sandwich", ml:"BLT Sandwich", cat:"Bakery", serving:"1 sandwich · 260 g", grams:260, kcal:585, p:23, c:68, f:23, fibre:6, sugar:9, sodium:1248, tone:2, desc:"Crisp bacon, lettuce and tomato with mayo on toasted white bread."},

  {id:"eggMayoSandwich", name:"Egg Mayo Sandwich", ml:"Egg Mayo Sandwich", cat:"Bakery", serving:"1 sandwich · 340 g", grams:340, kcal:765, p:31, c:88, f:31, fibre:8, sugar:12, sodium:1632, tone:1, desc:"Soft-boiled egg and creamy mayo on soft white bread."},

  {id:"reubenSandwich", name:"Reuben Sandwich", ml:"Reuben Sandwich", cat:"Bakery", serving:"1 sandwich · 340 g", grams:340, kcal:765, p:31, c:88, f:31, fibre:8, sugar:12, sodium:1632, tone:2, desc:"Corned beef, Swiss cheese, sauerkraut and Russian dressing on rye."},

  /* ── Expanded pantry · Middle Eastern ── */
  {id:"falafelWrap", name:"Falafel Pita Wrap", ml:"Falafel Wrap", cat:"Middle Eastern", serving:"1 wrap · 290 g", grams:290, kcal:594, p:29, c:67, f:23, fibre:8, sugar:7, sodium:1334, tone:0, desc:"Crispy falafel, hummus, pickles, tomato and tahini in flatbread."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"breakfastSandwichBacon", name:"Bacon & Egg Breakfast Roll", ml:"Breakfast Roll", cat:"Breakfast", serving:"1 roll · 180 g", grams:180, kcal:441, p:22, c:45, f:20, fibre:4, sugar:6, sodium:936, tone:1, desc:"Grilled bacon and fried egg in a soft floured roll with ketchup."},

  /* ── Expanded pantry · Chinese ── */
  {id:"prawnToast", name:"Sesame Prawn Toast", ml:"Sesame Prawn Toast", cat:"Chinese", serving:"4 pieces · 240 g", grams:240, kcal:492, p:43, c:24, f:24, fibre:3, sugar:4, sodium:1200, tone:2, desc:"Crisp toast topped with prawn paste and sesame seeds."},

  /* ── Expanded pantry · Bakery ── */
  {id:"chickenSandwichGrilled", name:"Grilled Chicken Multigrain Sandwich", ml:"Grilled Chicken Sandwich", cat:"Bakery", serving:"1 sandwich · 370 g", grams:370, kcal:870, p:56, c:89, f:33, fibre:7, sugar:15, sodium:1850, tone:0, desc:"Grilled chicken breast, lettuce and tomato on multigrain bread."},

  {id:"paneerSandwich", name:"Paneer Tikka Sandwich", ml:"Paneer Sandwich", cat:"Bakery", serving:"1 sandwich · 380 g", grams:380, kcal:855, p:34, c:99, f:34, fibre:10, sugar:13, sodium:1824, tone:2, desc:"Spiced paneer tikka and mint chutney in toasted bread."},

  /* ── Expanded pantry · Snacks ── */
  {id:"eggCheeseDosaRoll", name:"Egg Cheese Dosa Roll", ml:"Egg Cheese Dosa Roll", cat:"Snacks", serving:"1 roll · 190 g", grams:190, kcal:370, p:13, c:49, f:14, fibre:3, sugar:3, sodium:627, tone:1, desc:"Street-style dosa rolled with egg, cheese and spicy onion masala."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"breadOmeletteRev", name:"Bread Omelette (Street)", ml:"Bread Omelette", cat:"Breakfast", serving:"1 plate · 290 g", grams:290, kcal:493, p:35, c:9, f:35, fibre:1, sugar:3, sodium:1218, tone:1, desc:"Two-egg masala omelette layered over buttered toast, cut into squares."},

  {id:"shakshukaChickpea", name:"Chickpea Shakshuka", ml:"Chickpea Shakshuka", cat:"Breakfast", serving:"1 pan serving · 320 g", grams:320, kcal:368, p:22, c:19, f:24, fibre:6, sugar:13, sodium:1216, tone:2, desc:"Tomato-poached eggs with chickpeas and harissa."},

  /* ── Expanded pantry · Middle Eastern ── */
  {id:"breakfastPita", name:"Hummus & Egg Pita", ml:"Breakfast Pita", cat:"Middle Eastern", serving:"1 pita · 340 g", grams:340, kcal:697, p:34, c:78, f:27, fibre:10, sugar:8, sodium:1564, tone:1, desc:"Warm pita stuffed with hummus, boiled egg and crunchy salad."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"manakishCheese", name:"Cheese Manakish (Breakfast)", ml:"جبنة مناقيش", cat:"Breakfast", serving:"1 flatbread · 360 g", grams:360, kcal:1080, p:32, c:130, f:49, fibre:7, sugar:11, sodium:1872, tone:1, desc:"Baked flatbread with stretchy akkawi cheese and a drizzle of olive oil."},

  /* ── Expanded pantry · Middle Eastern ── */
  {id:"labnehPlate", name:"Labneh Breakfast Plate", ml:"Labneh Plate", cat:"Middle Eastern", serving:"1 plate · 300 g", grams:300, kcal:450, p:16, c:42, f:24, fibre:10, sugar:8, sodium:1200, tone:0, desc:"Strained yoghurt with olive oil, za'atar, olives and warm bread."},

  {id:"sabich", name:"Sabich Pita", ml:"Sabich", cat:"Middle Eastern", serving:"1 pita · 400 g", grams:400, kcal:820, p:40, c:92, f:32, fibre:11, sugar:10, sodium:1840, tone:3, desc:"Fried aubergine, hard-boiled egg, pickles and tahini in pita."},

  {id:"malawach", name:"Malawach", ml:"Malawach", cat:"Middle Eastern", serving:"1 piece · 180 g", grams:180, kcal:540, p:13, c:76, f:20, fibre:5, sugar:2, sodium:756, tone:1, desc:"Yemenite flaky pan-fried flatbread served with tomato and spicy sauce."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"japaneseBreakfast", name:"Japanese Breakfast Set", ml:"和定食", cat:"Breakfast", serving:"1 set · 420 g", grams:420, kcal:567, p:23, c:71, f:22, fibre:13, sugar:13, sodium:1596, tone:4, desc:"Grilled fish, rice, miso soup, pickles and tamagoyaki."},

  {id:"kayaToast", name:"Kaya Toast with Soft Eggs", ml:"Kaya Toast", cat:"Breakfast", serving:"1 set · 320 g", grams:320, kcal:784, p:38, c:80, f:35, fibre:7, sugar:11, sodium:1664, tone:1, desc:"Charcoal toast with coconut kaya, butter and two runny kampung eggs."},

  {id:"rotiJohn", name:"Roti John", ml:"Roti John", cat:"Breakfast", serving:"1 half · 360 g", grams:360, kcal:612, p:43, c:11, f:43, fibre:2, sugar:4, sodium:1512, tone:1, desc:"Singaporean baguette omelette with minced meat, onion and chilli."},

  {id:"nasiGorengBreakfast", name:"Nasi Goreng", ml:"Nasi Goreng", cat:"Breakfast", serving:"1 plate · 480 g", grams:480, kcal:888, p:24, c:130, f:31, fibre:9, sugar:10, sodium:2304, tone:2, desc:"Indonesian fried rice with fried egg, chicken satay and prawn crackers."},

  /* ── Expanded pantry · Italian ── */
  {id:"aghetti", name:"Spaghetti Aglio e Olio", ml:"Aglio e Olio", cat:"Italian", serving:"1 plate · 420 g", grams:420, kcal:567, p:21, c:84, f:17, fibre:8, sugar:17, sodium:1596, tone:3, desc:"Spaghetti tossed with garlic, chilli, parsley and good olive oil."},

  {id:"spaghettiCarbonara", name:"Spaghetti alla Carbonara", ml:"Carbonara", cat:"Italian", serving:"1 plate · 560 g", grams:560, kcal:1008, p:31, c:106, f:53, fibre:8, sugar:14, sodium:2352, tone:1, desc:"Egg-yolk sauce, guanciale, pecorino and black pepper."},

  {id:"penneArrabbiata", name:"Penne all'Arrabbiata", ml:"Arrabbiata", cat:"Italian", serving:"1 plate · 430 g", grams:430, kcal:580, p:22, c:86, f:17, fibre:9, sugar:17, sodium:1634, tone:2, desc:"Penne in a fiery garlic-chilli tomato sauce with parsley."},

  {id:"penneAlfredo", name:"Penne Alfredo", ml:"Alfredo", cat:"Italian", serving:"1 plate · 540 g", grams:540, kcal:972, p:30, c:103, f:51, fibre:8, sugar:14, sodium:2268, tone:1, desc:"Penne in a rich parmesan cream sauce with cracked pepper."},

  {id:"pastaPuttanesca", name:"Spaghetti Puttanesca", ml:"Puttanesca", cat:"Italian", serving:"1 plate · 430 g", grams:430, kcal:580, p:22, c:86, f:17, fibre:9, sugar:17, sodium:1634, tone:2, desc:"Olives, capers, anchovies and tomato in a punchy sauce."},

  {id:"pastaAmatriciana", name:"Bucatini Amatriciana", ml:"Amatriciana", cat:"Italian", serving:"1 plate · 490 g", grams:490, kcal:784, p:39, c:93, f:28, fibre:10, sugar:20, sodium:2107, tone:1, desc:"Bucatini with guanciale, tomato, chilli and pecorino."},

  {id:"pastaPestoGenovese", name:"Trofie al Pesto", ml:"Pesto Genovese", cat:"Italian", serving:"1 plate · 480 g", grams:480, kcal:888, p:29, c:91, f:48, fibre:10, sugar:10, sodium:1920, tone:0, desc:"Hand-torn pasta with basil pesto, green beans and potato."},

  {id:"pastaVongole", name:"Spaghetti alle Vongole", ml:"Vongole", cat:"Italian", serving:"1 plate · 440 g", grams:440, kcal:616, p:35, c:79, f:18, fibre:7, sugar:11, sodium:1848, tone:4, desc:"Clams, white wine, garlic and parsley with spaghetti."},

  /* ── Expanded pantry · Seafood ── */
  {id:"pastaMarinara", name:"Spaghetti Marinara", ml:"Marinara", cat:"Seafood", serving:"1 plate · 450 g", grams:450, kcal:630, p:36, c:81, f:19, fibre:7, sugar:11, sodium:1890, tone:4, desc:"Mixed seafood in a light tomato and garlic sauce."},

  /* ── Expanded pantry · Italian ── */
  {id:"ravioliRicotta", name:"Ricotta Spinach Ravioli", ml:"Ravioli", cat:"Italian", serving:"1 plate · 420 g", grams:420, kcal:756, p:23, c:80, f:40, fibre:6, sugar:10, sodium:1764, tone:0, desc:"Stuffed pasta in a sage-butter sauce with parmesan."},

  {id:"gnocchiPesto", name:"Gnocchi with Pesto", ml:"Gnocchi", cat:"Italian", serving:"1 plate · 470 g", grams:470, kcal:870, p:28, c:89, f:47, fibre:9, sugar:9, sodium:1880, tone:0, desc:"Pillowy potato gnocchi coated in bright basil pesto."},

  {id:"gnocchiSorrentina", name:"Gnocchi alla Sorrentina", ml:"Gnocchi", cat:"Italian", serving:"1 plate · 500 g", grams:500, kcal:875, p:45, c:80, f:42, fibre:9, sugar:20, sodium:1950, tone:2, desc:"Gnocchi baked with tomato, mozzarella and basil."},

  {id:"lasagnaBolognese", name:"Lasagne alla Bolognese", ml:"Lasagne", cat:"Italian", serving:"1 portion · 560 g", grams:560, kcal:980, p:50, c:90, f:48, fibre:10, sugar:22, sodium:2184, tone:1, desc:"Layers of ragù, béchamel, pasta and parmesan baked golden."},

  {id:"lasagnaVegetable", name:"Vegetable Lasagne", ml:"Lasagne", cat:"Italian", serving:"1 portion · 470 g", grams:470, kcal:822, p:42, c:75, f:40, fibre:8, sugar:19, sodium:1833, tone:0, desc:"Roasted vegetables, tomato and ricotta layered with pasta."},

  {id:"risottoMushroom", name:"Porcini Mushroom Risotto", ml:"Risotto ai Funghi", cat:"Italian", serving:"1 plate · 480 g", grams:480, kcal:696, p:22, c:101, f:22, fibre:6, sugar:7, sodium:1824, tone:3, desc:"Creamy carnaroli risotto with porcini and parmesan."},

  {id:"risottoSaffron", name:"Saffron Risotto", ml:"Risotto alla Milanese", cat:"Italian", serving:"1 plate · 470 g", grams:470, kcal:682, p:21, c:99, f:21, fibre:6, sugar:7, sodium:1786, tone:1, desc:"Golden saffron risotto finished with bone-marrow butter and parmesan."},

  {id:"risottoSeafood", name:"Seafood Risotto", ml:"Risotto ai Frutti di Mare", cat:"Italian", serving:"1 plate · 480 g", grams:480, kcal:672, p:38, c:86, f:20, fibre:7, sugar:12, sodium:2016, tone:4, desc:"Arborio rice with prawns, mussels, squid and lemon."},

  {id:"risottoAsparagus", name:"Asparagus Risotto", ml:"Risotto agli Asparagi", cat:"Italian", serving:"1 plate · 430 g", grams:430, kcal:624, p:19, c:90, f:19, fibre:5, sugar:6, sodium:1634, tone:0, desc:"Spring asparagus in a lemony parmesan risotto."},

  {id:"pizzaMargherita", name:"Pizza Margherita Napoletana", ml:"Pizza Margherita", cat:"Italian", serving:"2 slices · 320 g", grams:320, kcal:704, p:27, c:90, f:26, fibre:9, sugar:11, sodium:1600, tone:0, desc:"San Marzano tomato, fior di latte and basil on a blistered crust."},

  {id:"pizzaMarinara", name:"Pizza Marinara", ml:"Pizza Marinara", cat:"Italian", serving:"2 slices · 320 g", grams:320, kcal:704, p:27, c:90, f:26, fibre:9, sugar:11, sodium:1600, tone:0, desc:"Tomato, garlic, oregano and olive oil — the original Naples pizza."},

  {id:"pizzaDiavola", name:"Diavola Pizza", ml:"Pizza Diavola", cat:"Italian", serving:"2 slices · 320 g", grams:320, kcal:816, p:32, c:96, f:34, fibre:7, sugar:11, sodium:1792, tone:2, desc:"Spicy salami, chilli flakes, tomato and mozzarella."},

  {id:"pizzaQuattro", name:"Quattro Formaggi Pizza", ml:"Quattro Formaggi", cat:"Italian", serving:"2 slices · 320 g", grams:320, kcal:816, p:32, c:96, f:34, fibre:7, sugar:11, sodium:1792, tone:1, desc:"Four-cheese pizza with gorgonzola, mozzarella, fontina and parmesan."},

  {id:"pizzaFunghi", name:"Funghi Pizza", ml:"Pizza ai Funghi", cat:"Italian", serving:"2 slices · 320 g", grams:320, kcal:704, p:27, c:90, f:26, fibre:9, sugar:11, sodium:1600, tone:3, desc:"Mushrooms, mozzarella and truffle oil on a crisp base."},

  {id:"pizzaHawaiian", name:"Hawaiian Pizza", ml:"Hawaiian Pizza", cat:"Italian", serving:"2 slices · 320 g", grams:320, kcal:816, p:32, c:96, f:34, fibre:7, sugar:11, sodium:1792, tone:1, desc:"Ham and pineapple on a tomato-mozzarella base."},

  {id:"calzone", name:"Calzone Ripieno", ml:"Calzone", cat:"Italian", serving:"1 calzone · 350 g", grams:350, kcal:892, p:35, c:105, f:37, fibre:8, sugar:12, sodium:1960, tone:1, desc:"Folded pizza pocket filled with ricotta, ham and mozzarella."},

  {id:"focacciaSandwich", name:"Focaccia Caprese", ml:"Focaccia Sandwich", cat:"Italian", serving:"1 sandwich · 290 g", grams:290, kcal:870, p:26, c:104, f:39, fibre:6, sugar:9, sodium:1508, tone:0, desc:"Focaccia stuffed with buffalo mozzarella, tomato and basil."},

  /* ── Expanded pantry · Salads ── */
  {id:"capreseSalad", name:"Caprese di Bufala", ml:"Caprese", cat:"Salads", serving:"1 plate · 280 g", grams:280, kcal:266, p:8, c:17, f:20, fibre:5, sugar:8, sodium:952, tone:0, desc:"Buffalo mozzarella, ripe tomatoes, basil and balsamic."},

  {id:"panzanella", name:"Panzanella", ml:"Panzanella", cat:"Salads", serving:"1 bowl · 300 g", grams:300, kcal:405, p:15, c:54, f:14, fibre:10, sugar:8, sodium:780, tone:3, desc:"Tuscan bread and tomato salad with cucumber, onion and olive oil."},

  /* ── Expanded pantry · Soups ── */
  {id:"ribollita", name:"Ribollita", ml:"Ribollita", cat:"Soups", serving:"1 bowl · 280 g", grams:280, kcal:266, p:15, c:36, f:6, fibre:10, sugar:6, sodium:924, tone:0, desc:"Hearty Tuscan bread, bean and kale soup."},

  {id:"pastaFagioli", name:"Pasta e Fagioli", ml:"Pasta e Fagioli", cat:"Soups", serving:"1 bowl · 280 g", grams:280, kcal:224, p:11, c:28, f:6, fibre:3, sugar:4, sodium:1176, tone:1, desc:"Creamy white-bean and pasta soup with rosemary."},

  /* ── Expanded pantry · Italian ── */
  {id:"polentaRagu", name:"Polenta with Ragù", ml:"Polenta al Ragù", cat:"Italian", serving:"1 plate · 460 g", grams:460, kcal:736, p:37, c:87, f:27, fibre:9, sugar:18, sodium:1978, tone:1, desc:"Soft cornmeal polenta under a slow beef ragù."},

  {id:"chickenParmigiana", name:"Chicken Parmigiana", ml:"Chicken Parmigiana", cat:"Italian", serving:"1 portion · 560 g", grams:560, kcal:1344, p:78, c:101, f:70, fibre:10, sugar:14, sodium:2688, tone:2, desc:"Crumbed chicken topped with tomato and mozzarella, baked bubbling."},

  {id:"eggplantParmigiana", name:"Melanzane alla Parmigiana", ml:"Parmigiana", cat:"Italian", serving:"1 portion · 420 g", grams:420, kcal:735, p:38, c:67, f:36, fibre:8, sugar:17, sodium:1638, tone:2, desc:"Baked aubergine layers with tomato, basil and mozzarella."},

  /* ── Expanded pantry · European ── */
  {id:"saltimbocca", name:"Saltimbocca alla Romana", ml:"Saltimbocca", cat:"European", serving:"1 portion · 420 g", grams:420, kcal:693, p:113, c:4, f:25, fibre:1, sugar:2, sodium:1512, tone:1, desc:"Veal or chicken with prosciutto and sage in a white-wine butter sauce."},

  {id:"ossobucco", name:"Osso Buco alla Milanese", ml:"Osso Buco", cat:"European", serving:"1 shank · 400 g", grams:400, kcal:1120, p:88, c:8, f:80, fibre:2, sugar:3, sodium:1680, tone:1, desc:"Braised veal shank with gremolata and saffron risotto."},

  {id:"paellaValenciana", name:"Paella Valenciana", ml:"Paella Valenciana", cat:"European", serving:"1 plate · 560 g", grams:560, kcal:868, p:50, c:129, f:18, fibre:8, sugar:8, sodium:2352, tone:1, desc:"Saffron rice with chicken, rabbit, beans and socarrat crust."},

  {id:"paellaSeafood", name:"Paella de Marisco", ml:"Paella de Marisco", cat:"European", serving:"1 plate · 540 g", grams:540, kcal:837, p:49, c:124, f:17, fibre:8, sugar:8, sodium:2268, tone:4, desc:"Saffron rice loaded with prawns, mussels and squid."},

  {id:"patatasBravas", name:"Patatas Bravas", ml:"Patatas Bravas", cat:"European", serving:"1 plate · 380 g", grams:380, kcal:456, p:13, c:42, f:27, fibre:13, sugar:15, sodium:1140, tone:2, desc:"Crispy potatoes with smoky spicy bravas sauce and aioli."},

  {id:"gambasAlAjillo", name:"Gambas al Ajillo", ml:"Gambas al Ajillo", cat:"European", serving:"1 serving · 320 g", grams:320, kcal:416, p:77, c:3, f:10, fibre:1, sugar:2, sodium:1344, tone:2, desc:"Garlic-chilli prawns sizzling in olive oil with crusty bread."},

  {id:"tortillaEspanola", name:"Spanish Tortilla", ml:"Tortilla Española", cat:"European", serving:"1 wedge · 330 g", grams:330, kcal:561, p:40, c:10, f:40, fibre:2, sugar:4, sodium:1386, tone:1, desc:"Thick potato and onion omelette cooked in olive oil."},

  {id:"jamonBocadillo", name:"Jamón Bocadillo", ml:"Bocadillo de Jamón", cat:"European", serving:"1 sandwich · 270 g", grams:270, kcal:608, p:24, c:70, f:24, fibre:7, sugar:9, sodium:1296, tone:2, desc:"Crusty baguette with cured ham and rubbed tomato."},

  /* ── Expanded pantry · Soups ── */
  {id:"gazpacho", name:"Gazpacho", ml:"Gazpacho", cat:"Soups", serving:"1 bowl · 150 g", grams:150, kcal:68, p:4, c:8, f:2, fibre:1, sugar:3, sodium:540, tone:0, desc:"Chilled tomato and pepper soup with cucumber and sherry vinegar."},

  {id:"salmorejo", name:"Salmorejo", ml:"Salmorejo", cat:"Soups", serving:"1 bowl · 210 g", grams:210, kcal:178, p:7, c:19, f:8, fibre:3, sugar:6, sodium:798, tone:0, desc:"Creamy chilled tomato soup with bread, olive oil and jamón."},

  /* ── Expanded pantry · Desserts ── */
  {id:"cremaCatalana", name:"Crema Catalana", ml:"Crema Catalana", cat:"Desserts", serving:"1 ramekin · 125 g", grams:125, kcal:225, p:6, c:35, f:8, fibre:1, sugar:25, sodium:112, tone:1, desc:"Catalan custard with a crackling caramelised sugar top."},

  {id:"churrosChocolate", name:"Churros con Chocolate", ml:"Churros", cat:"Desserts", serving:"5 churros with chocolate · 220 g", grams:220, kcal:748, p:10, c:101, f:34, fibre:3, sugar:44, sodium:198, tone:1, desc:"Ridged fried doughnuts dusted with sugar, served with thick hot chocolate."},

  /* ── Expanded pantry · European ── */
  {id:"cassoulet", name:"Cassoulet", ml:"Cassoulet", cat:"European", serving:"1 bowl · 560 g", grams:560, kcal:924, p:67, c:84, f:39, fibre:22, sugar:14, sodium:2408, tone:1, desc:"Slow-cooked white beans with duck confit, sausage and pork."},

  {id:"coqAuVin", name:"Coq au Vin", ml:"Coq au Vin", cat:"European", serving:"1 portion · 480 g", grams:480, kcal:912, p:82, c:38, f:50, fibre:10, sugar:17, sodium:2304, tone:5, desc:"Chicken braised in red wine with mushrooms, lardons and pearl onions."},

  {id:"boeufBourguignon", name:"Boeuf Bourguignon", ml:"Boeuf Bourguignon", cat:"European", serving:"1 bowl · 560 g", grams:560, kcal:1092, p:112, c:28, f:62, fibre:8, sugar:11, sodium:2464, tone:5, desc:"Tender beef in red wine sauce with mushrooms and carrots."},

  /* ── Expanded pantry · Bakery ── */
  {id:"quicheLorraine", name:"Quiche Lorraine Maison", ml:"Quiche Lorraine", cat:"Bakery", serving:"1 slice · 140 g", grams:140, kcal:420, p:13, c:50, f:19, fibre:3, sugar:4, sodium:728, tone:1, desc:"Buttery pastry cases filled with bacon, cream and egg."},

  {id:"croqueMonsieur", name:"Croque Monsieur Parisien", ml:"Croque Monsieur", cat:"Bakery", serving:"1 sandwich · 290 g", grams:290, kcal:652, p:26, c:75, f:26, fibre:7, sugar:10, sodium:1392, tone:1, desc:"Grilled ham and Gruyère sandwich under béchamel."},

  /* ── Expanded pantry · European ── */
  {id:"blanquette", name:"Blanquette de Veau", ml:"Blanquette", cat:"European", serving:"1 bowl · 500 g", grams:500, kcal:950, p:85, c:40, f:52, fibre:10, sugar:18, sodium:2400, tone:3, desc:"French veal stew in a creamy white sauce with root vegetables."},

  /* ── Expanded pantry · Soups ── */
  {id:"soupeOignon", name:"French Onion Soup", ml:"French Onion Soup", cat:"Soups", serving:"1 bowl · 400 g", grams:400, kcal:340, p:14, c:36, f:16, fibre:6, sugar:12, sodium:1520, tone:1, desc:"Caramelised onion broth topped with cheese-crusted baguette."},

  /* ── Expanded pantry · Desserts ── */
  {id:"crepeSuzette", name:"Crêpe Suzette", ml:"Crêpe Suzette", cat:"Desserts", serving:"2 crêpes · 340 g", grams:340, kcal:918, p:20, c:129, f:37, fibre:7, sugar:61, sodium:510, tone:1, desc:"Thin crêpes flambéed with orange and caramel butter."},

  /* ── Expanded pantry · Bakery ── */
  {id:"galetteBretonne", name:"Galette Bretonne", ml:"Galette Bretonne", cat:"Bakery", serving:"1 galette · 240 g", grams:240, kcal:720, p:22, c:86, f:32, fibre:5, sugar:7, sodium:1248, tone:2, desc:"Buckwheat crêpe filled with ham, egg and melted cheese."},

  /* ── Expanded pantry · European ── */
  {id:"moulesFrites", name:"Moules-Frites", ml:"Moules-Frites", cat:"European", serving:"1 bowl with fries · 560 g", grams:560, kcal:756, p:78, c:39, f:32, fibre:8, sugar:14, sodium:2408, tone:4, desc:"Steamed mussels in white wine with garlic and crisp fries."},

  {id:"schnitzelPork", name:"Pork Wiener Schnitzel", ml:"Wiener Schnitzel", cat:"European", serving:"1 cutlet · 280 g", grams:280, kcal:672, p:39, c:50, f:35, fibre:5, sugar:7, sodium:1344, tone:1, desc:"Thin crumbed veal or pork with lemon and potato salad."},

  {id:"currywurst", name:"Currywurst", ml:"Currywurst", cat:"European", serving:"1 serving · 440 g", grams:440, kcal:990, p:106, c:13, f:59, fibre:4, sugar:7, sodium:1936, tone:2, desc:"Sliced grilled sausage with spiced ketchup and curry powder."},

  {id:"sauerbraten", name:"Sauerbraten", ml:"Sauerbraten", cat:"European", serving:"1 portion · 520 g", grams:520, kcal:1014, p:104, c:26, f:57, fibre:8, sugar:10, sodium:2288, tone:5, desc:"German pot roast marinated in vinegar and spices with red cabbage."},

  /* ── Expanded pantry · Salads ── */
  {id:"kartoffelsalat", name:"Kartoffelsalat", ml:"Kartoffelsalat", cat:"Salads", serving:"1 bowl · 300 g", grams:300, kcal:405, p:15, c:54, f:14, fibre:10, sugar:8, sodium:780, tone:1, desc:"Warm German potato salad with bacon, onion and mustard dressing."},

  /* ── Expanded pantry · Bakery ── */
  {id:"brezelSandwich", name:"Brezel Sandwich", ml:"Brezel", cat:"Bakery", serving:"1 sandwich · 270 g", grams:270, kcal:810, p:24, c:97, f:36, fibre:5, sugar:8, sodium:1404, tone:1, desc:"Soft pretzel roll with sliced ham, cheese and mustard butter."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"sauerteigBrot", name:"German Sourdough with Cheese", ml:"Sauerteigbrot", cat:"Breakfast", serving:"1 board · 380 g", grams:380, kcal:1140, p:34, c:137, f:51, fibre:8, sugar:11, sodium:1976, tone:1, desc:"Dense sourdough bread with cold cuts, cheese and pickles."},

  /* ── Expanded pantry · Soups ── */
  {id:"borscht", name:"Borscht", ml:"Борщ", cat:"Soups", serving:"1 bowl · 260 g", grams:260, kcal:221, p:9, c:23, f:10, fibre:4, sugar:8, sodium:988, tone:1, desc:"Ruby beetroot soup with cabbage, carrot and a swirl of sour cream."},

  /* ── Expanded pantry · European ── */
  {id:"pelmeni", name:"Pelmeni", ml:"Пельмени", cat:"European", serving:"1 bowl · 420 g", grams:420, kcal:798, p:34, c:97, f:29, fibre:8, sugar:8, sodium:1848, tone:4, desc:"Russian meat dumplings tossed in butter with dill and sour cream."},

  {id:"pierogiPotato", name:"Pierogi Ruskie", ml:"Pierogi", cat:"European", serving:"6 pieces · 400 g", grams:400, kcal:760, p:32, c:92, f:28, fibre:7, sugar:8, sodium:1760, tone:1, desc:"Potato and cottage-cheese dumplings pan-fried with onion."},

  {id:"bliniSalmon", name:"Blini with Salmon", ml:"Блины", cat:"European", serving:"3 blini · 320 g", grams:320, kcal:736, p:21, c:106, f:26, fibre:5, sugar:29, sodium:1216, tone:4, desc:"Buckwheat blinis topped with smoked salmon and crème fraîche."},

  {id:"beefStroganoff", name:"Beef Stroganoff", ml:"Beef Stroganoff", cat:"European", serving:"1 bowl · 520 g", grams:520, kcal:1014, p:104, c:26, f:57, fibre:8, sugar:10, sodium:2288, tone:3, desc:"Sautéed beef in a mushroom-sour-cream sauce with buttered noodles."},

  {id:"kebabHungarian", name:"Chicken Paprikash", ml:"Paprikash", cat:"European", serving:"1 bowl · 440 g", grams:440, kcal:836, p:75, c:35, f:46, fibre:9, sugar:15, sodium:2112, tone:2, desc:"Chicken stewed in sweet paprika with sour cream."},

  /* ── Expanded pantry · Mediterranean ── */
  {id:"gyrosPlate", name:"Chicken Gyros Plate", ml:"Gyros", cat:"Mediterranean", serving:"1 plate · 560 g", grams:560, kcal:1148, p:56, c:129, f:45, fibre:16, sugar:14, sodium:2576, tone:1, desc:"Pita with garlicky chicken, tzatziki, tomato, onion and fries."},

  {id:"souvlaki", name:"Pork Souvlaki", ml:"Σουβλάκι", cat:"Mediterranean", serving:"1 skewer plate · 420 g", grams:420, kcal:945, p:101, c:13, f:57, fibre:3, sugar:6, sodium:1848, tone:1, desc:"Charcoal-grilled pork skewers with lemon, oregano and pita."},

  {id:"pastitsio", name:"Pastitsio", ml:"Παστίτσιο", cat:"Mediterranean", serving:"1 portion · 540 g", grams:540, kcal:945, p:49, c:86, f:46, fibre:10, sugar:22, sodium:2106, tone:1, desc:"Baked pasta and spiced beef with creamy béchamel."},

  {id:"greekMezze", name:"Greek Mezze Plate", ml:"Mezze", cat:"Mediterranean", serving:"1 plate · 420 g", grams:420, kcal:630, p:23, c:59, f:34, fibre:15, sugar:10, sodium:1680, tone:0, desc:"Hummus, tzatziki, olives, feta, dolmades and warm pita."},

  {id:"halloumiWrap", name:"Halloumi Wrap", ml:"Halloumi Wrap", cat:"Mediterranean", serving:"1 wrap · 450 g", grams:450, kcal:922, p:45, c:104, f:36, fibre:13, sugar:11, sodium:2070, tone:0, desc:"Grilled halloumi, tomato, cucumber and mint sauce in flatbread."},

  /* ── Expanded pantry · Grill ── */
  {id:"chickenShish", name:"Chicken Shish Kebab", ml:"Shish Taouk", cat:"Grill", serving:"1 plate · 440 g", grams:440, kcal:726, p:119, c:4, f:26, fibre:1, sugar:2, sodium:1584, tone:1, desc:"Yoghurt-lemon marinated chicken skewers from the charcoal grill."},

  {id:"lambKofte", name:"Lamb Köfte", ml:"Köfte", cat:"Grill", serving:"1 plate · 480 g", grams:480, kcal:1008, p:86, c:29, f:62, fibre:5, sugar:7, sodium:2496, tone:2, desc:"Chargrilled lamb meatballs with sumac onions and flatbread."},

  /* ── Expanded pantry · Middle Eastern ── */
  {id:"iskender", name:"Iskender Kebab", ml:"İskender", cat:"Middle Eastern", serving:"1 plate · 620 g", grams:620, kcal:1302, p:112, c:37, f:81, fibre:6, sugar:9, sodium:3224, tone:2, desc:"Döner meat over pita with tomato sauce, yoghurt and brown butter."},

  {id:"menemenBreakfast", name:"Türk Kahvaltı Plate", ml:"Kahvaltı", cat:"Middle Eastern", serving:"1 plate · 460 g", grams:460, kcal:690, p:25, c:64, f:37, fibre:16, sugar:12, sodium:1840, tone:1, desc:"White cheese, olives, honey, clotted cream, egg and lots of bread."},

  /* ── Expanded pantry · Grill ── */
  {id:"persianKebab", name:"Joojeh Kebab", ml:"جوجه کباب", cat:"Grill", serving:"1 plate · 460 g", grams:460, kcal:759, p:124, c:5, f:28, fibre:1, sugar:2, sodium:1656, tone:3, desc:"Saffron-yoghurt chicken kebab with charred tomato and rice."},

  /* ── Expanded pantry · Middle Eastern ── */
  {id:"ghormehSabzi", name:"Ghormeh Sabzi", ml:"قورمه سبزی", cat:"Middle Eastern", serving:"1 bowl · 480 g", grams:480, kcal:600, p:38, c:62, f:24, fibre:17, sugar:19, sodium:2016, tone:0, desc:"Persian herb stew with lamb, kidney beans and dried lime."},

  {id:"fesenjan", name:"Fesenjan", ml:"فسنجان", cat:"Middle Eastern", serving:"1 bowl · 540 g", grams:540, kcal:675, p:43, c:70, f:27, fibre:19, sugar:22, sodium:2268, tone:5, desc:"Chicken in a rich pomegranate-walnut sauce."},

  {id:"zereshkPolo", name:"Zereshk Polo", ml:"زرشک پلو", cat:"Middle Eastern", serving:"1 plate · 480 g", grams:480, kcal:768, p:19, c:125, f:22, fibre:10, sugar:7, sodium:1872, tone:5, desc:"Saffron rice with barberries and roast chicken."},

  {id:"tahdig", name:"Tahdig Rice", ml:"تهدیگ", cat:"Middle Eastern", serving:"1 slice · 260 g", grams:260, kcal:429, p:8, c:73, f:13, fibre:3, sugar:1, sodium:624, tone:1, desc:"Crispy Persian fried rice crust with butter."},

  /* ── Expanded pantry · Soups ── */
  {id:"ashReshteh", name:"Ash Reshteh", ml:"آش رشته", cat:"Soups", serving:"1 bowl · 340 g", grams:340, kcal:323, p:19, c:44, f:7, fibre:12, sugar:7, sodium:1122, tone:1, desc:"Persian noodle, herb and bean soup with kashk and fried onions."},

  /* ── Expanded pantry · Middle Eastern ── */
  {id:"mirzaGhasemi", name:"Mirza Ghasemi", ml:"میرزا قاسمی", cat:"Middle Eastern", serving:"1 plate · 280 g", grams:280, kcal:448, p:31, c:14, f:29, fibre:3, sugar:6, sodium:1204, tone:1, desc:"Smoked aubergine and tomato eggs with garlic and olive oil."},

  {id:"falafelPlate", name:"Falafel Plate", ml:"Falafel Plate", cat:"Middle Eastern", serving:"1 plate · 480 g", grams:480, kcal:1200, p:62, c:125, f:58, fibre:24, sugar:10, sodium:2304, tone:0, desc:"Crisp falafel with hummus, salad, pickles and pita."},

  {id:"musakhan", name:"Musakhan", ml:"مسخن", cat:"Middle Eastern", serving:"1 plate · 580 g", grams:580, kcal:1247, p:87, c:104, f:58, fibre:12, sugar:14, sodium:3016, tone:1, desc:"Palestinian sumac chicken on taboon bread with caramelised onions."},

  {id:"mansaf", name:"Mansaf", ml:"منسف", cat:"Middle Eastern", serving:"1 plate · 620 g", grams:620, kcal:775, p:50, c:81, f:31, fibre:22, sugar:25, sodium:2604, tone:3, desc:"Jordanian lamb cooked in fermented yoghurt sauce over rice."},

  {id:"kabsaChicken", name:"Chicken Kabsa (Spiced Rice)", ml:"كبسة دجاج", cat:"Middle Eastern", serving:"1 plate · 580 g", grams:580, kcal:1160, p:58, c:139, f:44, fibre:10, sugar:12, sodium:2784, tone:2, desc:"Saudi spiced rice with chicken, black lime and toasted almonds."},

  {id:"mutabbal", name:"Mutabbal", ml:"متبل", cat:"Middle Eastern", serving:"1 bowl · 220 g", grams:220, kcal:363, p:18, c:31, f:21, fibre:11, sugar:2, sodium:836, tone:3, desc:"Smoky aubergine dip with tahini, garlic and lemon."},

  {id:"muhammaraRev", name:"Roasted Pepper Dip Plate", ml:"Muhammara Plate", cat:"Middle Eastern", serving:"1 serving · 280 g", grams:280, kcal:420, p:15, c:39, f:22, fibre:10, sugar:7, sodium:1120, tone:2, desc:"Walnut and roasted-red-pepper dip with warm flatbread."},

  /* ── Expanded pantry · Breakfast ── */
  {id:"manakishZaatarRev", name:"Za'atar Flatbread with Labneh", ml:"زعتر لبنة", cat:"Breakfast", serving:"1 serving · 360 g", grams:360, kcal:540, p:20, c:50, f:29, fibre:13, sugar:9, sodium:1440, tone:0, desc:"Warm za'atar bread wrapped around cool labneh and cucumber."},

  /* ── Expanded pantry · Desserts ── */
  {id:"luqaimatRev", name:"Luqaimat Bowl", ml:"لقيمات", cat:"Desserts", serving:"8 pieces · 180 g", grams:180, kcal:612, p:8, c:83, f:28, fibre:2, sugar:36, sodium:162, tone:1, desc:"Crisp Emirati dough dumplings drizzled with date syrup and sesame."},

  {id:"ummAliRev", name:"Umm Ali (Large)", ml:"أم علي", cat:"Desserts", serving:"1 bowl · 420 g", grams:420, kcal:756, p:19, c:118, f:25, fibre:4, sugar:84, sodium:378, tone:1, desc:"Bread pudding with milk, cream, nuts and raisins, baked golden."},

  {id:"basbousaPlate", name:"Basbousa Tray", ml:"بسبوسة", cat:"Desserts", serving:"2 pieces · 360 g", grams:360, kcal:972, p:22, c:137, f:40, fibre:7, sugar:65, sodium:540, tone:1, desc:"Semolina cake soaked in syrup and topped with almonds."},

  {id:"halvaTahini", name:"Tahini Halva", ml:"حلاوة طحينية", cat:"Desserts", serving:"1 slice · 60 g", grams:60, kcal:162, p:4, c:23, f:7, fibre:1, sugar:11, sodium:90, tone:3, desc:"Dense sesame halva with pistachios."},

  {id:"baklavaPistachio", name:"Pistachio Baklava Royale", ml:"بقلاوة", cat:"Desserts", serving:"2 pieces · 90 g", grams:90, kcal:387, p:6, c:40, f:22, fibre:2, sugar:22, sodium:144, tone:1, desc:"Layered filo, clarified butter and bright green pistachio."},

  {id:"baklavaChocolate", name:"Chocolate Baklava", ml:"Chocolate Baklava", cat:"Desserts", serving:"2 pieces · 90 g", grams:90, kcal:387, p:6, c:40, f:22, fibre:2, sugar:22, sodium:144, tone:5, desc:"Filo rolls filled with chocolate and hazelnut, dipped in syrup."},

  /* ── Expanded pantry · Drinks ── */
  {id:"middleEasternCoffee", name:"Arabic Coffee & Dates", ml:"قهوة عربية", cat:"Drinks", serving:"1 cup with 2 dates · 110 g", grams:110, kcal:3, p:0, c:0, f:0, fibre:0, sugar:0, sodium:4, tone:1, desc:"Cardamom-scented light coffee served with sweet Medjool dates."},

  {id:"mintLemonade", name:"Mint Lemonade", ml:"ليموناضة", cat:"Drinks", serving:"1 glass · 140 g", grams:140, kcal:70, p:1, c:17, f:0, fibre:1, sugar:14, sodium:11, tone:0, desc:"Frothy blended lemonade with fresh mint and ice."},

  {id:"jallab", name:"Jallab", ml:"جلاب", cat:"Drinks", serving:"1 glass · 160 g", grams:160, kcal:88, p:1, c:21, f:0, fibre:1, sugar:18, sodium:32, tone:5, desc:"Grape-molasses and rose-water drink with pine nuts and raisins."},

  {id:"cocktailJuice", name:"Cocktail Juice", ml:"Cocktail Juice", cat:"Drinks", serving:"1 glass · 180 g", grams:180, kcal:90, p:1, c:22, f:0, fibre:1, sugar:18, sodium:14, tone:2, desc:"Layered street-style juice of mango, pineapple, pomegranate and banana."},

  {id:"mosambiJuice", name:"Mosambi Juice", ml:"Mosambi Juice", cat:"Drinks", serving:"1 glass · 130 g", grams:130, kcal:65, p:1, c:16, f:0, fibre:1, sugar:13, sodium:10, tone:0, desc:"Fresh sweet-lime juice, lightly salted and chilled."},

  {id:"sattuDrink", name:"Sattu Drink", ml:"सत्तू शरबत", cat:"Drinks", serving:"1 glass · 170 g", grams:170, kcal:102, p:2, c:20, f:1, fibre:2, sugar:14, sodium:102, tone:1, desc:"Roasted gram flour whisked with water, lemon, black salt and cumin."},

  {id:"jaljeera", name:"Jaljeera", ml:"जलजीरा", cat:"Drinks", serving:"1 glass · 250 g", grams:250, kcal:150, p:3, c:30, f:2, fibre:2, sugar:20, sodium:150, tone:3, desc:"Spiced cumin-mint cooler with tamarind and black salt."},

  {id:"aamPanna", name:"Aam Panna", ml:"आम पन्ना", cat:"Drinks", serving:"1 glass · 140 g", grams:140, kcal:84, p:2, c:17, f:1, fibre:1, sugar:11, sodium:84, tone:1, desc:"Raw-mango cooler with roasted cumin and mint — summer in a glass."},

  {id:"roseMilk", name:"Rose Milk", ml:"Rose Milk", cat:"Drinks", serving:"1 glass · 190 g", grams:190, kcal:167, p:6, c:23, f:5, fibre:0, sugar:19, sodium:95, tone:5, desc:"Chilled milk with rose syrup and basil seeds."},

  {id:"badamMilk", name:"Badam Milk", ml:"बादाम दूध", cat:"Drinks", serving:"1 glass · 220 g", grams:220, kcal:286, p:8, c:42, f:11, fibre:2, sugar:33, sodium:121, tone:1, desc:"Saffron-almond milk, warm or chilled, with slivered pistachios."},

  {id:"thandai", name:"Thandai", ml:"ठंडाई", cat:"Drinks", serving:"1 glass · 240 g", grams:240, kcal:312, p:8, c:46, f:12, fibre:2, sugar:36, sodium:132, tone:3, desc:"Spiced milk with almonds, fennel, rose and melon seeds — Holi special."},

  {id:"mangoShake", name:"Mango Milkshake", ml:"Mango Milkshake", cat:"Drinks", serving:"1 glass · 260 g", grams:260, kcal:338, p:9, c:49, f:12, fibre:2, sugar:39, sodium:143, tone:1, desc:"Thick mango milkshake with a scoop of vanilla ice cream."},

  {id:"chikooShake", name:"Sapota Milkshake", ml:"Chikoo Shake", cat:"Drinks", serving:"1 glass · 270 g", grams:270, kcal:351, p:9, c:51, f:13, fibre:2, sugar:40, sodium:148, tone:3, desc:"Creamy sapota shake with chilled milk and a hint of nutmeg."},

  {id:"butterscotchShake", name:"Butterscotch Shake", ml:"Butterscotch Shake", cat:"Drinks", serving:"1 glass · 330 g", grams:330, kcal:429, p:12, c:63, f:16, fibre:3, sugar:50, sodium:182, tone:1, desc:"Blended butterscotch ice cream, milk and crunchy praline."},

  {id:"oreoShake", name:"Cookie Shake", ml:"Oreo Shake", cat:"Drinks", serving:"1 glass · 380 g", grams:380, kcal:494, p:13, c:72, f:18, fibre:3, sugar:57, sodium:209, tone:5, desc:"Cookies-and-cream milkshake topped with whipped cream."},

  {id:"strawberryShake", name:"Strawberry Milkshake", ml:"Strawberry Shake", cat:"Drinks", serving:"1 glass · 240 g", grams:240, kcal:312, p:8, c:46, f:12, fibre:2, sugar:36, sodium:132, tone:5, desc:"Fresh strawberry milkshake with vanilla and cold milk."},

  {id:"nutellaShake", name:"Hazelnut Spread Shake", ml:"Nutella Shake", cat:"Drinks", serving:"1 glass · 420 g", grams:420, kcal:546, p:15, c:80, f:20, fibre:3, sugar:63, sodium:231, tone:1, desc:"Chocolate-hazelnut spread blended with milk and ice cream."},

  {id:"coffeeFrappe", name:"Coffee Frappe", ml:"Coffee Frappe", cat:"Drinks", serving:"1 glass · 210 g", grams:210, kcal:116, p:4, c:15, f:4, fibre:0, sugar:13, sodium:74, tone:5, desc:"Ice-blended coffee with milk and a light caramel drizzle."},

  {id:"coldBrew", name:"Cold Brew Coffee", ml:"Cold Brew", cat:"Drinks", serving:"1 glass · 300 g", grams:300, kcal:9, p:1, c:1, f:0, fibre:0, sugar:0, sodium:12, tone:5, desc:"Slow-steeped black coffee over ice — smooth and low-acid."},

  {id:"icedLatte", name:"Iced Latte", ml:"Iced Latte", cat:"Drinks", serving:"1 glass · 120 g", grams:120, kcal:66, p:2, c:8, f:2, fibre:0, sugar:7, sodium:42, tone:1, desc:"Espresso and cold milk over ice with a dusting of cinnamon."},

  {id:"flatWhite", name:"Flat White", ml:"Flat White", cat:"Drinks", serving:"1 cup · 140 g", grams:140, kcal:77, p:3, c:10, f:3, fibre:0, sugar:8, sodium:49, tone:1, desc:"Double ristretto with velvety steamed milk."},

  {id:"cappuccino", name:"Cappuccino", ml:"Cappuccino", cat:"Drinks", serving:"1 cup · 120 g", grams:120, kcal:66, p:2, c:8, f:2, fibre:0, sugar:7, sodium:42, tone:1, desc:"Espresso, steamed milk and a deep cap of foam."},

  {id:"cafeMocha", name:"Café Mocha", ml:"Café Mocha", cat:"Drinks", serving:"1 cup · 210 g", grams:210, kcal:116, p:4, c:15, f:4, fibre:0, sugar:13, sodium:74, tone:5, desc:"Espresso with chocolate, steamed milk and whipped cream."},

  {id:"masalaChai", name:"Kadak Masala Chai", ml:"मसाला चाय", cat:"Drinks", serving:"1 cup · 90 g", grams:90, kcal:32, p:1, c:5, f:1, fibre:0, sugar:5, sodium:14, tone:1, desc:"Strong milk tea boiled with ginger, cardamom and cloves."},

  {id:"kashmiriChai", name:"Kashmiri Pink Chai", ml:"کشمیری چائے", cat:"Drinks", serving:"1 cup · 170 g", grams:170, kcal:60, p:1, c:10, f:2, fibre:0, sugar:9, sodium:26, tone:5, desc:"Pink salted tea with milk, pistachio and almonds."},

  {id:"matchaLatte", name:"Iced Matcha Latte", ml:"抹茶ラテ", cat:"Drinks", serving:"1 glass · 150 g", grams:150, kcal:52, p:1, c:9, f:2, fibre:0, sugar:8, sodium:22, tone:0, desc:"Ceremonial matcha whisked with milk and a touch of honey."},

  {id:"hojichaLatte", name:"Hojicha Latte", ml:"ほうじ茶ラテ", cat:"Drinks", serving:"1 glass · 130 g", grams:130, kcal:46, p:1, c:8, f:1, fibre:0, sugar:7, sodium:20, tone:5, desc:"Roasted green tea with steamed milk — nutty and low in caffeine."},

  {id:"thaiIcedTea", name:"Thai Iced Tea", ml:"ชาเย็น", cat:"Drinks", serving:"1 glass · 180 g", grams:180, kcal:63, p:1, c:11, f:2, fibre:0, sugar:10, sodium:27, tone:1, desc:"Sweet spiced Thai tea with condensed milk and evaporated milk."},

  {id:"vietnameseCoffee", name:"Vietnamese Iced Coffee", ml:"Cà Phê Sữa Đá", cat:"Drinks", serving:"1 glass · 210 g", grams:210, kcal:116, p:4, c:15, f:4, fibre:0, sugar:13, sodium:74, tone:5, desc:"Strong phin coffee with sweetened condensed milk over ice."},

  {id:"horchata", name:"Horchata", ml:"Horchata", cat:"Drinks", serving:"1 glass · 180 g", grams:180, kcal:108, p:2, c:22, f:1, fibre:2, sugar:14, sodium:108, tone:3, desc:"Cinnamon rice milk, refreshingly sweet and creamy."},

  {id:"aguaJamaica", name:"Agua de Jamaica", ml:"Agua de Jamaica", cat:"Drinks", serving:"1 glass · 80 g", grams:80, kcal:40, p:0, c:10, f:0, fibre:0, sugar:8, sodium:6, tone:5, desc:"Hibiscus iced tea with a touch of lime and sugar."},

  {id:"limeade", name:"Fresh Limeade", ml:"Limeade", cat:"Drinks", serving:"1 glass · 95 g", grams:95, kcal:48, p:1, c:11, f:0, fibre:1, sugar:10, sodium:8, tone:0, desc:"Lime juice, cold water and a little sugar — simple and bright."},

  {id:"watermelonJuice", name:"Watermelon Juice", ml:"Watermelon Juice", cat:"Drinks", serving:"1 glass · 95 g", grams:95, kcal:48, p:1, c:11, f:0, fibre:1, sugar:10, sodium:8, tone:2, desc:"Fresh watermelon blended with mint and a squeeze of lime."},

  {id:"tenderCoconutWater", name:"Fresh Tender Coconut Water", ml:"Karikku Vellam", cat:"Drinks", serving:"1 glass · 120 g", grams:120, kcal:60, p:1, c:14, f:0, fibre:1, sugar:12, sodium:10, tone:3, desc:"Naturally electrolyte-rich coconut water, served cold."},

  {id:"sugarcaneJuice", name:"Sugarcane Juice", ml:"കരിമ്പ് ജ്യൂസ്", cat:"Drinks", serving:"1 glass · 210 g", grams:210, kcal:105, p:1, c:25, f:0, fibre:1, sugar:21, sodium:17, tone:3, desc:"Fresh-pressed sugarcane with lime, ginger and a pinch of salt."},

  {id:"mangoLassiRev", name:"Mango Lassi (Tall)", ml:"আমের লাচ্ছি", cat:"Drinks", serving:"1 glass · 280 g", grams:280, kcal:246, p:9, c:34, f:8, fibre:1, sugar:28, sodium:140, tone:1, desc:"Thick mango yoghurt drink with saffron strands and crushed pistachio."},

  {id:"sweetLassi", name:"Sweet Lassi", ml:"मीठी लस्सी", cat:"Drinks", serving:"1 glass · 220 g", grams:220, kcal:194, p:7, c:26, f:6, fibre:0, sugar:22, sodium:110, tone:1, desc:"Whipped sweet yoghurt with malai and cardamom."},

  {id:"saltedLassi", name:"Salted Lassi", ml:"नमकीन लस्सी", cat:"Drinks", serving:"1 glass · 130 g", grams:130, kcal:114, p:4, c:16, f:4, fibre:0, sugar:13, sodium:65, tone:3, desc:"Churned yoghurt with roasted cumin, mint and black salt."},

  {id:"roseLassi", name:"Rose Lassi", ml:"गुलाब लस्सी", cat:"Drinks", serving:"1 glass · 200 g", grams:200, kcal:176, p:6, c:24, f:6, fibre:0, sugar:20, sodium:100, tone:5, desc:"Pink rose-scented lassi topped with crushed rose petals."},

  {id:"kombucha", name:"Kombucha", ml:"Kombucha", cat:"Drinks", serving:"1 bottle · 330 g", grams:330, kcal:182, p:1, c:43, f:1, fibre:2, sugar:36, sodium:66, tone:0, desc:"Lightly sparkling fermented tea with ginger and lemon."},

  {id:"lemonIcedTea", name:"Lemon Iced Tea", ml:"Lemon Iced Tea", cat:"Drinks", serving:"1 glass · 250 g", grams:250, kcal:88, p:2, c:15, f:2, fibre:0, sugar:14, sodium:38, tone:1, desc:"Black tea over ice with lemon and a hint of honey."},

  {id:"peachIcedTea", name:"Peach Iced Tea", ml:"Peach Iced Tea", cat:"Drinks", serving:"1 glass · 110 g", grams:110, kcal:38, p:1, c:7, f:1, fibre:0, sugar:6, sodium:16, tone:1, desc:"Fragrant black tea with white peach purée and mint."},

  {id:"gingerBeer", name:"Ginger Beer", ml:"Ginger Beer", cat:"Drinks", serving:"1 bottle · 140 g", grams:140, kcal:77, p:1, c:18, f:0, fibre:1, sugar:15, sodium:28, tone:1, desc:"Fiery ginger brew with lime and cane sugar."},

  {id:"virginMojito", name:"Virgin Mojito", ml:"Virgin Mojito", cat:"Drinks", serving:"1 glass · 150 g", grams:150, kcal:82, p:1, c:20, f:0, fibre:1, sugar:16, sodium:30, tone:0, desc:"Lime, mint, soda and sugar muddled over crushed ice."},

  {id:"blueLagoon", name:"Blue Lagoon Mocktail", ml:"Blue Lagoon", cat:"Drinks", serving:"1 glass · 160 g", grams:160, kcal:88, p:1, c:21, f:0, fibre:1, sugar:18, sodium:32, tone:4, desc:"Blue curaçao syrup, lemonade and lemon slices over ice."},

  {id:"pinaColadaMocktail", name:"Virgin Piña Colada", ml:"Piña Colada", cat:"Drinks", serving:"1 glass · 240 g", grams:240, kcal:132, p:1, c:31, f:0, fibre:1, sugar:26, sodium:48, tone:3, desc:"Pineapple, coconut cream and ice blended until frothy."},

  {id:"saltedCaramelLatte", name:"Salted Caramel Latte", ml:"Caramel Latte", cat:"Drinks", serving:"1 cup · 230 g", grams:230, kcal:126, p:4, c:16, f:5, fibre:0, sugar:14, sodium:80, tone:1, desc:"Espresso, milk and salted caramel sauce."},

  {id:"hazelnutLatte", name:"Hazelnut Latte", ml:"Hazelnut Latte", cat:"Drinks", serving:"1 cup · 190 g", grams:190, kcal:104, p:3, c:13, f:4, fibre:0, sugar:11, sodium:66, tone:1, desc:"Creamy latte with roasted hazelnut syrup."},

  /* ── Expanded pantry · Desserts ── */
  {id:"affogato", name:"Affogato", ml:"Affogato", cat:"Desserts", serving:"1 serving · 220 g", grams:220, kcal:484, p:9, c:62, f:24, fibre:1, sugar:55, sodium:154, tone:1, desc:"Vanilla gelato drowned in a shot of hot espresso."},

  {id:"gelatoPistachio", name:"Pistachio Gelato", ml:"Gelato di Pistacchio", cat:"Desserts", serving:"2 scoops · 280 g", grams:280, kcal:616, p:11, c:78, f:31, fibre:1, sugar:70, sodium:196, tone:3, desc:"Sicilian pistachio gelato, dense and nutty."},

  {id:"gelatoStracciatella", name:"Stracciatella Gelato", ml:"Stracciatella", cat:"Desserts", serving:"2 scoops · 250 g", grams:250, kcal:550, p:10, c:70, f:28, fibre:1, sugar:62, sodium:175, tone:1, desc:"Fior di latte gelato with fine chocolate shards."},

  {id:"pannaCotta", name:"Panna Cotta", ml:"Panna Cotta", cat:"Desserts", serving:"1 mould · 120 g", grams:120, kcal:216, p:5, c:34, f:7, fibre:1, sugar:24, sodium:108, tone:1, desc:"Silky vanilla set cream with berry compote."},

  {id:"cannoli", name:"Cannoli Siciliani", ml:"Cannoli", cat:"Desserts", serving:"2 pieces · 110 g", grams:110, kcal:418, p:7, c:46, f:23, fibre:2, sugar:20, sodium:242, tone:1, desc:"Crisp shells piped with sweet ricotta and candied orange."},

  {id:"profiteroles", name:"Profiteroles", ml:"Profiteroles", cat:"Desserts", serving:"3 pieces · 120 g", grams:120, kcal:456, p:7, c:50, f:25, fibre:2, sugar:22, sodium:264, tone:1, desc:"Choux buns filled with cream and drizzled with chocolate."},

  {id:"eclair", name:"Chocolate Éclair", ml:"Éclair", cat:"Desserts", serving:"1 éclair · 90 g", grams:90, kcal:342, p:5, c:38, f:19, fibre:2, sugar:16, sodium:198, tone:5, desc:"Choux pastry filled with pastry cream and glazed with chocolate."},

  {id:"milleFeuille", name:"Mille-Feuille", ml:"Mille-Feuille", cat:"Desserts", serving:"1 slice · 140 g", grams:140, kcal:532, p:8, c:59, f:29, fibre:3, sugar:25, sodium:308, tone:1, desc:"Layers of puff pastry and vanilla diplomat cream."},

  {id:"tarteTatin", name:"Tarte Tatin", ml:"Tarte Tatin", cat:"Desserts", serving:"1 slice · 140 g", grams:140, kcal:378, p:8, c:53, f:15, fibre:3, sugar:25, sodium:210, tone:1, desc:"Caramelised apple tart with buttery puff pastry."},

  {id:"cafeLiegeois", name:"Café Liégeois", ml:"Café Liégeois", cat:"Desserts", serving:"1 glass · 250 g", grams:250, kcal:550, p:10, c:70, f:28, fibre:1, sugar:62, sodium:175, tone:5, desc:"Coffee ice cream, whipped cream and coffee syrup."},

  {id:"souffleChocolate", name:"Chocolate Soufflé", ml:"Soufflé", cat:"Desserts", serving:"1 ramekin · 110 g", grams:110, kcal:297, p:7, c:42, f:12, fibre:2, sugar:20, sodium:165, tone:5, desc:"Airy chocolate soufflé with a molten centre."},

  {id:"appleCrumble", name:"Apple Crumble", ml:"Apple Crumble", cat:"Desserts", serving:"1 bowl · 370 g", grams:370, kcal:999, p:22, c:141, f:41, fibre:7, sugar:67, sodium:555, tone:1, desc:"Stewed apples under a buttery oat crumble, served warm."},

  {id:"berryCheesecake", name:"Berry Cheesecake", ml:"Berry Cheesecake", cat:"Desserts", serving:"1 slice · 130 g", grams:130, kcal:416, p:8, c:39, f:26, fibre:1, sugar:29, sodium:273, tone:5, desc:"Baked vanilla cheesecake with a mixed-berry swirl."},

  {id:"basqueCheesecake", name:"Basque Burnt Cheesecake", ml:"Burnt Basque Cheesecake", cat:"Desserts", serving:"1 slice · 130 g", grams:130, kcal:416, p:8, c:39, f:26, fibre:1, sugar:29, sodium:273, tone:1, desc:"Caramelised-top cheesecake with a custardy centre."},

  {id:"stickyToffee", name:"Sticky Toffee Pudding", ml:"Sticky Toffee Pudding", cat:"Desserts", serving:"1 portion · 200 g", grams:200, kcal:700, p:10, c:90, f:33, fibre:3, sugar:60, sodium:360, tone:1, desc:"Date sponge drowned in toffee sauce with custard."},

  {id:"banoffeePie", name:"Banoffee Pie", ml:"Banoffee Pie", cat:"Desserts", serving:"1 slice · 130 g", grams:130, kcal:494, p:8, c:55, f:27, fibre:2, sugar:23, sodium:286, tone:1, desc:"Biscuit base, dulce de leche, banana and whipped cream."},

  {id:"treacleTart", name:"Treacle Tart", ml:"Treacle Tart", cat:"Desserts", serving:"1 slice · 130 g", grams:130, kcal:494, p:8, c:55, f:27, fibre:2, sugar:23, sodium:286, tone:1, desc:"Golden syrup tart with a lemony crumb and shortcrust."},

  {id:"victoriaSponge", name:"Victoria Sponge", ml:"Victoria Sponge", cat:"Desserts", serving:"1 slice · 120 g", grams:120, kcal:420, p:6, c:54, f:20, fibre:2, sugar:36, sodium:216, tone:1, desc:"Vanilla sponge sandwiched with jam and whipped cream."},

  {id:"egglessChocolateCake", name:"Eggless Chocolate Cake", ml:"Eggless Chocolate Cake", cat:"Desserts", serving:"1 slice · 120 g", grams:120, kcal:420, p:6, c:54, f:20, fibre:2, sugar:36, sodium:216, tone:5, desc:"Moist eggless cocoa cake with dark chocolate ganache."},

  {id:"pineapplePastry", name:"Pineapple Pastry", ml:"Pineapple Pastry", cat:"Desserts", serving:"1 slice · 120 g", grams:120, kcal:420, p:6, c:54, f:20, fibre:2, sugar:36, sodium:216, tone:1, desc:"Old-school bakery sponge with cream, pineapple and cherries."},

  {id:"blackForestSlice", name:"Black Forest Slice", ml:"Black Forest Pastry", cat:"Desserts", serving:"1 slice · 120 g", grams:120, kcal:420, p:6, c:54, f:20, fibre:2, sugar:36, sodium:216, tone:5, desc:"Chocolate sponge, whipped cream, cherries and chocolate shavings."},

  {id:"trifle", name:"Fruit Trifle", ml:"Trifle", cat:"Desserts", serving:"1 bowl · 340 g", grams:340, kcal:612, p:15, c:95, f:20, fibre:3, sugar:68, sodium:306, tone:1, desc:"Sponge, custard, jelly and fruit layered with whipped cream."},

  {id:"bananaBread", name:"Banana Bread", ml:"Banana Bread", cat:"Desserts", serving:"1 slice · 70 g", grams:70, kcal:189, p:4, c:27, f:8, fibre:1, sugar:13, sodium:105, tone:1, desc:"Moist banana loaf with walnuts, perfect with morning coffee."},

  {id:"zucchiniBread", name:"Zucchini Bread", ml:"Zucchini Bread", cat:"Desserts", serving:"1 slice · 70 g", grams:70, kcal:189, p:4, c:27, f:8, fibre:1, sugar:13, sodium:105, tone:0, desc:"Spiced courgette loaf, tender and lightly sweet."},

  {id:"carrotCake", name:"Carrot Cake", ml:"Carrot Cake", cat:"Desserts", serving:"1 slice · 120 g", grams:120, kcal:420, p:6, c:54, f:20, fibre:2, sugar:36, sodium:216, tone:1, desc:"Spiced carrot sponge with cream-cheese frosting and walnuts."},

  {id:"redVelvetCupcake", name:"Red Velvet Cupcake", ml:"Red Velvet Cupcake", cat:"Desserts", serving:"1 cupcake · 110 g", grams:110, kcal:385, p:6, c:50, f:18, fibre:2, sugar:33, sodium:198, tone:5, desc:"Cocoa-red velvet cake under a tall cream-cheese swirl."},

  {id:"chocolateChipCookie", name:"Chocolate Chip Cookie", ml:"Chocolate Chip Cookie", cat:"Desserts", serving:"2 cookies · 70 g", grams:70, kcal:322, p:4, c:42, f:15, fibre:1, sugar:22, sodium:196, tone:1, desc:"Chewy brown-butter cookies with dark chocolate chunks."},

  {id:"oatCookie", name:"Oatmeal Raisin Cookie", ml:"Oat Cookie", cat:"Desserts", serving:"2 cookies · 70 g", grams:70, kcal:322, p:4, c:42, f:15, fibre:1, sugar:22, sodium:196, tone:3, desc:"Wholesome oat cookies with cinnamon and raisins."},

  {id:"doubleChocCookie", name:"Double Chocolate Cookie", ml:"Double Choc Cookie", cat:"Desserts", serving:"2 cookies · 70 g", grams:70, kcal:322, p:4, c:42, f:15, fibre:1, sugar:22, sodium:196, tone:5, desc:"Fudgy cocoa cookies loaded with chocolate chips."},

  {id:"macaron", name:"French Macaron", ml:"Macaron", cat:"Desserts", serving:"2 pieces · 220 g", grams:220, kcal:594, p:13, c:84, f:24, fibre:4, sugar:40, sodium:330, tone:5, desc:"Almond shells with a silky ganache filling."},

  {id:"brownieFudge", name:"Fudge Brownie", ml:"Fudge Brownie", cat:"Desserts", serving:"1 square · 65 g", grams:65, kcal:266, p:4, c:32, f:14, fibre:2, sugar:21, sodium:124, tone:5, desc:"Dense, fudgy brownie with a crackly top."},

  {id:"brownieBlondie", name:"Blondie", ml:"Blondie", cat:"Desserts", serving:"1 square · 65 g", grams:65, kcal:299, p:4, c:39, f:14, fibre:1, sugar:21, sodium:182, tone:1, desc:"Brown-sugar white-chocolate blondie with pecans."},

  {id:"brownieWalnut", name:"Walnut Brownie", ml:"Walnut Brownie", cat:"Desserts", serving:"1 square · 65 g", grams:65, kcal:266, p:4, c:32, f:14, fibre:2, sugar:21, sodium:124, tone:5, desc:"Rich cocoa brownie studded with toasted walnuts."},

  {id:"icecreamSundae", name:"Hot Fudge Sundae", ml:"Sundae", cat:"Desserts", serving:"1 glass · 300 g", grams:300, kcal:660, p:12, c:84, f:33, fibre:2, sugar:75, sodium:210, tone:1, desc:"Vanilla ice cream, hot chocolate fudge, nuts and a cherry."},

  {id:"kulfiStick", name:"Kulfi on Stick", ml:"Kulfi", cat:"Desserts", serving:"1 stick · 190 g", grams:190, kcal:418, p:8, c:53, f:21, fibre:1, sugar:48, sodium:133, tone:1, desc:"Dense slow-cooked milk kulfi with pistachio, served on a stick."},

  {id:"faloodaRev", name:"Rose Falooda Glass", ml:"Falooda", cat:"Desserts", serving:"1 glass · 300 g", grams:300, kcal:660, p:12, c:84, f:33, fibre:2, sugar:75, sodium:210, tone:5, desc:"Rose syrup, vermicelli, basil seeds, milk and kulfi."},

  {id:"shrikhand", name:"Shrikhand", ml:"श्रीखंड", cat:"Desserts", serving:"1 bowl · 260 g", grams:260, kcal:676, p:16, c:88, f:29, fibre:1, sugar:68, sodium:286, tone:1, desc:"Strained yoghurt sweetened with sugar, saffron and cardamom."},

  {id:"amrakhand", name:"Mango Shrikhand", ml:"आम्रखंड", cat:"Desserts", serving:"1 bowl · 280 g", grams:280, kcal:728, p:17, c:95, f:31, fibre:1, sugar:73, sodium:308, tone:1, desc:"Mango pulp folded into creamy saffron shrikhand."},

  {id:"basundi", name:"Basundi", ml:"बासुंदी", cat:"Desserts", serving:"1 bowl · 320 g", grams:320, kcal:832, p:19, c:109, f:35, fibre:2, sugar:83, sodium:352, tone:1, desc:"Thickened sweet milk with nuts and cardamom."},

  {id:"rosogolla", name:"Bengali Rasgulla", ml:"রসগোল্লা", cat:"Desserts", serving:"2 pieces · 220 g", grams:220, kcal:572, p:13, c:75, f:24, fibre:1, sugar:57, sodium:242, tone:1, desc:"Spongy chhena balls soaked in light sugar syrup."},

  {id:"chamCham", name:"Cham Cham", ml:"চমচম", cat:"Desserts", serving:"1 piece · 180 g", grams:180, kcal:468, p:11, c:61, f:20, fibre:1, sugar:47, sodium:198, tone:5, desc:"Pink chhena sweet coated in desiccated coconut."},

  {id:"malaiChop", name:"Malai Chop", ml:"মালাই চপ", cat:"Desserts", serving:"1 piece · 80 g", grams:80, kcal:208, p:5, c:27, f:9, fibre:0, sugar:21, sodium:88, tone:1, desc:"Syrup-soaked chhena roll stuffed with thick malai."},

  {id:"kheerRev", name:"Rice Kheer Bowl", ml:"खीर", cat:"Desserts", serving:"1 bowl · 240 g", grams:240, kcal:432, p:11, c:67, f:14, fibre:2, sugar:48, sodium:216, tone:1, desc:"Slow-cooked milk and rice pudding with saffron, nuts and cardamom."},

  {id:"seviyan", name:"Vermicelli Kheer", ml:"सेवई खीर", cat:"Desserts", serving:"1 bowl · 230 g", grams:230, kcal:414, p:10, c:64, f:14, fibre:2, sugar:46, sodium:207, tone:1, desc:"Roasted vermicelli simmered in sweetened milk with dry fruit."},

  {id:"gajarHalwa", name:"Gajar ka Halwa", ml:"गाजर का हलवा", cat:"Desserts", serving:"1 bowl · 330 g", grams:330, kcal:990, p:16, c:139, f:43, fibre:5, sugar:89, sodium:363, tone:1, desc:"Slow-cooked carrot halwa with milk, ghee, khoya and nuts."},

  {id:"moongDalHalwa", name:"Moong Dal Halwa", ml:"मूंग दाल हलवा", cat:"Desserts", serving:"1 bowl · 200 g", grams:200, kcal:600, p:10, c:84, f:26, fibre:3, sugar:54, sodium:220, tone:1, desc:"Rich roasted lentil halwa with ghee and cardamom — winter indulgence."},

  {id:"sujiHalwa", name:"Suji Halwa", ml:"सूजी हलवा", cat:"Desserts", serving:"1 bowl · 340 g", grams:340, kcal:1020, p:17, c:143, f:44, fibre:5, sugar:92, sodium:374, tone:1, desc:"Semolina halwa with ghee, sugar and raisins."},

  {id:"sohanPapdi", name:"Sohan Papdi", ml:"सोहन पापड़ी", cat:"Desserts", serving:"2 pieces · 200 g", grams:200, kcal:600, p:10, c:84, f:25, fibre:3, sugar:56, sodium:240, tone:1, desc:"Flaky diamond-cut gram-flour sweet with cardamom and pistachio."},

  /* ── Expanded pantry · Snacks ── */
  {id:"chikki", name:"Peanut Chikki", ml:"चिक्की", cat:"Snacks", serving:"2 pieces · 140 g", grams:140, kcal:476, p:6, c:64, f:22, fibre:2, sugar:28, sodium:126, tone:1, desc:"Crunchy jaggery-peanut brittle, a hill-station classic."},

  /* ── Expanded pantry · Desserts ── */
  {id:"tilLadoo", name:"Til Ladoo", ml:"तिल लड्डू", cat:"Desserts", serving:"2 ladoos · 150 g", grams:150, kcal:510, p:7, c:69, f:23, fibre:2, sugar:30, sodium:135, tone:1, desc:"Sesame and jaggery ladoos — Makar Sankranti warmth."},

  {id:"mangoStickyRice", name:"Thai Mango Sticky Rice", ml:"ข้าวเหนียวมะม่วง", cat:"Desserts", serving:"1 serving · 250 g", grams:250, kcal:675, p:15, c:95, f:28, fibre:5, sugar:45, sodium:375, tone:3, desc:"Sweet coconut sticky rice with ripe mango and mung-bean crunch."},

  {id:"thaiPancake", name:"Thai Roti Pancake", ml:"โรตี", cat:"Desserts", serving:"1 piece · 150 g", grams:150, kcal:570, p:9, c:63, f:32, fibre:3, sugar:27, sodium:330, tone:1, desc:"Crisp roti filled with banana and Nutella, drizzled with condensed milk."},

  {id:"bungeoppang", name:"Bungeoppang", ml:"붕어빵", cat:"Desserts", serving:"2 pieces · 280 g", grams:280, kcal:756, p:17, c:106, f:31, fibre:6, sugar:50, sodium:420, tone:1, desc:"Fish-shaped waffle pastries filled with sweet red bean."},

  {id:"hotteok", name:"Hotteok", ml:"호떡", cat:"Desserts", serving:"1 piece · 120 g", grams:120, kcal:456, p:7, c:50, f:25, fibre:2, sugar:22, sodium:264, tone:3, desc:"Korean griddled sweet pancake with cinnamon and brown-sugar filling."},

  {id:"patbingsu", name:"Patbingsu", ml:"팥빙수", cat:"Desserts", serving:"1 bowl · 380 g", grams:380, kcal:836, p:15, c:106, f:42, fibre:2, sugar:95, sodium:266, tone:5, desc:"Shaved milk ice with sweet red beans, rice cakes and fruit."},

  {id:"mochi", name:"Strawberry Mochi", ml:"いちご大福", cat:"Desserts", serving:"1 piece · 160 g", grams:160, kcal:432, p:10, c:61, f:18, fibre:3, sugar:29, sodium:240, tone:5, desc:"Soft glutinous rice cake wrapped around strawberries and anko."},

  {id:"dorayaki", name:"Dorayaki", ml:"どら焼き", cat:"Desserts", serving:"1 piece · 90 g", grams:90, kcal:243, p:5, c:34, f:10, fibre:2, sugar:16, sodium:135, tone:1, desc:"Honey pancake sandwich filled with smooth red-bean paste."},

  {id:"cheesecakeJapanese", name:"Japanese Cheesecake", ml:"スフレチーズケーキ", cat:"Desserts", serving:"1 slice · 250 g", grams:250, kcal:800, p:15, c:75, f:50, fibre:2, sugar:55, sodium:525, tone:1, desc:"Cloud-soft soufflé cheesecake with a lightly jiggly centre."},

  {id:"churrosMolten", name:"Churro Sundae", ml:"Churro Sundae", cat:"Desserts", serving:"1 serving · 430 g", grams:430, kcal:946, p:17, c:120, f:47, fibre:2, sugar:108, sodium:301, tone:1, desc:"Warm churros with vanilla ice cream and dipping chocolate."},

  {id:"chocolateMousse", name:"Chocolate Mousse", ml:"Mousse au Chocolat", cat:"Desserts", serving:"1 glass · 150 g", grams:150, kcal:270, p:7, c:42, f:9, fibre:2, sugar:30, sodium:135, tone:5, desc:"Airy dark-chocolate mousse with a pinch of sea salt."},

  {id:"lemonPosset", name:"Lemon Posset", ml:"Lemon Posset", cat:"Desserts", serving:"1 glass · 150 g", grams:150, kcal:270, p:7, c:42, f:9, fibre:2, sugar:30, sodium:135, tone:3, desc:"Silky set cream sharpened with lemon and topped with berries."},

  {id:"etonMess", name:"Eton Mess", ml:"Eton Mess", cat:"Desserts", serving:"1 bowl · 300 g", grams:300, kcal:540, p:14, c:84, f:18, fibre:3, sugar:60, sodium:270, tone:5, desc:"Meringue, whipped cream and strawberries crushed together."},

  {id:"affogatoBiscotti", name:"Affogato with Almond Biscotti", ml:"Affogato", cat:"Desserts", serving:"1 serving · 310 g", grams:310, kcal:682, p:12, c:87, f:34, fibre:2, sugar:78, sodium:217, tone:1, desc:"Vanilla gelato, espresso and a crunchy almond biscotti."},

  {id:"pumpkinPie", name:"Pumpkin Pie", ml:"Pumpkin Pie", cat:"Desserts", serving:"1 slice · 130 g", grams:130, kcal:494, p:8, c:55, f:27, fibre:2, sugar:23, sodium:286, tone:1, desc:"Spiced pumpkin custard in a flaky pie crust."},

  {id:"pecanPie", name:"Pecan Pie", ml:"Pecan Pie", cat:"Desserts", serving:"1 slice · 130 g", grams:130, kcal:494, p:8, c:55, f:27, fibre:2, sugar:23, sodium:286, tone:1, desc:"Caramel pecan filling in a buttery pastry shell."},

  {id:"keyLimePie", name:"Key Lime Pie", ml:"Key Lime Pie", cat:"Desserts", serving:"1 slice · 130 g", grams:130, kcal:494, p:8, c:55, f:27, fibre:2, sugar:23, sodium:286, tone:0, desc:"Tangy lime custard on a graham crust with whipped cream."},

  {id:"whoopiePie", name:"Whoopie Pie", ml:"Whoopie Pie", cat:"Desserts", serving:"1 piece · 110 g", grams:110, kcal:385, p:6, c:50, f:18, fibre:2, sugar:33, sodium:198, tone:5, desc:"Soft cocoa cakes sandwiched with vanilla marshmallow cream."},

  /* ═══ end expanded pantry ═══ */
];
window.KCAL_TONES = [
  {bg:"linear-gradient(135deg,#2F6B4F,#1A3B2C)", fg:"#EAF4EE"},
  {bg:"linear-gradient(135deg,#B58336,#6C4818)", fg:"#FFF4DC"},
  {bg:"linear-gradient(135deg,#B5674A,#6B3424)", fg:"#FFEEE5"},
  {bg:"linear-gradient(135deg,#797238,#44401D)", fg:"#F6F1D8"},
  {bg:"linear-gradient(135deg,#3F7B88,#20424A)", fg:"#E8F4F6"},
  {bg:"linear-gradient(135deg,#6E5241,#3A2A20)", fg:"#F4EAE0"},
  {bg:"linear-gradient(135deg,#755A68,#3C2C36)", fg:"#F5EAF0"},
  {bg:"linear-gradient(135deg,#4F5E55,#29342E)", fg:"#ECF1ED"}
];
window.KCAL_MEALS = ["Breakfast","Lunch","Evening","Dinner"];
window.KCAL_CATS = ["All", "Favourites", "Breakfast", "Lunch", "Biriyani", "Arabic", "Snacks", "Drinks", "Dinner", "Indian", "Italian", "Japanese", "Chinese", "Mexican", "American", "Middle Eastern", "Thai", "Korean", "Mediterranean", "European", "African", "Soups", "Seafood", "Healthy", "Fruits", "Desserts", "Bakery", "Salads", "Grill", "Mine"];
/* Sugar (g) and sodium (mg) per serving for the Kerala set;
   global entries carry these inline. Values are typical home estimates. */
const KCAL_EXTRA = {
  puttu:[1,5], kadala:[3,380], appam:[1,180], vegstew:[2,320], idiyappam:[1,10],
  dosa:[1,300], idli:[3,450], eggcurry:[4,420], mattarice:[0,5], parippu:[2,300],
  avial:[3,280], thoran:[2,250], koottu:[3,340], sambar:[4,480], morucurry:[3,350],
  chicken:[3,520], beef:[2,460], fish:[2,540], eggthoran:[2,320], kappa:[1,280],
  pazham:[10,120], pappadam:[0,260], unnakaya:[14,90], neyyappam:[9,60],
  achappam:[5,40], kozhukatta:[8,20], chips:[1,140], kattan:[7,5], milktea:[10,30],
  chukku:[1,5], neermoru:[3,280], elaneer:[10,180], pathiri:[1,120],
  meenpollichathu:[3,560], appam2:[3,600], parotta:[2,380]
};
window.KCAL_FOODS.forEach(f=>{
  const e = KCAL_EXTRA[f.id];
  if(f.sugar===undefined) f.sugar = e ? e[0] : 0;
  if(f.sodium===undefined) f.sodium = e ? e[1] : 0;
  if(!f.fibre) f.fibre = 0;
});
