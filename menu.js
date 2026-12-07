/* ΕΠΕΞΕΡΓΑΣΙΑ ΜΕΝΟΥ: άλλαξε μόνο αυτό το αρχείο. Το QR Code δεν αλλάζει ποτέ.
   Κάθε προϊόν:  i("Όνομα", "τιμή", "περιγραφή (προαιρετικά)")  – η τιμή γράφεται χωρίς €.
   Κενή τιμή ("") = δεν εμφανίζεται τιμή. */
function i(n,p,d){return{n:n,p:p,d:d||""}}
window.MENU=[
{name:"Καφέδες",items:[
i("Espresso","1,90"),i("Espresso Double","2,20"),i("Espresso Lungo","2,20"),
i("Cappuccino Single","2,20"),i("Cappuccino Double","2,60"),i("Cappuccino Latte","2,80"),
i("Ristretto","2,00"),i("Macchiato","2,40"),
i("Freddo Espresso","2,40"),i("Freddo Espresso Pink Bear","3,60","4 δόσεις"),i("Freddo Espresso Macchiato","2,40"),
i("Freddo Cappuccino","2,60"),i("Freddo Cappuccino Pink Bear","3,80","4 δόσεις"),i("Freddo Cappuccino με φυτική κρέμα","2,90"),
i("Americano","2,40"),i("On the Rocks","2,40"),i("Nescafé","2,00"),i("Φραπέ","2,00"),
i("Filter Coffee","2,40"),i("Αρωματικός φίλτρου","2,50"),
i("Ελληνικός μονός","1,60"),i("Ελληνικός διπλός","1,80"),i("Stretto","2,00"),
i("Pink Bomb Coffee Espresso","5,00","Με ροζ διάθεση & νότες σοκολάτας"),i("Decaf","2,50")]},
{name:"Extra",items:[i("Φυτική κρέμα","0,70"),i("Σιρόπια","0,60"),i("Σαντιγί","0,70")]},
{name:"Milkshake",items:[
i("Pink Bear","5,00","Φράουλα βανίλια"),i("Banoffee","4,50"),i("Chocolate Passion","4,00"),i("Vanilla Bear","4,00"),i("Strawberry Boost","4,00")]},
{name:"Smoothies",items:[
i("Tropical Boost","5,00"),i("Green Energy","5,00"),i("Fitness Delight","5,00"),i("Peanut Butter Cake","5,00"),i("Berry Lime Pie","5,00"),
i("Chocolate","5,80","With real protein (one scoop)")]},
{name:"Γρανίτες",items:[i("Φράουλα","3,00"),i("Λεμόνι","3,00"),i("Τσιχλόφουσκα","3,50")]},
{name:"Funky Tea",items:[
i("Mental Tea","3,00","Τσάι του βουνού με μέντα, ιβίσκο, μέλι και δίκταμο Κρήτης. Για ζεν διαθέσεις, με ελληνική καρδιά (ζάχαρη 0%)"),
i("Matcha Namas Tea","3,00","Πράσινο τσάι με ματσά, λεμόνι και πασιφλόρα. Απόλυτη ισορροπία, με vibe από Ανατολή (ζάχαρη 0%)"),
i("Peach My Thirstea","3,00","Λευκό τσάι με ροδάκινο. Ένας γλυκός κόμψος δροσισμός (ζάχαρη 0%)"),
i("Red Riding Tea","3,00","Τσάι του βουνού με ρόδι και κόκκινα φρούτα. Μυστήριο φρουτένιο και τόσο berry bear (ζάχαρη 0%)")]},
{name:"Χυμοί – Vita-oo",items:[
i("Tribe C + Multivitamins","1,50"),i("Berry Very Cosmos","1,50"),i("Airborne Banana-Apple","1,50"),i("Motion","2,20"),i("Amita Nectar","1,50"),
i("Φυσικός χυμός πορτοκάλι","3,00"),i("Ανάμικτος","3,80")]},
{name:"Hot Tea",items:[
i("Χαμομήλι","2,00"),i("Vanilla Caramel","2,00"),i("Forest Fruits","2,00"),i("Bergamot and Lemon","2,00"),i("Black Tea","2,00"),i("Green Tea","2,00"),i("Μέλι","+0,50")]},
{name:"Homemade Ice Tea 1883",items:[i("Mango","2,50"),i("Lemon","2,50"),i("Peach","2,50")]},
{name:"Refreshments",items:[
i("Νερό 500ml","0,50"),i("Νερό 1,5L","1,00"),i("Coca-Cola 330ml","1,50"),i("Coca-Cola Zero 330ml","1,50"),
i("Coca-Cola 500ml","2,00"),i("Coca-Cola Zero 500ml","2,00"),i("Fanta 330ml","1,50"),i("Sprite 330ml","1,50"),
i("Perrier 250ml","2,50"),i("Vikos Pink Grapefruit","1,40"),i("Έψα Λεμόνι","1,40"),i("Έψα Πορτοκάλι","1,40"),
i("Lipton Λεμόνι","1,60"),i("Lipton Πορτοκάλι","1,60"),i("Lipton Ροδάκινο","1,60"),i("Lipton Πράσινο Τσάι","1,60")]},
{name:"Energy Drinks",items:[
i("Red Bull","2,20"),i("Monster Energy 500ml","2,50"),i("Monster Absolutely Zero","2,50"),i("Monster Full Throttle Zero","2,50"),
i("Monster Mango Loco 500ml","2,50"),i("Monster Juiced Ripper 500ml","2,50"),i("Hell Classic 250ml","1,50"),i("Hell Classic 500ml","2,50"),
i("Hell Watermelon 250ml","1,50"),i("Hell Zero Sugar Free 250ml","1,50"),i("Hell Black Cherry 500ml","2,50"),i("Χίξο","2,00")]},
{name:"Μπύρες",items:[i("Alfa 330ml","2,00"),i("Fix 330ml","2,00"),i("Mythos 330ml","2,00"),i("Eza 330ml","1,90")]},
{name:"Cocktail",items:[
i("Pink Bear","7,00"),i("Mojito","7,00"),i("Aperol Spritz","7,00"),i("Solstice Spritz","7,00"),i("Paloma","7,00"),
i("Daiquiri Λεμόνι","7,00"),i("Daiquiri Φράουλα","7,00"),i("Frozen Margarita","7,00"),i("Mai Tai","7,00")]},
{name:"Hot – Cold Choco Bar",items:[
i("Chocolate Classic","3,00"),i("0% No Added Sugar","3,50"),i("White Chocolate","3,50","Caramel-Biscuit"),i("Ruby Chocolate","3,50"),
i("Chios Mastic","3,50"),i("Strawberry","3,50"),i("White Strawberry-Vanilla","3,50"),i("Lila Pause","3,50"),i("Ferrero","3,50"),
i("Salted Caramel","3,50"),i("Hazelnut","3,50"),i("Bueno & Biscuit","3,50"),i("Fredoccino","3,50")]},
{name:"Bearwiches Sandwich",items:[
i("Sunny Bae","3,90","Γαλοπούλα, τυρί, βούτυρο, μαρούλι, ντομάτα, μαγιονέζα"),
i("Ham Heatwave","3,90","Ζαμπόν, τυρί, βούτυρο, μαρούλι, ντομάτα, μαγιονέζα"),
i("Egg Groove","4,20","Σαλάμι αέρος, τυρί, βούτυρο, αυγό, ντομάτα, μαγιονέζα"),
i("Pink Lightstorm","5,50","Προσούτο ωριμάνσεως, ρόκα, μοτσαρέλα, βαλσάμικο"),
i("Meditera Flex","5,50","Φέτα, ελαιόλαδο, ρίγανη, ρόκα, ελιές Ροδέλα, αγγουράκι, ντομάτα"),
i("Coco Bear","4,80","Κοτομπουκιές, τυρί, μαρούλι, ντομάτα, καλαμπόκι, μουστάρδα, μαγιονέζα, κέτσαπ"),
i("Tom and Salmon","5,50","Σολομός, φιλαδέλφεια, ρόκα, βούτυρο"),
i("Pink Hungry","6,50","Λουκάνικο, ζαμπόν, τυρί, ντομάτα, μαρούλι, μουστάρδα, κέτσαπ"),
i("Chicken Run","6,50","Φιλέτο κοτόπουλο, μπέικον, τυρί, ομελέτα, ντομάτα, μαρούλι, poz sauce")]},
{name:"Brios",items:[
i("Turkey – Γαλοπούλα","2,20","Τυρί, βούτυρο, μαρούλι"),i("Pork – Ζαμπόν","2,20","Τυρί, βούτυρο, μαρούλι"),i("Salami – Αέρος","2,20","Τυρί, βούτυρο, μαρούλι")]},
{name:"Tost",items:[i("Γαλοπούλα, τυρί","2,50"),i("Ζαμπόν, τυρί","2,50")]},
{name:"Αραβικές / Τορτίγιες",items:[
i("Bear Storm","3,80","Ζαμπόν, τυρί, ντομάτα, μαρούλι, μαγιονέζα, poz sauce"),
i("Gobbler Bit","3,80","Γαλοπούλα, τυρί, βούτυρο, ντομάτα, μαρούλι"),
i("Boom Wrap","4,30","*Κοτομπουκιές, παρμεζάνα, ντομάτα, μαρούλι, μουστάρδα, μαγιονέζα"),
i("Egg Static","4,30","Αυγό, τυρί, βούτυρο, ντομάτα, ζαμπόν, μαρούλι, μαγιονέζα"),
i("Κουλούρι *Bagel","3,50","Γαλοπούλα, φιλαδέλφεια"),i("Κουλούρι *Bagel","3,50","Ζαμπόν, φιλαδέλφεια"),i("Κουλούρι *Bagel","4,00","Μερέντα, μπανάνα")]},
{name:"Muffin",items:[
i("Red Velvet 140gr","2,90","Γεμάτη κρέμα τυρί"),i("Red Velvet 100gr","2,50","Γεμάτη κρέμα τυρί"),i("Vanilla 100gr","2,50","Γεμάτη σοκολάτα"),
i("Chocolate 100gr","2,50","Κομμάτια σοκολάτας"),i("Banana 100gr","2,50","Κομμάτια σοκολάτας")]},
{name:"Protein Bowl",items:[
i("Φράουλες με γιαούρτι 2%","4,50","Νιφάδες βρώμης, granola & μέλι, κομμάτια μαύρης σοκολάτας"),
i("Μπανάνα με γιαούρτι 2%","4,50","Νιφάδες βρώμης, granola & μέλι, κομμάτια μαύρης σοκολάτας"),
i("Ταχίνι με γιαούρτι 2%","5,00","Νιφάδες βρώμης, granola & μέλι, κομμάτια μαύρης σοκολάτας")]},
{name:"Φρουτοσαλάτες",items:[i("Φρούτα εποχής XL","4,50"),i("Γιαούρτι με φρούτα & μέλι","5,50")]},
{name:"Handmade Soft Cookies",items:[
i("Oreo 120gr","3,20"),i("Red Velvet 120gr","3,20"),i("Lila Pause 120gr","3,20"),i("Pistachio 120gr","3,20"),i("Ferrero 120gr","3,20"),
i("Chocolate 90gr","2,00"),i("Vanilla 90gr","2,00")]},
{name:"Cookies Bowl",items:[
i("Μήλο, κανέλα","2,50"),i("Μέλι, βρώμη","2,50"),i("Red Velvet","2,50"),i("Πραλίνα","2,50"),
i("Γκοφρετάκι","2,50","Με πραλίνα φουντουκιού"),i("Γκοφρετάκι","2,50","Με κρέμα φράουλας"),
i("Sandwich","2,50","Σοκολάτα, βανίλια"),i("Mini Cake","2,50","Σοκολάτα")]},
{name:"Donut",items:[
i("Cinnamon Roll","3,20"),i("Λουκουμάς","2,50"),i("Oreo","2,50","Με γέμιση Bueno"),
i("Καρδιά σοκολάτα","2,50","Με φιλέ αμυγδάλου"),i("Μπισκότο","2,50","Με γέμιση πραλίνα σοκολάτας")]},
{name:"Μπάρες Superfood Blends",items:[
i("Banana Choco 110gr","3,20"),i("Granola & Cacao 110gr","3,20"),i("Cashew & Cacao 110gr","3,20"),i("Delux Protein 110gr","3,20"),
i("Milk Choco & Hazelnuts 110gr","3,20"),i("Praline Choco Flakes 110gr","3,20"),i("Pistachio White Choco 110gr","3,20"),i("Salted Caramel 110gr","3,20"),
i("Energy Cacao 70gr","2,90"),i("Φυστίκι Αιγίνης & Κακάο 70gr","2,90"),i("Protein με αμύγδαλο 70gr","2,90"),i("Φράουλα 70gr","2,90")]}
];
window.MENU_NOTE="Προϊόν με * = κατεψυγμένα. Οι τιμές μπορούν να αλλάξουν χωρίς προειδοποίηση.";
