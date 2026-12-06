// Each stop: y (date label), place, country (name as in world-atlas countries-110m, or null for
// islands too small for that map), lat/lng, title, text, dish, and `from`: the index of the stop it
// travelled from. `from` defaults to the previous stop; `null` marks an independent origin.
// Dates are approximate. Popular but unproven stories say "legend" in their text.

export type CategoryId = 'staples' | 'produce' | 'flavour' | 'drinks' | 'animals';

export interface Stop {
  y: string;
  place: string;
  country: string | null;
  lat: number;
  lng: number;
  title: string;
  text: string;
  dish: string;
  from?: number | null;
}

export interface Food {
  id: string;
  name: string;
  sci: string;
  color: string;
  cat: CategoryId;
  intro: string;
  stops: Stop[];
}

export const CATEGORIES: ReadonlyArray<readonly [CategoryId, string]> = [
  ['staples', 'Staples and grains'],
  ['produce', 'Fruit and vegetables'],
  ['flavour', 'Spices and flavour'],
  ['drinks', 'Drinks and sweets'],
  ['animals', 'Animals'],
];

export const FOODS: Food[] = [
  {
    id: 'tomato', name: 'Tomato', sci: 'Solanum lycopersicum', color: '#d8402b', cat: 'produce',
    intro: 'A pea-sized wild berry from the Andes, tamed in Mexico, feared in Europe as poison, and now the backbone of Italian, Indian, Middle Eastern and Chinese home cooking.',
    stops: [
      { y: 'before 5000 BCE', place: 'Andes', country: 'Peru', lat: -6.5, lng: -78.5, title: 'A wild berry in the mountains', text: "The tomato's wild ancestor grows on the dry western slopes of the Andes in Peru and Ecuador: red berries the size of a pea. Nobody farms it yet.", dish: 'Wild currant tomato, still eaten as a snack' },
      { y: 'c. 500 BCE', place: 'Mesoamerica', country: 'Mexico', lat: 19.43, lng: -99.13, title: 'Tamed in Mexico', text: 'Seeds drift north and farmers in southern Mexico breed bigger, juicier fruit. The Aztecs call it xitomatl and grind it with chili into sauce.', dish: 'Salsa, the first tomato sauce' },
      { y: '1540s', place: 'Seville', country: 'Spain', lat: 37.39, lng: -5.99, title: 'Across the Atlantic', text: 'After the conquest of Tenochtitlan in 1521, Spanish ships bring the plant to Seville. Xitomatl becomes tomate, a garden curiosity.', dish: 'Gazpacho and salmorejo, much later' },
      { y: '1544', place: 'Naples', country: 'Italy', lat: 40.85, lng: 14.27, title: 'Golden apples', text: "The botanist Pietro Mattioli describes pomi d'oro in 1544. Naples, then ruled by Spain, prints a recipe for tomato sauce 'in the Spanish style' in 1692.", dish: 'Pasta al pomodoro, pizza Margherita (its 1889 royal origin is partly legend)' },
      { y: '1597', place: 'London', country: 'United Kingdom', lat: 51.5, lng: -0.12, title: 'Feared as poison', text: "John Gerard's herbal calls the fruit rank and stinking. Being a nightshade, it is grown for looks for over a century before the English dare to eat it.", dish: 'Tomato soup, beans in tomato sauce' },
      { y: 'after 1565', place: 'Manila', country: 'Philippines', lat: 14.6, lng: 120.98, from: 1, title: 'West across the Pacific', text: 'The Manila galleons sail from Acapulco to the Philippines from 1565, carrying Mexican crops into Asia without passing Europe.', dish: 'Sinigang, sarciado' },
      { y: 'c. 1800', place: 'Istanbul and Aleppo', country: 'Turkey', lat: 41.01, lng: 28.97, from: 3, title: 'Into the Ottoman kitchen', text: 'Through Mediterranean trade the tomato reaches the Levant and Anatolia; by the 1800s it is cooked with eggs, peppers and lamb.', dish: 'Menemen, shakshuka' },
      { y: '1700s to 1800s', place: 'Bengal', country: 'India', lat: 22.57, lng: 88.36, from: 4, title: 'A new sourness for curry', text: 'Portuguese traders bring it to the coast; British growers spread it in the 1800s. Tomato joins tamarind as a sour base for gravy.', dish: 'Rasam, tomato chutney, butter chicken' },
      { y: '1781', place: 'Virginia and Pittsburgh', country: 'United States of America', lat: 38.03, lng: -78.48, from: 4, title: 'Back to the Americas', text: 'Thomas Jefferson grows tomatoes at Monticello. In 1876 Henry Heinz bottles tomato ketchup in Pittsburgh, and it conquers the world.', dish: 'Ketchup, canned tomato soup' },
      { y: '1600s to 1900s', place: 'Beijing', country: 'China', lat: 39.9, lng: 116.4, from: 5, title: 'The foreign eggplant', text: 'It arrives via Southeast Asia and is named fanqie, foreign eggplant. Only in the 20th century does it become everyday food; today China grows more tomatoes than any other country.', dish: 'Tomato and egg stir-fry' },
    ],
  },
  {
    id: 'chili', name: 'Chili pepper', sci: 'Capsicum annuum', color: '#b3261e', cat: 'flavour',
    intro: 'Unknown outside the Americas in 1492, chili spread faster than any other food in history. Within a century it was the soul of Indian, Thai, Sichuan, Korean and Hungarian cooking.',
    stops: [
      { y: 'c. 4000 BCE', place: 'Tehuacán Valley', country: 'Mexico', lat: 18.46, lng: -97.39, title: 'Domesticated in Mexico', text: 'Wild chilies spread by birds are tamed in east-central Mexico about 6,000 years ago, and become central to Mesoamerican food and medicine.', dish: 'Mole, salsa, chiles en nogada' },
      { y: '1493', place: 'Palos and Seville', country: 'Spain', lat: 37.39, lng: -5.99, title: 'Mistaken for pepper', text: 'Columbus, hunting black pepper, brings chilies back and calls them pimientos. Monks in Extremadura grow them and later smoke and grind them.', dish: 'Pimentón de la Vera, chorizo' },
      { y: '1500s', place: 'Goa', country: 'India', lat: 15.49, lng: 73.82, title: 'The Portuguese carry the fire', text: 'Portuguese ships plant chilies in their Indian Ocean ports. Indian cooks, used to black pepper and long pepper, adopt the easy-to-grow plant within decades.', dish: 'Vindaloo (from Portuguese vinha d’alhos), Kashmiri chili curries' },
      { y: '1500s', place: 'Mozambique', country: 'Mozambique', lat: -25.97, lng: 32.57, from: 1, title: 'Peri-peri', text: 'Portuguese stopovers on the East African coast grow the small, fierce African bird’s eye chili, which Africans call pili-pili.', dish: 'Peri-peri chicken' },
      { y: '1500s', place: 'Istanbul', country: 'Turkey', lat: 41.01, lng: 28.97, from: 2, title: 'Through the Ottoman world', text: 'Arab and Turkish traders carry chilies from the Indian Ocean into the Ottoman Empire, which grows them across the Balkans.', dish: 'Pul biber, muhammara' },
      { y: '1600s', place: 'Szeged', country: 'Hungary', lat: 46.25, lng: 20.15, title: 'Paprika', text: 'Ottoman-ruled Hungary takes the "Turkish pepper" from gardens to fields. Paprika becomes the national spice in the 1800s.', dish: 'Goulash, chicken paprikash' },
      { y: '1500s to 1600s', place: 'Ayutthaya', country: 'Thailand', lat: 14.35, lng: 100.57, from: 2, title: 'Thai heat', text: 'Portuguese envoys reach Ayutthaya in 1511. Chilies soon replace pepper as the heat in Thai curry pastes and dips.', dish: 'Green curry, nam prik, som tam' },
      { y: '1591', place: 'Sichuan', country: 'China', lat: 30.66, lng: 104.06, from: 6, title: 'From flower to flavour', text: 'A 1591 Chinese text lists chili as an ornamental. By the 1700s poor farmers in Sichuan and Hunan cook with it instead of salt.', dish: 'Mapo tofu, kung pao chicken, hot pot' },
      { y: '1600s to 1700s', place: 'Korea', country: 'South Korea', lat: 37.57, lng: 126.98, title: 'Red kimchi', text: 'Chili reaches Korea around the 1590s, possibly via Japan. In the 1700s it turns kimchi red and becomes gochujang paste.', dish: 'Kimchi, gochujang, tteokbokki' },
    ],
  },
  {
    id: 'potato', name: 'Potato', sci: 'Solanum tuberosum', color: '#b08a4a', cat: 'staples',
    intro: 'Bred by Andean farmers into thousands of varieties, the potato fed Europe’s population boom, caused one of its worst famines, and became the world’s third biggest food crop.',
    stops: [
      { y: 'c. 6000 BCE', place: 'Lake Titicaca', country: 'Peru', lat: -15.84, lng: -70.02, title: 'High-altitude farmers', text: 'Around Lake Titicaca people domesticate wild tubers. They freeze-dry them in the cold nights into chuño that keeps for years.', dish: 'Chuño, papa a la huancaína, causa' },
      { y: '1567', place: 'Canary Islands', country: 'Spain', lat: 28.1, lng: -15.4, title: 'First stop in the Old World', text: 'The earliest record of potatoes outside the Americas: barrels shipped from Gran Canaria to Antwerp in 1567.', dish: 'Papas arrugadas with mojo' },
      { y: '1600s', place: 'Ireland', country: 'Ireland', lat: 53.35, lng: -6.26, title: 'An island’s single crop', text: 'A small field of potatoes can feed a family. By the 1840s a third of Ireland depends on them; blight brings the Great Famine of 1845 to 1852 and a million deaths.', dish: 'Colcannon, boxty, champ' },
      { y: '1756', place: 'Prussia', country: 'Germany', lat: 52.52, lng: 13.4, from: 1, title: 'The potato order', text: 'Frederick the Great orders Prussian peasants to plant potatoes as famine insurance. Germany becomes potato country.', dish: 'Kartoffelsalat, Kartoffelpuffer' },
      { y: '1770s', place: 'Paris', country: 'France', lat: 48.86, lng: 2.35, title: 'Parmentier’s campaign', text: 'Antoine Parmentier ate potatoes as a prisoner in Prussia and promotes them in France. That he had his field guarded to make people steal them is a popular legend.', dish: 'Hachis Parmentier, gratin dauphinois, frites' },
      { y: '1700s to 1840s', place: 'Moscow', country: 'Russia', lat: 55.75, lng: 37.62, from: 3, title: 'Riots, then love', text: 'Imposed by the state in the 1840s, potatoes provoke peasant riots, then become a staple and the base of much vodka.', dish: 'Draniki, pirozhki, potato vodka' },
      { y: '1600s', place: 'Western India', country: 'India', lat: 19.07, lng: 72.88, from: 1, title: 'Batata', text: 'Portuguese ships bring the batata to India’s west coast; the British spread it in the 1800s. Aloo becomes the vegetable of everyday curries.', dish: 'Aloo gobi, vada pav, samosa' },
      { y: '1600s to today', place: 'Gansu and Yunnan', country: 'China', lat: 35.0, lng: 103.0, from: 6, title: 'The biggest grower', text: 'Arriving via sea traders, potatoes feed China’s poor uplands. Today China grows more than any other country.', dish: 'Hot and sour shredded potato' },
    ],
  },
  {
    id: 'rice', name: 'Rice', sci: 'Oryza sativa and Oryza glaberrima', color: '#c9b98a', cat: 'staples',
    intro: 'Tamed separately in China and West Africa, rice feeds over half of humanity. Its routes run from paddy terraces to Persian pilaf, Spanish paella and the plantations of South Carolina.',
    stops: [
      { y: 'c. 7000 BCE', place: 'Yangtze Valley', country: 'China', lat: 29.45, lng: 119.89, title: 'The first paddies', text: 'Along the lower Yangtze, villagers start cultivating wild rice about 9,000 years ago, slowly breeding grains that stay on the stalk.', dish: 'Congee, zongzi, fried rice' },
      { y: 'c. 2000 BCE', place: 'Ganges Valley', country: 'India', lat: 25.32, lng: 83.0, title: 'Rice in India', text: 'Chinese rice crosses with local wild rice in the Ganges plain, giving the long-grain indica types. Rice becomes sacred in ritual.', dish: 'Biryani, kheer, idli' },
      { y: 'c. 1000 BCE', place: 'Kyushu', country: 'Japan', lat: 33.59, lng: 130.4, from: 0, title: 'Wet rice in Japan', text: 'Farmers from the Korean peninsula bring paddy farming to Kyushu, starting the Yayoi period. Rice becomes currency and culture.', dish: 'Sushi, onigiri, sake' },
      { y: 'c. 300 BCE', place: 'Persia', country: 'Iran', lat: 32.65, lng: 51.67, from: 1, title: 'Pilaf', text: 'Rice moves west from India into Persia, where cooks perfect fluffy steamed rice with a golden crust.', dish: 'Polo, tahdig, pilaf' },
      { y: '900s', place: 'Valencia', country: 'Spain', lat: 39.47, lng: -0.38, title: 'Moorish irrigation', text: 'Arab rulers of al-Andalus irrigate the marshes around Valencia. The Spanish word arroz comes from Arabic al-ruzz.', dish: 'Paella, arroz negro' },
      { y: '1475', place: 'Po Valley', country: 'Italy', lat: 45.46, lng: 9.19, title: 'Risotto country', text: 'Rice is grown in the Po Valley by the 1400s; a 1475 letter from the Duke of Milan sends rice seed as a gift.', dish: 'Risotto, arancini, supplì' },
      { y: 'c. 1000 BCE', place: 'Inner Niger Delta', country: 'Mali', lat: 14.49, lng: -4.2, from: null, title: 'Africa’s own rice', text: 'A separate species, African rice, is domesticated in the floodplains of the Niger, about 3,000 years ago.', dish: 'Jollof rice, thieboudienne' },
      { y: '1690s', place: 'Charleston', country: 'United States of America', lat: 32.78, lng: -79.93, title: 'Built on enslaved skill', text: 'South Carolina’s rice plantations rely on the knowledge of enslaved West Africans who had farmed rice for centuries.', dish: 'Hoppin’ John, Charleston red rice, gumbo' },
    ],
  },
  {
    id: 'maize', name: 'Maize', sci: 'Zea mays', color: '#e2b33b', cat: 'staples',
    intro: 'From a grass with a few hard seeds, Mexican farmers bred corn. It became the most-grown grain on Earth and the staple of much of Africa.',
    stops: [
      { y: 'c. 7000 BCE', place: 'Balsas Valley', country: 'Mexico', lat: 18.3, lng: -100.0, title: 'From teosinte to corn', text: 'About 9,000 years ago, farmers in southwest Mexico begin breeding the wild grass teosinte. Soaking corn in lime (nixtamalization) unlocks its nutrition.', dish: 'Tortillas, tamales, pozole' },
      { y: 'c. 4000 BCE', place: 'Andes', country: 'Peru', lat: -13.53, lng: -71.97, title: 'South into the Andes', text: 'Maize reaches South America and adapts to the mountains, giving giant-kernel and purple varieties.', dish: 'Chicha, choclo, chicha morada' },
      { y: 'c. 200 CE', place: 'Mississippi Valley', country: 'United States of America', lat: 38.66, lng: -90.06, from: 0, title: 'The Three Sisters', text: 'Maize reaches eastern North America and is grown with beans and squash. It feeds the great city of Cahokia around 1050.', dish: 'Succotash, cornbread, hominy' },
      { y: '1493', place: 'Seville', country: 'Spain', lat: 37.39, lng: -5.99, from: 0, title: 'To Europe', text: 'Columbus brings maize to Spain. It spreads quickly as a cheap crop for the poor.', dish: 'Talo, broa (Portuguese corn bread)' },
      { y: '1600s', place: 'Veneto', country: 'Italy', lat: 45.44, lng: 12.33, title: 'Polenta and pellagra', text: 'Northern Italian peasants live on maize porridge. Without nixtamalization, a corn-only diet causes the disease pellagra.', dish: 'Polenta' },
      { y: '1500s', place: 'Gold Coast', country: 'Ghana', lat: 5.6, lng: -0.19, from: 3, title: 'Into Africa', text: 'Portuguese traders bring maize to West Africa, where it becomes a staple and, grimly, provisions for slave ships.', dish: 'Kenkey, banku' },
      { y: '1800s to 1900s', place: 'East and Southern Africa', country: 'Kenya', lat: -1.29, lng: 36.82, title: 'Africa’s daily bread', text: 'Colonial agriculture spreads white maize across East and Southern Africa, where stiff porridge becomes the daily meal.', dish: 'Ugali, nshima, pap' },
      { y: '1500s', place: 'Yunnan', country: 'China', lat: 25.04, lng: 102.71, from: 3, title: 'Feeding the hills', text: 'Maize enters China by land and sea in the 1500s and lets farmers settle steep hills, fuelling population growth.', dish: 'Wowotou cornbread' },
    ],
  },
  {
    id: 'wheat', name: 'Wheat', sci: 'Triticum', color: '#c9a24f', cat: 'staples',
    intro: 'One of the first crops ever farmed, wheat gave the world bread, noodles, couscous and pasta, and still covers more land than any other food crop.',
    stops: [
      { y: 'c. 9500 BCE', place: 'Karacadağ', country: 'Turkey', lat: 37.91, lng: 40.24, title: 'The first farmers', text: 'In the hills of the Fertile Crescent, einkorn and emmer wheat are domesticated: the start of farming.', dish: 'Bulgur, pide' },
      { y: 'c. 5000 BCE', place: 'Nile Valley', country: 'Egypt', lat: 29.98, lng: 31.13, title: 'Leavened bread', text: 'Egyptians grow emmer along the Nile and make leavened bread and beer. Pyramid builders are paid partly in bread.', dish: 'Aish baladi' },
      { y: 'c. 7000 BCE', place: 'Mehrgarh', country: 'Pakistan', lat: 29.38, lng: 67.62, from: 0, title: 'East to the Indus', text: 'Wheat reaches the Indus region early, and becomes the base of North Indian and Pakistani flatbreads.', dish: 'Roti, chapati, paratha, naan' },
      { y: 'c. 2500 BCE', place: 'Yellow River', country: 'China', lat: 34.34, lng: 108.94, from: 0, title: 'Across the steppe', text: 'Wheat crosses Central Asia to northern China. Ground into flour under the Han, it becomes noodles and steamed buns.', dish: 'Mantou, hand-pulled noodles, dumplings' },
      { y: '30 BCE onwards', place: 'Rome', country: 'Italy', lat: 41.9, lng: 12.5, from: 1, title: 'Egypt feeds Rome', text: 'Grain ships from Alexandria feed Rome’s free bread dole. Durum wheat later gives Italy its dried pasta.', dish: 'Bread, pasta, pizza' },
      { y: '1700s to 1900s', place: 'Paris', country: 'France', lat: 48.86, lng: 2.35, title: 'A nation of bakers', text: 'Bread prices help spark the French Revolution. The long baguette appears in the early 1900s.', dish: 'Baguette, croissant' },
      { y: '1800s', place: 'Ukraine', country: 'Ukraine', lat: 50.45, lng: 30.52, from: 0, title: 'The breadbasket', text: 'The black-earth steppe becomes one of the world’s great wheat lands.', dish: 'Varenyky, paska' },
      { y: '1874', place: 'Kansas', country: 'United States of America', lat: 38.5, lng: -98.0, title: 'Turkey Red', text: 'Mennonite immigrants from the Russian Empire bring hardy Turkey Red winter wheat to Kansas, turning the Great Plains into wheat country.', dish: 'Sliced bread, pancakes' },
    ],
  },
  {
    id: 'coffee', name: 'Coffee', sci: 'Coffea arabica', color: '#6b4226', cat: 'drinks',
    intro: 'A forest shrub of Ethiopia that Sufi mystics brewed to stay awake, coffee built coffeehouse culture across the Islamic world and Europe, and plantation economies across the tropics.',
    stops: [
      { y: 'before 1400s', place: 'Kaffa', country: 'Ethiopia', lat: 7.27, lng: 36.24, title: 'Forest origins', text: 'Arabica grows wild in the forests of southwest Ethiopia. The goatherd Kaldi who noticed his dancing goats is a legend.', dish: 'Buna coffee ceremony' },
      { y: '1400s', place: 'Mocha', country: 'Yemen', lat: 13.32, lng: 43.25, title: 'The Sufi drink', text: 'Sufi monasteries in Yemen brew coffee for night prayers. The port of Mocha ships it across the Islamic world.', dish: 'Qishr, Yemeni coffee' },
      { y: '1554', place: 'Istanbul', country: 'Turkey', lat: 41.01, lng: 28.97, title: 'The coffeehouse', text: 'Istanbul’s first coffeehouses open around 1554 and become places to talk, play and argue politics. Rulers try, and fail, to ban them.', dish: 'Turkish coffee' },
      { y: '1645 to 1652', place: 'Venice and London', country: 'United Kingdom', lat: 51.5, lng: -0.12, title: 'Europe wakes up', text: 'Coffeehouses open in Venice and London. Lloyd’s of London began as a coffeehouse where ship owners met.', dish: 'Espresso later (Italy), flat white much later' },
      { y: '1670', place: 'Chikmagalur', country: 'India', lat: 13.32, lng: 75.77, from: 1, title: 'Seven smuggled beans', text: 'A Sufi saint, Baba Budan, is said to smuggle seven seeds from Yemen to India (legend). Coffee gardens follow.', dish: 'South Indian filter coffee' },
      { y: '1696', place: 'Java', country: 'Indonesia', lat: -6.2, lng: 106.85, title: 'A cup of Java', text: 'The Dutch plant coffee from Malabar on Java. It breaks the Arab monopoly and gives coffee a nickname.', dish: 'Kopi tubruk' },
      { y: '1720s to 1780s', place: 'Saint-Domingue', country: 'Haiti', lat: 18.54, lng: -72.34, title: 'Plantation coffee', text: 'A plant from the Paris botanical garden reaches the French Caribbean. By 1788 enslaved Haitians grow half the world’s coffee.', dish: 'Café noir' },
      { y: '1727', place: 'Brazil', country: 'Brazil', lat: -23.55, lng: -46.63, title: 'The giant', text: 'Seeds smuggled from French Guiana start Brazil’s coffee industry (the bouquet from the governor’s wife is legend). Brazil has led world production since the 1840s.', dish: 'Cafezinho' },
    ],
  },
  {
    id: 'tea', name: 'Tea', sci: 'Camellia sinensis', color: '#5d8a3a', cat: 'drinks',
    intro: 'Steeped in China for thousands of years, tea crossed mountains on horseback and oceans in clippers, and became the national drink of Japan, Britain, Russia, Morocco and India.',
    stops: [
      { y: 'before 1000 BCE', place: 'Yunnan', country: 'China', lat: 22.79, lng: 100.97, title: 'The tea forests', text: 'The tea plant grows wild in the mountains of Yunnan. The emperor Shennong discovering tea when a leaf fell into his water is legend.', dish: 'Pu’er tea' },
      { y: '760 CE', place: 'Hangzhou', country: 'China', lat: 30.27, lng: 120.15, title: 'The Classic of Tea', text: 'Lu Yu writes the first book on tea under the Tang dynasty. Tea becomes an art.', dish: 'Longjing green tea' },
      { y: '1191', place: 'Kyoto and Uji', country: 'Japan', lat: 34.88, lng: 135.8, title: 'Zen and matcha', text: 'The monk Eisai brings seeds and powdered tea from China. The tea ceremony grows from Zen practice.', dish: 'Matcha, sencha' },
      { y: '600s onwards', place: 'Lhasa', country: 'China', lat: 29.65, lng: 91.1, from: 0, title: 'The Tea Horse Road', text: 'Bricks of tea travel over Himalayan trails in exchange for Tibetan horses, and are churned with butter and salt.', dish: 'Po cha butter tea' },
      { y: '1638', place: 'Moscow', country: 'Russia', lat: 55.75, lng: 37.62, from: 1, title: 'By caravan', text: 'A Mongol khan sends tea to the Tsar. Camel caravans from China make tea Russia’s drink, brewed in the samovar.', dish: 'Zavarka from the samovar' },
      { y: '1610', place: 'Amsterdam', country: 'Netherlands', lat: 52.37, lng: 4.9, from: 1, title: 'By sea', text: 'The Dutch East India Company brings the first tea to Europe.', dish: 'Tea with milk, borrowed later' },
      { y: '1662', place: 'London', country: 'United Kingdom', lat: 51.5, lng: -0.12, title: 'A queen’s habit', text: 'Catherine of Braganza makes tea fashionable at the English court. Afternoon tea appears in the 1840s.', dish: 'Afternoon tea, builder’s tea' },
      { y: '1830s', place: 'Assam and Darjeeling', country: 'India', lat: 26.14, lng: 91.74, title: 'Plantations in India', text: 'Britain grows tea in Assam to break China’s monopoly, and Robert Fortune smuggles Chinese plants for Darjeeling in 1848.', dish: 'Masala chai' },
      { y: '1700s to 1850s', place: 'Marrakesh', country: 'Morocco', lat: 31.63, lng: -8.0, from: 6, title: 'Mint tea', text: 'British traders sell green tea in Morocco. Brewed with fresh mint and sugar, it becomes the sign of hospitality.', dish: 'Atay, mint tea' },
    ],
  },
  {
    id: 'sugar', name: 'Sugar cane', sci: 'Saccharum officinarum', color: '#8fb05a', cat: 'drinks',
    intro: 'A grass from New Guinea that India learned to crystallize. Europe’s craving for sugar built the Atlantic plantation system and the slave trade.',
    stops: [
      { y: 'c. 8000 BCE', place: 'New Guinea', country: 'Papua New Guinea', lat: -6.0, lng: 145.0, title: 'A grass to chew', text: 'Sugar cane is domesticated in New Guinea and chewed for its sweet juice.', dish: 'Raw cane' },
      { y: 'c. 350 CE', place: 'Ganges plain', country: 'India', lat: 25.6, lng: 85.1, title: 'Crystals', text: 'Indians learn to boil cane juice into crystals. The Sanskrit word sharkara gives us sugar, and khanda gives candy.', dish: 'Jaggery, kheer, jalebi' },
      { y: '600s', place: 'Gundeshapur', country: 'Iran', lat: 32.4, lng: 48.4, title: 'Persian refining', text: 'Persian scholars refine sugar into white loaves, used as medicine and luxury.', dish: 'Sharbat, gaz' },
      { y: '700s to 900s', place: 'Cairo', country: 'Egypt', lat: 30.04, lng: 31.24, title: 'The Arab sugar belt', text: 'The Arab conquests spread cane fields to Egypt, Sicily and Spain. Sugar sculptures decorate Cairo’s festivals.', dish: 'Halva, marzipan, sweets of al-Andalus' },
      { y: '1450s', place: 'Madeira', country: 'Portugal', lat: 32.7, lng: -16.9, title: 'The plantation model', text: 'Portugal grows sugar on Madeira and São Tomé with forced labour: the model later used in the Americas.', dish: 'Bolo de mel' },
      { y: '1530s', place: 'Pernambuco', country: 'Brazil', lat: -8.05, lng: -34.88, title: 'Brazil’s sugar mills', text: 'Brazil becomes the world’s sugar giant, worked by enslaved Africans.', dish: 'Cachaça, brigadeiro' },
      { y: '1640s', place: 'Jamaica and Barbados', country: 'Jamaica', lat: 18.1, lng: -77.3, title: 'The sugar islands', text: 'The Caribbean "sugar revolution" makes islands fortunes and kills enslaved workers in huge numbers. Molasses becomes rum.', dish: 'Rum, rum cake' },
      { y: '1700s', place: 'London', country: 'United Kingdom', lat: 51.5, lng: -0.12, title: 'Sugar in every cup', text: 'Sweetened tea makes sugar a daily need in Britain. In 1791 hundreds of thousands boycott slave-grown sugar.', dish: 'Jam, puddings, sweet tea' },
    ],
  },
  {
    id: 'cacao', name: 'Cacao', sci: 'Theobroma cacao', color: '#7a4a2e', cat: 'drinks',
    intro: 'A bitter drink for Mesoamerican rulers and gods, cacao became a sweet European luxury, a Swiss confection and a West African export crop.',
    stops: [
      { y: 'c. 3300 BCE', place: 'Upper Amazon', country: 'Ecuador', lat: -4.8, lng: -79.1, title: 'The oldest cacao', text: 'Pots of the Mayo-Chinchipe culture in Ecuador hold the oldest traces of cacao use, over 5,000 years old.', dish: 'Cacao pulp drinks' },
      { y: '600 BCE to 900 CE', place: 'Maya lowlands', country: 'Guatemala', lat: 17.22, lng: -89.62, title: 'Drink of the Maya', text: 'The Maya drink frothy, spiced chocolate and use cacao beans as money.', dish: 'Kakaw, spiced chocolate' },
      { y: '1400s', place: 'Tenochtitlan', country: 'Mexico', lat: 19.43, lng: -99.13, title: 'Aztec xocolatl', text: 'The Aztecs demand cacao in tribute. Moctezuma’s court drinks it bitter, with chili and vanilla.', dish: 'Champurrado, mole poblano' },
      { y: '1544', place: 'Madrid', country: 'Spain', lat: 40.42, lng: -3.7, title: 'Sweetened by Spain', text: 'Maya nobles visiting Prince Philip bring chocolate to the Spanish court. Spaniards add sugar and cinnamon.', dish: 'Chocolate a la taza with churros' },
      { y: '1600s', place: 'Bayonne and Paris', country: 'France', lat: 48.86, lng: 2.35, title: 'A French luxury', text: 'Chocolate drinking spreads through royal marriages; Jewish refugees from Iberia make Bayonne a chocolate town.', dish: 'Chocolat chaud, pain au chocolat' },
      { y: '1828', place: 'Amsterdam', country: 'Netherlands', lat: 52.37, lng: 4.9, title: 'Cocoa powder', text: 'Coenraad van Houten’s press separates cocoa butter, making cocoa powder and, soon, solid chocolate possible.', dish: 'Dutch cocoa, hagelslag' },
      { y: '1875', place: 'Vevey', country: 'Switzerland', lat: 46.46, lng: 6.84, title: 'Milk chocolate', text: 'Daniel Peter makes milk chocolate with Henri Nestlé’s condensed milk; in 1879 Rodolphe Lindt invents conching.', dish: 'Milk chocolate bars' },
      { y: '1879', place: 'Gold Coast', country: 'Ghana', lat: 5.6, lng: -0.19, from: 3, title: 'Africa’s cocoa belt', text: 'Tetteh Quarshie brings pods from Spanish Fernando Po to Ghana. Today West Africa grows about 70% of the world’s cacao.', dish: 'Most of the world’s chocolate' },
    ],
  },
  {
    id: 'banana', name: 'Banana', sci: 'Musa', color: '#e8cf4a', cat: 'produce',
    intro: 'First farmed in the swamps of New Guinea, the banana sailed with Austronesian voyagers and Arab traders, then became the fruit that gave us the phrase "banana republic".',
    stops: [
      { y: 'c. 5000 BCE', place: 'Kuk Swamp', country: 'Papua New Guinea', lat: -5.85, lng: 144.23, title: 'Swamp gardens', text: 'Farmers at Kuk in the New Guinea highlands grow bananas 7,000 years ago.', dish: 'Roasted plantain' },
      { y: 'c. 3000 BCE', place: 'Malay Peninsula', country: 'Malaysia', lat: 3.14, lng: 101.69, title: 'Southeast Asian hybrids', text: 'Bananas cross with wild relatives in Southeast Asia, giving the seedless fruit we know.', dish: 'Pisang goreng' },
      { y: 'c. 500 BCE', place: 'Kerala', country: 'India', lat: 10.0, lng: 76.3, title: 'In India', text: 'Bananas are long established in India; Alexander’s soldiers see them in 327 BCE.', dish: 'Banana-leaf sadya, banana chips' },
      { y: 'c. 500 CE', place: 'Great Lakes', country: 'Uganda', lat: 0.35, lng: 32.58, from: 1, title: 'Across the Indian Ocean', text: 'Austronesian sailors carry bananas to Madagascar and East Africa. The highlands of Uganda grow them as a staple.', dish: 'Matooke' },
      { y: '1400s', place: 'Canary Islands', country: 'Spain', lat: 28.1, lng: -15.4, title: 'Atlantic islands', text: 'Portuguese and Spanish sailors take bananas from West Africa to the Canaries. The African word banana goes with them.', dish: 'Plátano de Canarias' },
      { y: '1516', place: 'Hispaniola', country: 'Dominican Rep.', lat: 18.49, lng: -69.93, title: 'To the Americas', text: 'A friar brings banana plants from the Canaries to the Caribbean.', dish: 'Mangú, tostones' },
      { y: '1899', place: 'Honduras', country: 'Honduras', lat: 15.5, lng: -87.9, title: 'Banana republics', text: 'United Fruit builds plantations and political power in Central America. Disease wipes out the Gros Michel; the Cavendish replaces it in the 1950s.', dish: 'Every lunchbox banana' },
    ],
  },
  {
    id: 'spices', name: 'Pepper and spices', sci: 'Piper nigrum, nutmeg, clove', color: '#4a4a4a', cat: 'flavour',
    intro: 'Black pepper from India and nutmeg and cloves from a few tiny Indonesian islands were worth their weight in silver, and the hunt for them sent Europe’s explorers across the oceans.',
    stops: [
      { y: 'ancient', place: 'Malabar Coast', country: 'India', lat: 9.93, lng: 76.27, title: 'Black gold', text: 'Black pepper grows wild on the vines of Kerala’s Western Ghats.', dish: 'Kerala pepper chicken, rasam' },
      { y: 'c. 1213 BCE', place: 'Alexandria', country: 'Egypt', lat: 31.2, lng: 29.92, title: 'Pepper in a pharaoh', text: 'Peppercorns are found in the nostrils of Ramesses II’s mummy. Later, Alexandria becomes the spice gateway to the Mediterranean.', dish: 'Dukkah' },
      { y: '30 BCE to 400 CE', place: 'Rome', country: 'Italy', lat: 41.9, lng: 12.5, title: 'Rome’s pepper habit', text: 'Using the monsoon winds, Roman ships sail to India for pepper. In 408 the Goth Alaric demands 3,000 pounds of pepper as ransom.', dish: 'Cacio e pepe' },
      { y: 'c. 1700 BCE', place: 'Banda and Maluku', country: 'Indonesia', lat: -4.53, lng: 129.9, from: null, title: 'The Spice Islands', text: 'Nutmeg and cloves grow only on a few islands of Maluku; cloves reach Syria by 1700 BCE.', dish: 'Rendang, kretek cigarettes' },
      { y: '1300s to 1400s', place: 'Venice', country: 'Italy', lat: 45.44, lng: 12.33, from: 1, title: 'Middlemen', text: 'Venice buys spices in Alexandria and sells them across Europe at enormous prices.', dish: 'Pan pepato, gingerbread' },
      { y: '1498', place: 'Lisbon', country: 'Portugal', lat: 38.72, lng: -9.14, from: 0, title: 'Around Africa', text: 'Vasco da Gama reaches Calicut and returns with pepper, cutting out Venice.', dish: 'Piri-piri, Portuguese spice cakes' },
      { y: '1621', place: 'Amsterdam', country: 'Netherlands', lat: 52.37, lng: 4.9, from: 3, title: 'A violent monopoly', text: 'The Dutch East India Company conquers the Banda Islands, killing most of their people. In 1667 England trades the nutmeg island of Run for Manhattan.', dish: 'Speculaas, stamppot with nutmeg' },
    ],
  },
  {
    id: 'citrus', name: 'Citrus', sci: 'Citrus', color: '#f29b1d', cat: 'produce',
    intro: 'Born in the foothills of the Himalayas, oranges and lemons travelled with Persian, Arab and Portuguese traders, cured sailors of scurvy, and filled Florida and Brazil with groves.',
    stops: [
      { y: 'ancient', place: 'Southeast Himalayas', country: 'China', lat: 25.0, lng: 99.0, title: 'The citrus cradle', text: 'Citrons, mandarins and pomelos, the ancestors of all citrus, evolve in the foothills between Assam, Myanmar and Yunnan.', dish: 'Pomelo salad' },
      { y: '2000 BCE onwards', place: 'Southern China', country: 'China', lat: 23.13, lng: 113.26, title: 'Sweet oranges', text: 'Chinese growers cross mandarin and pomelo into the sweet orange.', dish: 'Mandarins at Chinese New Year, orange chicken' },
      { y: 'c. 300 BCE', place: 'Levant', country: 'Israel', lat: 31.77, lng: 35.21, from: 0, title: 'The citron', text: 'The citron, the "Persian apple", reaches the Mediterranean; it is used in the Jewish festival of Sukkot.', dish: 'Etrog, preserved lemons later' },
      { y: '900s to 1100s', place: 'Seville', country: 'Spain', lat: 37.39, lng: -5.99, title: 'Bitter orange and lemon', text: 'Arab farmers plant bitter oranges and lemons in al-Andalus. The words orange and lemon come via Arabic and Persian.', dish: 'Seville orange marmalade' },
      { y: '1747', place: 'Royal Navy', country: 'United Kingdom', lat: 50.8, lng: -1.09, title: 'Against scurvy', text: 'James Lind tests citrus on scurvy-stricken sailors. British sailors get lemon, then lime, juice and the nickname "limeys".', dish: 'Lemon curd' },
      { y: '1500s', place: 'Lisbon', country: 'Portugal', lat: 38.72, lng: -9.14, from: 1, title: 'The Portuguese orange', text: 'Portuguese traders bring sweet oranges from China. In Greek, Turkish and Arabic, the orange is still called a "Portugal".', dish: 'Pastel de laranja' },
      { y: '1560s', place: 'Florida', country: 'United States of America', lat: 28.0, lng: -81.7, from: 3, title: 'Orange groves', text: 'Spanish settlers plant oranges at St Augustine. Frozen concentrate in the 1940s makes orange juice a breakfast fixture.', dish: 'Orange juice, key lime pie' },
      { y: '1500s to today', place: 'São Paulo', country: 'Brazil', lat: -23.55, lng: -46.63, from: 5, title: 'The biggest grove', text: 'Portuguese settlers bring oranges to Brazil, now the world’s biggest orange grower.', dish: 'Feijoada with orange slices' },
    ],
  },
  {
    id: 'soy', name: 'Soybean', sci: 'Glycine max', color: '#b9a96a', cat: 'staples',
    intro: 'A humble Chinese bean that became tofu, soy sauce, miso and tempeh, and now feeds much of the world’s livestock from fields in the American Midwest and Brazil.',
    stops: [
      { y: 'c. 5000 BCE', place: 'Northeast China', country: 'China', lat: 45.75, lng: 126.65, title: 'Domestication', text: 'Wild soybeans are tamed in northern China several thousand years ago.', dish: 'Soy milk, doujiang' },
      { y: 'c. 160 BCE', place: 'Huainan', country: 'China', lat: 32.63, lng: 117.0, title: 'Tofu', text: 'Legend credits Prince Liu An of Huainan with inventing tofu. Fermented soy sauce and pastes appear in the same era.', dish: 'Mapo tofu, soy sauce' },
      { y: 'c. 0 to 600 CE', place: 'Korea', country: 'South Korea', lat: 37.57, lng: 126.98, from: 0, title: 'Fermented pastes', text: 'Koreans ferment soybeans into blocks for doenjang paste and ganjang sauce.', dish: 'Doenjang jjigae' },
      { y: '600s to 1600s', place: 'Noda', country: 'Japan', lat: 35.95, lng: 139.87, title: 'Miso and shoyu', text: 'Buddhist monks bring soy foods to Japan. The Noda brewers of the 1600s become Kikkoman.', dish: 'Miso soup, natto, shoyu' },
      { y: '1600s to 1700s', place: 'Java', country: 'Indonesia', lat: -7.8, lng: 110.36, from: 1, title: 'Tempeh', text: 'Javanese cooks ferment soybeans with a mould into cakes of tempeh.', dish: 'Tempeh goreng, tahu' },
      { y: '1765', place: 'Georgia, then the Midwest', country: 'United States of America', lat: 40.0, lng: -89.0, from: 0, title: 'An American crop', text: 'A sailor plants Chinese soybeans in Georgia in 1765. In the 20th century they become a giant Midwest crop for oil and feed.', dish: 'Soybean oil, tofu burgers' },
      { y: '1970s', place: 'Mato Grosso', country: 'Brazil', lat: -12.6, lng: -55.7, title: 'The Brazilian boom', text: 'New varieties let soy grow in the tropical Cerrado. Brazil is now the largest grower, much of it for animal feed.', dish: 'The chicken and pork it feeds' },
    ],
  },
  {
    id: 'cassava', name: 'Cassava', sci: 'Manihot esculenta', color: '#c7a87a', cat: 'staples',
    intro: 'A poisonous Amazonian root that Indigenous cooks learned to make safe, cassava crossed the Atlantic to become a staple for hundreds of millions in Africa and Asia.',
    stops: [
      { y: 'c. 8000 BCE', place: 'Southwest Amazon', country: 'Brazil', lat: -10.9, lng: -61.9, title: 'Taming a toxic root', text: 'Amazonian farmers domesticate cassava and learn to grate, soak and press out its cyanide.', dish: 'Farinha, tapioca crepes' },
      { y: 'before 1492', place: 'Caribbean', country: 'Dominican Rep.', lat: 18.49, lng: -69.93, title: 'Taíno bread', text: 'The Taíno bake flat breads of cassava flour that keep for months, and supply Spanish ships.', dish: 'Casabe' },
      { y: '1550s', place: 'Kingdom of Kongo', country: 'Angola', lat: -6.27, lng: 14.24, from: 0, title: 'Across to Africa', text: 'Portuguese ships bring cassava to the Kongo coast. It thrives in poor soil and drought.', dish: 'Funge, chikwangue' },
      { y: '1700s to 1800s', place: 'Nigeria', country: 'Nigeria', lat: 6.52, lng: 3.38, title: 'Africa’s staple', text: 'Cassava spreads through West Africa; Nigeria is now the largest grower in the world.', dish: 'Garri, eba, fufu' },
      { y: '1880s', place: 'Travancore', country: 'India', lat: 8.52, lng: 76.94, from: 0, title: 'A famine crop', text: 'A king of Travancore promotes cassava, brought by the Portuguese, against famine. Kerala loves it still.', dish: 'Kappa and fish curry' },
      { y: '1800s to today', place: 'Thailand', country: 'Thailand', lat: 13.75, lng: 100.5, from: 0, title: 'Tapioca', text: 'Cassava becomes a big crop in Southeast Asia. Thailand is the top exporter of tapioca starch.', dish: 'Tapioca pudding' },
      { y: '1980s', place: 'Taichung', country: 'Taiwan', lat: 24.15, lng: 120.67, title: 'Bubble tea', text: 'Taiwanese tea shops drop chewy tapioca pearls into milk tea, a drink that goes global.', dish: 'Bubble tea' },
    ],
  },
  {
    id: 'peanut', name: 'Peanut', sci: 'Arachis hypogaea', color: '#b7834f', cat: 'produce',
    intro: 'An Andean legume that buries its own pods, the peanut became the sauce of West Africa and Southeast Asia and the butter of America.',
    stops: [
      { y: 'c. 6000 BCE', place: 'Southern Bolivia', country: 'Bolivia', lat: -21.53, lng: -64.73, title: 'Origins', text: 'The peanut is domesticated in the foothills of southern Bolivia and northwest Argentina.', dish: 'Sopa de maní' },
      { y: '100 to 700 CE', place: 'Moche', country: 'Peru', lat: -6.77, lng: -79.84, title: 'Gold peanuts', text: 'The Moche bury their lords with necklaces of gold and silver peanuts.', dish: 'Ají de gallina with peanuts' },
      { y: '1500s', place: 'Senegambia', country: 'Senegal', lat: 14.69, lng: -17.44, title: 'Groundnut stew', text: 'Portuguese traders carry peanuts from Brazil to West Africa, where they become central to stews. Senegal exports them by the 1800s.', dish: 'Mafé, groundnut soup' },
      { y: '1500s', place: 'Fujian', country: 'China', lat: 26.07, lng: 119.3, from: 1, title: 'Via Manila', text: 'Peanuts reach China through the Manila galleons and Portuguese trade.', dish: 'Kung pao chicken, peanut brittle' },
      { y: '1600s', place: 'Java', country: 'Indonesia', lat: -6.2, lng: 106.85, from: 1, title: 'Satay sauce', text: 'Peanuts become the base of Indonesian and Malay sauces.', dish: 'Satay, gado-gado' },
      { y: '1700s to 1900s', place: 'American South', country: 'United States of America', lat: 32.43, lng: -85.71, from: 2, title: 'Goober peas', text: 'Enslaved Africans bring peanut cooking to America (goober comes from the Kikongo nguba). George Washington Carver promotes the crop in the 1900s.', dish: 'Peanut butter, boiled peanuts' },
    ],
  },
  {
    id: 'vanilla', name: 'Vanilla', sci: 'Vanilla planifolia', color: '#8a6d3b', cat: 'flavour',
    intro: 'An orchid that only a Mexican bee could pollinate, vanilla left Mexico but would not fruit anywhere else until a 12-year-old enslaved boy on Réunion found how to pollinate it by hand.',
    stops: [
      { y: 'before 1400s', place: 'Papantla', country: 'Mexico', lat: 20.45, lng: -97.32, title: 'The Totonac orchid', text: 'The Totonac people of Veracruz cultivate the vanilla orchid and cure its pods.', dish: 'Vanilla in chocolate drinks' },
      { y: '1400s', place: 'Tenochtitlan', country: 'Mexico', lat: 19.43, lng: -99.13, title: 'Aztec tribute', text: 'The Aztecs conquer the Totonac and take vanilla, tlilxochitl, as tribute to flavour chocolate.', dish: 'Xocolatl' },
      { y: '1500s', place: 'Madrid', country: 'Spain', lat: 40.42, lng: -3.7, title: 'With chocolate to Europe', text: 'Spain imports vanilla to flavour chocolate. Plants taken abroad flower but never fruit.', dish: 'Chocolate drinks' },
      { y: '1789', place: 'Paris', country: 'France', lat: 48.86, lng: 2.35, title: 'Vanilla on its own', text: 'France takes up vanilla as a flavour in itself. Thomas Jefferson brings a vanilla ice cream recipe home from Paris.', dish: 'Crème anglaise, vanilla ice cream' },
      { y: '1841', place: 'Réunion', country: null, lat: -21.11, lng: 55.53, title: 'Edmond’s gesture', text: 'Edmond Albius, a 12-year-old enslaved boy, invents the quick hand-pollination method still used on every vanilla farm.', dish: 'Bourbon vanilla' },
      { y: '1880s to today', place: 'Sambava', country: 'Madagascar', lat: -14.27, lng: 50.17, title: 'The vanilla coast', text: 'Growers from Réunion bring the method to Madagascar, which now grows most of the world’s vanilla.', dish: 'Every vanilla pod you buy' },
    ],
  },
  {
    id: 'noodles', name: 'Noodles and pasta', sci: 'wheat and millet doughs', color: '#e0b84f', cat: 'staples',
    intro: 'The oldest noodles ever found are 4,000 years old and Chinese. Noodles and pasta took separate roads through Central Asia and the Arab world, and Marco Polo did not bring pasta to Italy.',
    stops: [
      { y: 'c. 2000 BCE', place: 'Lajia', country: 'China', lat: 35.85, lng: 102.85, title: 'The oldest noodles', text: 'A bowl of millet noodles, sealed by a flood 4,000 years ago, is found at Lajia in 2005.', dish: 'Millet noodles' },
      { y: 'Han dynasty', place: 'Lanzhou', country: 'China', lat: 36.06, lng: 103.83, title: 'Wheat noodles', text: 'Wheat flour from the Silk Road makes pulled, cut and rolled noodles part of Chinese life.', dish: 'Lanzhou beef noodles, biang biang' },
      { y: '1910', place: 'Tokyo', country: 'Japan', lat: 35.68, lng: 139.69, title: 'Ramen', text: 'Japan has udon and soba from earlier eras. Ramen begins with Chinese cooks in Tokyo in 1910; instant noodles in Osaka in 1958.', dish: 'Ramen, udon, soba' },
      { y: '1200s', place: 'Kashgar', country: 'China', lat: 39.47, lng: 75.99, from: 1, title: 'Silk Road noodles', text: 'Uyghur and Central Asian cooks hand-pull laghman, and Persians make reshteh.', dish: 'Laghman, ash reshteh' },
      { y: '1154', place: 'Sicily', country: 'Italy', lat: 38.12, lng: 13.36, title: 'Dried pasta', text: 'The Arab geographer al-Idrisi describes dried pasta, itriyya, made in Sicily and exported. Marco Polo returned in 1295, long after.', dish: 'Pasta alla Norma' },
      { y: '1600s', place: 'Naples', country: 'Italy', lat: 40.85, lng: 14.27, title: 'Macaroni eaters', text: 'Neapolitans eat macaroni in the street with their hands; in the 1800s it meets tomato sauce.', dish: 'Spaghetti al pomodoro' },
      { y: '1880s to 1920s', place: 'New York', country: 'United States of America', lat: 40.71, lng: -74.0, title: 'Italian America', text: 'Italian immigrants turn pasta into an American staple.', dish: 'Spaghetti and meatballs, mac and cheese' },
      { y: 'early 1900s', place: 'Hanoi', country: 'Vietnam', lat: 21.03, lng: 105.85, from: 1, title: 'Rice noodles', text: 'Rice noodle soups evolve in northern Vietnam into pho.', dish: 'Pho, pad thai' },
    ],
  },
  {
    id: 'onion', name: 'Onion and garlic', sci: 'Allium cepa, Allium sativum', color: '#a5577b', cat: 'flavour',
    intro: 'From the mountains of Central Asia, onion and garlic became the start of almost every savoury dish on Earth, from Babylonian stews to Korean kimchi.',
    stops: [
      { y: 'ancient', place: 'Tian Shan', country: 'Kyrgyzstan', lat: 41.5, lng: 75.0, title: 'Wild alliums', text: 'Garlic’s wild ancestors grow in the mountains of Central Asia, near the onion’s.', dish: 'Plov with garlic heads' },
      { y: 'c. 1750 BCE', place: 'Babylon', country: 'Iraq', lat: 32.54, lng: 44.42, title: 'The oldest recipes', text: 'Babylonian clay tablets, the oldest known recipes, call for onion, leek and garlic in almost every stew.', dish: 'Lamb stews' },
      { y: 'c. 2500 BCE', place: 'Giza', country: 'Egypt', lat: 29.98, lng: 31.13, title: 'Pyramid rations', text: 'Herodotus writes that pyramid builders ate radishes, onions and garlic. Garlic bulbs lie in Tutankhamun’s tomb.', dish: 'Koshari with crispy onions' },
      { y: '500 BCE to 400 CE', place: 'Rome', country: 'Italy', lat: 41.9, lng: 12.5, title: 'Soldiers’ food', text: 'Greek athletes and Roman soldiers eat garlic for strength; the Romans carry it across their empire.', dish: 'Aglio e olio' },
      { y: '1200s onwards', place: 'Provence', country: 'France', lat: 43.3, lng: 5.37, title: 'The French base', text: 'Onion becomes the start of French sauces and soups; Provence lives on garlic.', dish: 'Aïoli, onion soup' },
      { y: 'c. 2000 BCE', place: 'Shandong', country: 'China', lat: 35.07, lng: 116.31, from: 0, title: 'East to China', text: 'Garlic reaches China early. Today China grows about three-quarters of the world’s garlic.', dish: 'Garlic stir-fries, black garlic' },
      { y: 'ancient', place: 'Korea', country: 'South Korea', lat: 37.57, lng: 126.98, title: 'The bear who ate garlic', text: 'Korea’s founding myth tells of a bear that became a woman by living on garlic and mugwort (legend). Koreans eat more garlic than anyone.', dish: 'Kimchi, bulgogi' },
    ],
  },
  {
    id: 'apple', name: 'Apple', sci: 'Malus domestica', color: '#c0392b', cat: 'produce',
    intro: 'The apple comes from the wild forests of Kazakhstan. Silk Road travellers carried it west, Romans grafted it, and settlers spread it from Ohio to New Zealand.',
    stops: [
      { y: 'ancient', place: 'Tian Shan forests', country: 'Kazakhstan', lat: 43.24, lng: 76.95, title: 'Father of apples', text: 'Wild apple forests grow above Almaty, whose old name, Alma-Ata, is linked to the word for apple.', dish: 'Wild apples' },
      { y: 'c. 1000 BCE onwards', place: 'Samarkand', country: 'Uzbekistan', lat: 39.65, lng: 66.96, title: 'The Silk Road', text: 'Travellers and horses carry and drop apple seeds along caravan routes, crossing them with wild crabapples.', dish: 'Dried apples' },
      { y: '300 BCE onwards', place: 'Rome', country: 'Italy', lat: 41.9, lng: 12.5, title: 'The art of grafting', text: 'Greeks and Romans graft their best trees; Pliny names over twenty varieties. Rome plants orchards across Europe.', dish: 'Apples with honey' },
      { y: '1381', place: 'England', country: 'United Kingdom', lat: 51.5, lng: -0.12, title: 'Apple pie', text: 'An English recipe from 1381 gives the first known apple pie, with figs, raisins and saffron.', dish: 'Apple crumble, cider' },
      { y: '1000s onwards', place: 'Normandy', country: 'France', lat: 49.18, lng: -0.37, from: 2, title: 'Cider country', text: 'Normandy becomes famous for cider and apple brandy.', dish: 'Calvados, tarte tatin' },
      { y: '1800s', place: 'Ohio', country: 'United States of America', lat: 40.4, lng: -82.5, from: 3, title: 'Johnny Appleseed', text: 'John Chapman plants nurseries across the Midwest, mostly of cider apples.', dish: 'Apple pie, apple butter' },
      { y: '1868', place: 'Sydney', country: 'Australia', lat: -33.87, lng: 151.21, from: 3, title: 'Granny Smith', text: 'Maria Ann Smith finds a green seedling in her orchard near Sydney.', dish: 'Granny Smith apples' },
      { y: '1939 to 1962', place: 'Aomori', country: 'Japan', lat: 40.65, lng: 140.59, from: 5, title: 'Fuji', text: 'Japanese breeders cross two American varieties into the Fuji, now the most grown apple in China, which grows half the world’s apples.', dish: 'Fuji apples' },
    ],
  },
  {
    id: 'chicken', name: 'Chicken', sci: 'Gallus gallus domesticus', color: '#c98a3c', cat: 'animals',
    intro: 'Tamed from the red junglefowl of Southeast Asia in rice fields, the chicken was first kept for fighting and ritual, and is now the most common bird on the planet.',
    stops: [
      { y: 'c. 1500 BCE', place: 'Central Thailand', country: 'Thailand', lat: 15.23, lng: 102.27, title: 'Rice-field birds', text: 'Red junglefowl drawn to rice and millet fields are domesticated in mainland Southeast Asia.', dish: 'Gai yang, khao man gai' },
      { y: 'c. 1000 BCE', place: 'Indian subcontinent', country: 'India', lat: 28.61, lng: 77.21, title: 'Cockfights and curry', text: 'Chickens spread to South Asia, first prized for fighting.', dish: 'Butter chicken (1950s Delhi), tandoori chicken' },
      { y: 'c. 1450 BCE', place: 'Egypt', country: 'Egypt', lat: 29.98, lng: 31.13, title: 'The bird that lays daily', text: 'Egyptian records of Thutmose III describe a marvellous bird that "gives birth every day".', dish: 'Molokhia with chicken' },
      { y: '500 BCE onwards', place: 'Rome', country: 'Italy', lat: 41.9, lng: 12.5, title: 'Roman hens', text: 'Romans breed chickens for eggs and meat and spread them across Europe.', dish: 'Pollo alla cacciatora, coq au vin' },
      { y: 'c. 1000 BCE onwards', place: 'Pacific islands', country: 'Fiji', lat: -17.7, lng: 178.06, from: 0, title: 'Across the Pacific', text: 'Austronesian voyagers carry chickens across the Pacific in their canoes.', dish: 'Chicken in lovo earth ovens' },
      { y: 'first millennium CE', place: 'West Africa', country: 'Senegal', lat: 14.69, lng: -17.44, from: 2, title: 'Into Africa', text: 'Chickens cross the Sahara and spread through Africa.', dish: 'Chicken yassa, doro wat, jollof with chicken' },
      { y: '1700s to 1800s', place: 'American South', country: 'United States of America', lat: 33.75, lng: -84.39, title: 'Fried chicken', text: 'Enslaved West African cooks combine African seasoning with Scottish deep-frying.', dish: 'Fried chicken, chicken and waffles' },
    ],
  },
  {
    id: 'pineapple', name: 'Pineapple', sci: 'Ananas comosus', color: '#d9a62b', cat: 'produce',
    intro: 'A South American fruit so rare in Europe that people rented one for a party, the pineapple went on to become Hawaii’s symbol and the topping of a Canadian pizza.',
    stops: [
      { y: 'ancient', place: 'Paraná basin', country: 'Paraguay', lat: -25.26, lng: -57.58, title: 'Origin', text: 'Pineapples are domesticated in the lowlands of southern Brazil and Paraguay.', dish: 'Fresh ananá' },
      { y: '1493', place: 'Guadeloupe', country: null, lat: 16.25, lng: -61.58, title: 'Columbus tastes one', text: 'On his second voyage Columbus finds pineapples, already grown across the Caribbean.', dish: 'Piña drinks' },
      { y: '1600s to 1700s', place: 'Britain', country: 'United Kingdom', lat: 51.5, lng: -0.12, title: 'A status symbol', text: 'Grown in heated hothouses, a pineapple costs a fortune and is rented to show off at dinners.', dish: 'Pineapple as table decoration' },
      { y: '1500s', place: 'Philippines', country: 'Philippines', lat: 14.6, lng: 120.98, from: 0, title: 'Piña cloth', text: 'Spanish galleons bring pineapples to the Philippines, where its leaf fibre is woven into fine cloth.', dish: 'Pininyahang manok' },
      { y: '1901', place: 'Hawaii', country: 'United States of America', lat: 21.3, lng: -157.86, title: 'Canned pineapple', text: 'James Dole’s cannery makes Hawaii the pineapple capital of the world.', dish: 'Pineapple upside-down cake' },
      { y: '1962', place: 'Chatham, Ontario', country: 'Canada', lat: 42.4, lng: -82.19, title: 'Hawaiian pizza', text: 'Greek-Canadian cook Sam Panopoulos puts canned pineapple on pizza.', dish: 'Hawaiian pizza' },
      { y: '1600s to today', place: 'Taiwan and Thailand', country: 'Taiwan', lat: 24.15, lng: 120.67, from: 3, title: 'Asian pineapple', text: 'Pineapples become a big crop in Southeast and East Asia.', dish: 'Taiwanese pineapple cake, Thai pineapple fried rice' },
    ],
  },
  {
    id: 'avocado', name: 'Avocado', sci: 'Persea americana', color: '#5a7d2a', cat: 'produce',
    intro: 'Eaten in Mexico for 10,000 years, the avocado was a curiosity elsewhere until California farmers and a postman named Hass made it a global craze.',
    stops: [
      { y: 'c. 8000 BCE', place: 'Puebla', country: 'Mexico', lat: 18.46, lng: -97.39, title: 'Ahuacatl', text: 'People in central Mexico eat and then grow avocados. The Aztecs mash them into ahuacamolli.', dish: 'Guacamole' },
      { y: '1400s', place: 'Andes', country: 'Peru', lat: -12.05, lng: -77.04, title: 'Palta', text: 'Avocados reach the Inca world, where they are called palta.', dish: 'Palta rellena, causa' },
      { y: '1519', place: 'Spain', country: 'Spain', lat: 37.39, lng: -5.99, title: 'Described in Europe', text: 'A Spanish geographer describes the avocado, but it stays a rarity in Europe for centuries.', dish: 'Avocado in salads' },
      { y: '1935', place: 'La Habra Heights', country: 'United States of America', lat: 34.05, lng: -118.24, from: 0, title: 'The Hass', text: 'Postman Rudolph Hass patents a seedling from his California yard; almost all avocados sold today are Hass.', dish: 'California roll (1970s Los Angeles)' },
      { y: '1920s to 1930s', place: 'Israel', country: 'Israel', lat: 32.08, lng: 34.78, title: 'Orchards for export', text: 'Israeli growers plant avocados and sell them to Europe.', dish: 'Avocado on bread' },
      { y: '1800s', place: 'Brazil', country: 'Brazil', lat: -23.55, lng: -46.63, from: 0, title: 'Sweet avocado', text: 'Brazilians eat avocado as a dessert, blended with milk and sugar.', dish: 'Vitamina de abacate' },
      { y: '1993', place: 'Sydney', country: 'Australia', lat: -33.87, lng: 151.21, from: 3, title: 'Avocado toast', text: 'Sydney cafes popularise smashed avocado on toast, a global brunch dish by the 2010s.', dish: 'Avocado toast' },
    ],
  },
  {
    id: 'eggplant', name: 'Eggplant', sci: 'Solanum melongena', color: '#5b3a6b', cat: 'produce',
    intro: 'An Asian nightshade that Arab cooks adored, the eggplant travelled from India to Persia, Andalusia, Sicily and the Ottoman court.',
    stops: [
      { y: 'ancient', place: 'Northeast India', country: 'India', lat: 26.0, lng: 92.0, title: 'Brinjal', text: 'Eggplant is domesticated in South and Southeast Asia from a bitter wild plant.', dish: 'Baingan bharta' },
      { y: '59 BCE', place: 'Sichuan', country: 'China', lat: 30.66, lng: 104.06, title: 'Early Chinese record', text: 'A Chinese contract from 59 BCE mentions planting eggplant; breeders later make it less bitter.', dish: 'Fish-fragrant eggplant' },
      { y: '700s to 900s', place: 'Baghdad', country: 'Iraq', lat: 33.31, lng: 44.36, from: 0, title: 'Badinjan', text: 'Persian and Arab cooks of the Abbasid court write dozens of eggplant recipes.', dish: 'Baba ghanoush, maqluba' },
      { y: '1500s to 1600s', place: 'Istanbul', country: 'Turkey', lat: 41.01, lng: 28.97, title: 'The Ottoman favourite', text: 'Ottoman cooks make eggplant the queen of vegetables.', dish: 'İmam bayıldı, karnıyarık' },
      { y: '900s', place: 'Córdoba', country: 'Spain', lat: 37.88, lng: -4.78, from: 2, title: 'Al-Andalus', text: 'Arabs bring berenjena to Spain.', dish: 'Berenjenas con miel' },
      { y: '1200s', place: 'Sicily', country: 'Italy', lat: 38.12, lng: 13.36, from: 2, title: 'Melanzane', text: 'Arab Sicily grows eggplant; Italians call it melanzana, half-joking that it means "mad apple".', dish: 'Parmigiana di melanzane, caponata' },
      { y: '1920s', place: 'Athens', country: 'Greece', lat: 37.98, lng: 23.73, from: 3, title: 'Moussaka', text: 'Chef Nikolaos Tselementes gives moussaka its béchamel top.', dish: 'Moussaka' },
    ],
  },
  {
    id: 'mango', name: 'Mango', sci: 'Mangifera indica', color: '#f0a030', cat: 'produce',
    intro: 'India’s royal fruit for four thousand years, the mango travelled with Buddhist monks, Persian traders, Portuguese ships and Manila galleons.',
    stops: [
      { y: 'c. 2000 BCE', place: 'Northeast India', country: 'India', lat: 25.5, lng: 91.4, title: 'Origin', text: 'Mangoes are domesticated in northeast India and Myanmar. A mango grove given to the Buddha is a legend.', dish: 'Raw mango pickle' },
      { y: '1500s', place: 'Darbhanga', country: 'India', lat: 26.15, lng: 85.9, title: 'The Mughal orchard', text: 'Emperor Akbar plants an orchard of 100,000 mango trees.', dish: 'Aam panna, mango lassi' },
      { y: '400s to 500s', place: 'Siam', country: 'Thailand', lat: 13.75, lng: 100.5, from: 0, title: 'With the monks', text: 'Buddhist monks carry mangoes to Southeast Asia.', dish: 'Mango sticky rice' },
      { y: '900s', place: 'Swahili coast', country: 'Kenya', lat: -4.04, lng: 39.67, from: 0, title: 'East Africa', text: 'Persian and Arab traders plant mangoes along the East African coast.', dish: 'Mango achari' },
      { y: '1500s', place: 'Goa', country: 'India', lat: 15.49, lng: 73.82, from: 1, title: 'The Alphonso', text: 'Portuguese Jesuits graft mangoes in Goa; the Alphonso is named after Afonso de Albuquerque.', dish: 'Aamras' },
      { y: '1700s', place: 'Bahia', country: 'Brazil', lat: -12.97, lng: -38.5, title: 'To Brazil', text: 'Portuguese ships carry the mango from Goa to Brazil.', dish: 'Mango juice and sorbets' },
      { y: '1700s', place: 'Acapulco', country: 'Mexico', lat: 16.85, lng: -99.88, from: 2, title: 'Mango con chile', text: 'Manila galleons bring Philippine mangoes to Mexico.', dish: 'Mango with chili and lime' },
    ],
  },
  {
    id: 'coconut', name: 'Coconut', sci: 'Cocos nucifera', color: '#8b6b4a', cat: 'produce',
    intro: 'Tamed twice, in the Pacific and in the Indian Ocean, the coconut sailed with Austronesian voyagers and Portuguese ships to become the milk and oil of tropical cooking.',
    stops: [
      { y: 'ancient', place: 'Philippines and Indonesia', country: 'Philippines', lat: 7.5, lng: 125.0, title: 'The Pacific coconut', text: 'Islanders of Southeast Asia domesticate the coconut, selecting for sweet water.', dish: 'Buko pie, ginataan' },
      { y: 'ancient', place: 'South India and Sri Lanka', country: 'Sri Lanka', lat: 7.0, lng: 80.7, from: null, title: 'The Indian Ocean coconut', text: 'A second line of coconuts is cultivated around southern India and Sri Lanka.', dish: 'Pol sambol, hoppers' },
      { y: 'c. 500 CE', place: 'Madagascar and Zanzibar', country: 'Tanzania', lat: -6.16, lng: 39.2, from: 0, title: 'Austronesian voyages west', text: 'Sailors from Indonesia settle Madagascar, bringing Pacific coconuts to East Africa.', dish: 'Swahili coconut curries, mandazi' },
      { y: '1000 BCE onwards', place: 'Polynesia', country: null, lat: -17.65, lng: -149.43, from: 0, title: 'Austronesian voyages east', text: 'Coconuts give voyagers food, water and rope across the Pacific.', dish: 'Poisson cru' },
      { y: 'before 1492', place: 'Pacific Panama', country: 'Panama', lat: 8.5, lng: -80.0, title: 'Across the Pacific', text: 'Coconuts of Pacific type reach the Pacific coast of the Americas before Columbus.', dish: 'Arroz con coco' },
      { y: 'ancient', place: 'Kerala', country: 'India', lat: 9.93, lng: 76.27, from: 1, title: 'Land of coconuts', text: 'Kerala’s name is often linked to kera, coconut. Its cooking runs on coconut oil and milk.', dish: 'Avial, appam with stew' },
      { y: '1500s to 1954', place: 'Puerto Rico', country: 'Puerto Rico', lat: 18.47, lng: -66.1, title: 'To the Caribbean', text: 'Portuguese and Spanish ships plant Indian Ocean coconuts in the Atlantic. In 1954 a San Juan bartender mixes the piña colada.', dish: 'Piña colada, tembleque' },
      { y: 'ancient', place: 'Thailand', country: 'Thailand', lat: 13.75, lng: 100.5, from: 0, title: 'Coconut curries', text: 'Coconut milk becomes the body of Thai curries and soups.', dish: 'Tom kha gai, green curry' },
    ],
  },
  {
    id: 'olive', name: 'Olive', sci: 'Olea europaea', color: '#6f7a3a', cat: 'produce',
    intro: 'Domesticated in the Levant, olive oil lit lamps, anointed kings and filled the amphorae of Greek and Roman trade. Spain now presses almost half the world’s oil.',
    stops: [
      { y: 'c. 5000 BCE', place: 'Galilee', country: 'Israel', lat: 32.8, lng: 35.0, title: 'The first presses', text: 'Villagers on the Levant coast press oil 7,000 years ago.', dish: 'Za’atar and oil, labneh' },
      { y: 'c. 2000 BCE', place: 'Crete', country: 'Greece', lat: 35.3, lng: 25.16, title: 'Minoan oil', text: 'The palace of Knossos stores oil in giant jars and trades it across the sea.', dish: 'Dakos' },
      { y: '500s BCE', place: 'Athens', country: 'Greece', lat: 37.98, lng: 23.73, title: 'Athena’s tree', text: 'Athena giving the olive to Athens is myth; winners of the Panathenaic games receive jars of oil.', dish: 'Horiatiki salad' },
      { y: '100s CE', place: 'Rome', country: 'Italy', lat: 41.9, lng: 12.5, title: 'A hill of jars', text: 'Rome’s Monte Testaccio is made of the shards of millions of oil amphorae, many from Spain.', dish: 'Bruschetta' },
      { y: '700s onwards', place: 'Andalusia', country: 'Spain', lat: 37.77, lng: -3.79, title: 'Az-zayt', text: 'Roman then Moorish Spain grows olives; Spanish aceite comes from Arabic az-zayt.', dish: 'Tapas with olives, salmorejo' },
      { y: '800s BCE', place: 'Carthage', country: 'Tunisia', lat: 36.85, lng: 10.32, from: 0, title: 'Phoenician sailors', text: 'Phoenicians plant olives across North Africa. Tunisia is still a giant grower.', dish: 'Tunisian salads, shakshouka' },
      { y: '1769', place: 'California missions', country: 'United States of America', lat: 32.72, lng: -117.16, from: 4, title: 'The Mission olive', text: 'Franciscan missionaries plant olives in California.', dish: 'Californian olive oil' },
    ],
  },
  {
    id: 'sorghum', name: 'Sorghum and millet', sci: 'Sorghum bicolor, Pennisetum, Panicum', color: '#a2593a', cat: 'staples',
    intro: 'Drought-proof grains tamed in Africa and northern China, sorghum and millets fed early civilizations and still feed hundreds of millions in the Sahel and India.',
    stops: [
      { y: 'c. 3000 BCE', place: 'Eastern Sudan', country: 'Sudan', lat: 15.45, lng: 36.4, title: 'Sorghum', text: 'Sorghum is domesticated in the eastern Sahel.', dish: 'Kisra flatbread' },
      { y: 'c. 2000 BCE', place: 'Deccan', country: 'India', lat: 18.52, lng: 73.86, title: 'Jowar', text: 'Sorghum crosses the Arabian Sea to India, where it becomes jowar.', dish: 'Jowar bhakri' },
      { y: 'c. 1000s', place: 'Guizhou', country: 'China', lat: 27.86, lng: 106.38, title: 'Gaoliang', text: 'Sorghum reaches China via India. Distilled, it becomes baijiu.', dish: 'Moutai baijiu' },
      { y: 'c. 2500 BCE', place: 'Sahel', country: 'Mali', lat: 18.0, lng: 0.5, from: null, title: 'Pearl millet', text: 'Pearl millet is domesticated in the Sahel of West Africa.', dish: 'Thiéré millet couscous, tô, fura' },
      { y: '1700s', place: 'Tennessee', country: 'United States of America', lat: 35.9, lng: -86.6, title: 'Across the Atlantic', text: 'Sorghum crosses the Atlantic on slave ships. Southerners boil its cane into syrup.', dish: 'Sorghum syrup' },
      { y: 'c. 8000 BCE', place: 'North China', country: 'China', lat: 36.58, lng: 114.1, from: null, title: 'Broomcorn and foxtail millet', text: 'Northern China domesticates millets, the staple grain of early Chinese civilization.', dish: 'Xiaomi zhou millet porridge' },
      { y: 'c. 1500 BCE', place: 'Steppe', country: 'Ukraine', lat: 50.45, lng: 30.52, title: 'Millet goes west', text: 'Broomcorn millet crosses the steppe into Europe.', dish: 'Pshonka porridge' },
    ],
  },
  {
    id: 'squash', name: 'Pumpkin and squash', sci: 'Cucurbita', color: '#e07b24', cat: 'produce',
    intro: 'The first plant farmed in the Americas, squash was domesticated several times, became one of the Three Sisters, and went on to become zucchini, kabocha and the jack-o’-lantern.',
    stops: [
      { y: 'c. 8000 BCE', place: 'Oaxaca', country: 'Mexico', lat: 16.97, lng: -96.36, title: 'The first American crop', text: 'Seeds in Guilá Naquitz cave show squash farmed 10,000 years ago.', dish: 'Pepitas, flor de calabaza quesadillas' },
      { y: 'c. 3000 BCE', place: 'Ozarks', country: 'United States of America', lat: 37.5, lng: -92.5, title: 'A second domestication', text: 'Eastern North Americans tame their own squash and grow it with corn and beans.', dish: 'Pumpkin pie (1600s colonists)' },
      { y: '1830s', place: 'New England', country: 'United States of America', lat: 42.36, lng: -71.06, title: 'Jack-o’-lanterns', text: 'Irish immigrants swap their carved turnips for pumpkins.', dish: 'Pumpkin pie, pumpkin spice' },
      { y: 'c. 2000 BCE', place: 'Río de la Plata', country: 'Argentina', lat: -34.6, lng: -58.38, from: null, title: 'The giant squash', text: 'Big winter squash, Cucurbita maxima, is domesticated in South America.', dish: 'Locro, zapallo' },
      { y: '1541', place: 'Bungo', country: 'Japan', lat: 33.24, lng: 131.61, title: 'Kabocha', text: 'Portuguese ships bring squash to Japan via Cambodia, which gave its name: kabocha.', dish: 'Kabocha tempura, nimono' },
      { y: '1500s to 1800s', place: 'Lombardy', country: 'Italy', lat: 45.16, lng: 10.79, from: 0, title: 'Zucchini', text: 'Squash arrives via Spain; Italians breed zucchini in the 1800s.', dish: 'Tortelli di zucca, fried zucchini flowers' },
      { y: '1804', place: 'Haiti', country: 'Haiti', lat: 18.54, lng: -72.34, from: 0, title: 'Freedom soup', text: 'Forbidden to the enslaved, squash soup is eaten by every Haitian on Independence Day.', dish: 'Soup joumou' },
    ],
  },
  {
    id: 'beans', name: 'Beans', sci: 'Phaseolus vulgaris', color: '#8e3b3b', cat: 'staples',
    intro: 'Tamed twice, in Mexico and in the Andes, the common bean became cassoulet in France, feijoada in Brazil, baked beans in Britain and rajma in India.',
    stops: [
      { y: 'c. 5000 BCE', place: 'Jalisco', country: 'Mexico', lat: 20.66, lng: -103.35, title: 'Mesoamerican beans', text: 'Black, pinto and many other beans are domesticated in western Mexico.', dish: 'Frijoles de olla, refried beans' },
      { y: 'c. 6000 BCE', place: 'Andes', country: 'Peru', lat: -9.0, lng: -77.8, from: null, title: 'Andean beans', text: 'A separate domestication in the Andes gives large beans.', dish: 'Tacu tacu' },
      { y: '1500s', place: 'Tuscany', country: 'Italy', lat: 43.77, lng: 11.25, from: 0, title: 'The bean eaters', text: 'Beans arrive via Spain; Tuscans are nicknamed mangiafagioli, bean eaters.', dish: 'Ribollita, pasta e fagioli' },
      { y: '1500s to 1600s', place: 'Languedoc', country: 'France', lat: 43.32, lng: 1.95, title: 'Cassoulet', text: 'White beans replace fava beans in the slow-cooked stew of southwest France.', dish: 'Cassoulet' },
      { y: '1600s', place: 'Rio de Janeiro', country: 'Brazil', lat: -22.9, lng: -43.17, from: 0, title: 'Black beans', text: 'Black beans with pork become Brazil’s national dish (its origin in slave kitchens is debated).', dish: 'Feijoada' },
      { y: '1600s', place: 'Boston', country: 'United States of America', lat: 42.36, lng: -71.06, from: 0, title: 'Beantown', text: 'Colonists learn bean-pot cooking from Native Americans and add molasses.', dish: 'Boston baked beans' },
      { y: '1901', place: 'London', country: 'United Kingdom', lat: 51.5, lng: -0.12, title: 'Beans on toast', text: 'Heinz baked beans go on sale at Fortnum and Mason as a luxury import.', dish: 'Full English breakfast, beans on toast' },
      { y: '1700s to 1800s', place: 'Punjab and Kashmir', country: 'India', lat: 32.73, lng: 74.86, from: 0, title: 'Rajma', text: 'Kidney beans become a North Indian favourite.', dish: 'Rajma chawal' },
    ],
  },
  {
    id: 'turkey', name: 'Turkey', sci: 'Meleagris gallopavo', color: '#7d5a44', cat: 'animals',
    intro: 'A bird domesticated in Mexico, named after a country it never came from, the turkey sailed to Europe and came back to America as the centre of Thanksgiving.',
    stops: [
      { y: 'c. 300 BCE', place: 'Puebla', country: 'Mexico', lat: 19.04, lng: -98.2, title: 'Huexolotl', text: 'Mesoamericans domesticate the turkey; the Aztecs raise thousands.', dish: 'Mole poblano with turkey' },
      { y: 'c. 200 CE', place: 'Mesa Verde', country: 'United States of America', lat: 37.18, lng: -108.49, from: null, title: 'A second domestication', text: 'Ancestral Puebloans keep turkeys, mainly for their feathers.', dish: 'Feather blankets more than meat' },
      { y: '1519', place: 'Seville', country: 'Spain', lat: 37.39, lng: -5.99, from: 0, title: 'To Europe', text: 'Spanish ships bring turkeys back; they spread across Europe within decades.', dish: 'Pavo relleno' },
      { y: '1500s', place: 'France', country: 'France', lat: 48.86, lng: 2.35, title: 'The Indian chicken', text: 'In French the bird becomes dinde, from "chicken of the Indies"; in English it is named after Turkish merchants.', dish: 'Dinde aux marrons' },
      { y: '1526 to 1843', place: 'England', country: 'United Kingdom', lat: 51.5, lng: -0.12, from: 2, title: 'The Christmas bird', text: 'Turkeys arrive in England (one man claiming to be first is legend). Dickens’s 1843 A Christmas Carol helps make turkey Christmas dinner.', dish: 'Christmas roast turkey' },
      { y: '1863', place: 'Plymouth', country: 'United States of America', lat: 41.96, lng: -70.67, title: 'Thanksgiving', text: 'Lincoln makes Thanksgiving national; European-bred turkeys become its centre.', dish: 'Thanksgiving turkey' },
      { y: '1900s', place: 'Israel', country: 'Israel', lat: 32.08, lng: 34.78, from: 3, title: 'Turkey shawarma', text: 'Israel becomes one of the biggest turkey eaters per person, often as shawarma.', dish: 'Turkey shawarma' },
    ],
  },
  {
    id: 'saffron', name: 'Saffron', sci: 'Crocus sativus', color: '#d9822b', cat: 'flavour',
    intro: 'Each flower gives three red threads picked by hand, so saffron has always been the world’s most expensive spice. It coloured Persian rice, Spanish paella and Milanese risotto.',
    stops: [
      { y: 'c. 1600 BCE', place: 'Thera', country: 'Greece', lat: 36.4, lng: 25.43, title: 'The saffron gatherers', text: 'Frescoes on Thera (Santorini) show women picking crocus. Saffron is domesticated in the Bronze Age Aegean.', dish: 'Saffron dye and medicine' },
      { y: '500 BCE onwards', place: 'Khorasan', country: 'Iran', lat: 35.27, lng: 59.22, title: 'Persia’s red gold', text: 'Persia grows saffron at scale; Iran still produces about 90% of the world’s supply.', dish: 'Tahdig, sholeh zard' },
      { y: '500s onwards', place: 'Pampore', country: 'India', lat: 34.02, lng: 74.93, title: 'Kashmir', text: 'Saffron fields bloom in Kashmir (the Sufi saints who brought it are legend).', dish: 'Kahwa tea, biryani' },
      { y: '900s', place: 'La Mancha', country: 'Spain', lat: 39.46, lng: -3.6, from: 1, title: 'Al-za’faran', text: 'Moors grow saffron in Spain; its Spanish name azafrán comes from Arabic.', dish: 'Paella' },
      { y: '1574', place: 'Milan', country: 'Italy', lat: 45.46, lng: 9.19, title: 'Golden risotto', text: 'A glazier’s apprentice colouring rice with saffron at a wedding in 1574 is a popular legend.', dish: 'Risotto alla milanese' },
      { y: '1300s', place: 'Saffron Walden', country: 'United Kingdom', lat: 52.02, lng: 0.24, from: 1, title: 'An English saffron town', text: 'Saffron is grown in Essex; a pilgrim smuggling a bulb in his staff is legend.', dish: 'Cornish saffron buns' },
      { y: '1734', place: 'Pennsylvania', country: 'United States of America', lat: 40.3, lng: -75.6, title: 'Across the Atlantic', text: 'German Schwenkfelder settlers bring saffron corms to Pennsylvania.', dish: 'Pennsylvania Dutch saffron noodles' },
      { y: '1600s onwards', place: 'Stockholm', country: 'Sweden', lat: 59.33, lng: 18.07, from: 3, title: 'Lussekatter', text: 'Swedes bake saffron buns for St Lucia’s Day on 13 December.', dish: 'Lussekatter' },
    ],
  },
];
