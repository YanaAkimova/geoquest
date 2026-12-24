import { QuizQuestion } from '../types/quiz';
import festiveFireworksVideo from '../assets/festive-fireworks.mp4';
import festiveLightsVideo from '../assets/festive-lights.mp4';

export const FESTIVE_VIDEOS = [
  {
    id: 'fireworks',
    label: 'City Fireworks',
    description: 'New Year fireworks over a city at night',
    videoUrl: festiveFireworksVideo,
    fallbackUrl:
      'https://videos.pexels.com/video-files/8419700/8419700-sd_960_540_24fps.mp4',
  },
  {
    id: 'lights',
    label: 'Winter Lights',
    description: 'Christmas tree lights and falling snow',
    videoUrl: festiveLightsVideo,
    fallbackUrl:
      'https://videos.pexels.com/video-files/6029491/6029491-sd_960_540_25fps.mp4',
  },
];

const photo = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200`;

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    type: 'multiple-choice',
    category: 'Holiday Salads',
    domain: 'Europe',
    location: 'Russia • Moscow',
    question:
      'On New Year’s Eve, almost every Russian family serves a big bowl of salad with potatoes, carrots, pickles, eggs, and mayonnaise. The salad was created in Moscow in the 1860s by a French chef named Lucien Olivier. What is it called?',
    options: [
      'Caesar salad',
      'Greek salad',
      'Olivier salad',
      'Waldorf salad',
    ],
    correctIndex: 2,
    funFactTag: 'A Moscow Classic',
    explanation:
      'Olivier salad is a must-have on the New Year table in Russia and many other countries. The first recipe was a secret and used expensive ingredients. Today most families use chicken or sausage instead.',
    photoUrl: photo(10781833),
    photoAlt: 'Fresh vegetable salad in a white bowl',
    photoCredit: 'Olivier Salad • Russia',
  },
  {
    id: 2,
    type: 'multiple-choice',
    category: 'Midnight Tradition',
    domain: 'Europe',
    location: 'Spain • Madrid',
    question:
      'In Spain, people eat something at midnight on December 31. They eat one piece with each of the 12 chimes of the clock. What do they eat?',
    options: [
      '12 grapes',
      '12 cookies',
      '12 almonds',
      '12 olives',
    ],
    correctIndex: 0,
    funFactTag: 'Twelve Lucky Grapes',
    explanation:
      'The tradition “las doce uvas de la suerte” (the twelve lucky grapes) brings luck for each month of the coming year. Eating all 12 grapes before the last chime is a fun challenge!',
    photoUrl: photo(9862250),
    photoAlt: 'Alarm clock close-up for the New Year countdown',
    photoCredit: 'Midnight Countdown • Spain',
  },
  {
    id: 3,
    type: 'true-false',
    category: 'Lucky Symbols',
    domain: 'Lucky Symbols',
    location: 'Italy • Naples',
    question:
      'True or False: Italians often eat lentils on New Year’s Eve because the small round lentils look like coins and bring wealth in the new year.',
    options: [
      'True — lentils look like coins and symbolize money',
      'False — lentils are only eaten at Easter',
    ],
    correctIndex: 0,
    funFactTag: 'Coins on the Plate',
    explanation:
      'True! In Italy, lentils are often served with cotechino or zampone, a spiced sausage. Many Italians believe that eating lentils at midnight brings money in the new year.',
  },
  {
    id: 4,
    type: 'multiple-choice',
    category: 'Street Treats',
    domain: 'Europe',
    location: 'Netherlands • Amsterdam',
    question:
      'Dutch families fry sweet dough balls with raisins in hot oil on December 31. They are dusted with powdered sugar. What are these treats called?',
    options: [
      'Pretzels',
      'Churros',
      'Bagels',
      'Oliebollen',
    ],
    correctIndex: 3,
    funFactTag: 'Oil Balls',
    explanation:
      'Oliebollen means “oil balls” in Dutch. They are a traditional New Year’s Eve treat, often sold at street stands. Many people eat them while watching the fireworks!',
    photoUrl: photo(35478363),
    photoAlt: 'Dutch oliebollen dusted with powdered sugar by a fire',
    photoCredit: 'Oliebollen • Netherlands',
  },
  {
    id: 5,
    type: 'multiple-choice',
    category: 'Lucky Symbols',
    domain: 'Lucky Symbols',
    location: 'Germany • Berlin',
    question:
      'In Germany, many families give marzipan pigs as lucky charms at New Year. Why is the pig a symbol of good luck?',
    options: [
      'Pigs are the fastest animals on a farm',
      'Pigs root forward, which symbolizes moving ahead in the new year',
      'Pigs can see the future',
      'Pigs bring rain and sunshine',
    ],
    correctIndex: 1,
    funFactTag: 'The Lucky Pig',
    explanation:
      'The German “Glücksschwein” (lucky pig) is a symbol of luck and progress. Pigs are also linked to wealth. Marzipan pigs are sold in shops during the winter holidays.',
  },
  {
    id: 6,
    type: 'multiple-choice',
    category: 'New Year Cake',
    domain: 'Europe',
    location: 'Greece • Athens',
    question:
      'In Greece, families cut a special New Year’s cake at midnight. A coin is hidden inside. The person who finds the coin gets good luck for the whole year. What is this cake called?',
    options: [
      'Panettone',
      'Baklava',
      'Stollen',
      'Vasilopita',
    ],
    correctIndex: 3,
    funFactTag: 'Lucky Coin Cake',
    explanation:
      'Vasilopita is named after Saint Basil, whose feast day is on January 1 in Greece. The first slices are set aside for Christ, the Virgin Mary, and the house, and then the rest is shared with family and guests.',
    photoUrl: photo(19697564),
    photoAlt: 'Decorated New Year cake on a table',
    photoCredit: 'New Year Cake • Greece',
  },
  {
    id: 7,
    type: 'multiple-choice',
    category: 'New Year Cake',
    domain: 'Europe',
    location: 'Denmark • Copenhagen',
    question:
      'In Denmark, many families build a tall tower of ring-shaped almond cakes on New Year’s Eve. What is this cake called?',
    options: [
      'Kransekage',
      'Pavlova',
      'Smørrebrød',
      'Tiramisu',
    ],
    correctIndex: 0,
    funFactTag: 'Tower of Rings',
    explanation:
      'Kransekage means “wreath cake” in Danish. The rings are stacked into a tall cone and decorated with small flags, sweets, and candles. It is a favorite dessert at celebrations.',
  },
  {
    id: 8,
    type: 'true-false',
    category: 'Hogmanay Traditions',
    domain: 'Food Facts',
    location: 'Scotland • Edinburgh',
    question:
      'True or False: In Scotland, black bun is a rich fruit cake wrapped in pastry that is traditionally eaten at Hogmanay (New Year).',
    options: [
      'True — black bun is a traditional Hogmanay fruit cake',
      'False — black bun is a type of fish dish',
    ],
    correctIndex: 0,
    funFactTag: 'Black Bun Surprise',
    explanation:
      'True! Black bun is a dense fruit cake inside a pastry case. Scots also welcome the new year with “first-footing”: the first guest to enter a house after midnight brings small gifts for good luck.',
  },
  {
    id: 9,
    type: 'multiple-choice',
    category: 'Year-Crossing Noodles',
    domain: 'Asia',
    location: 'Japan • Tokyo',
    question:
      'Japanese families eat a bowl of long, thin noodles on New Year’s Eve (Ōmisoka). What do the long noodles symbolize?',
    options: [
      'Fast speed at work',
      'Sunny weather all year',
      'Long life and good health',
      'A rich harvest of rice',
    ],
    correctIndex: 2,
    funFactTag: 'Long Life Noodles',
    explanation:
      'The dish is called toshikoshi soba, which means “year-crossing noodles.” Long noodles symbolize a long life. Many families eat them at midnight, which is said to cut away the hardships of the old year.',
    photoUrl: photo(26727317),
    photoAlt: 'Soba noodles served on a bamboo mat',
    photoCredit: 'Toshikoshi Soba • Japan',
  },
  {
    id: 10,
    type: 'multiple-choice',
    category: 'New Year Feast',
    domain: 'Asia',
    location: 'Japan • Tokyo',
    question:
      'Many Japanese families prepare colorful dishes in layered lacquer boxes. These special foods are eaten on New Year’s Day. What are they called?',
    options: [
      'Sushi platter',
      'Bento lunch',
      'Tempura set',
      'Osechi-ryori',
    ],
    correctIndex: 3,
    funFactTag: 'Food in Boxes',
    explanation:
      'Osechi-ryori includes many small dishes, and each one has a meaning. Black soybeans (kuromame) wish for good health, and shrimp stand for a long life.',
  },
  {
    id: 11,
    type: 'multiple-choice',
    category: 'Lucky Dumplings',
    domain: 'Asia',
    location: 'China • Beijing',
    question:
      'In northern China, families make dumplings (jiaozi) together for the New Year. Many people eat them around midnight. Why are dumplings shaped like old Chinese gold ingots?',
    options: [
      'They are the shape of the Moon',
      'They look like gold ingots, a symbol of wealth',
      'They are a special kind of soup',
      'They are sold only in summer',
    ],
    correctIndex: 1,
    funFactTag: 'Golden Dumplings',
    explanation:
      'Gold ingots (yuanbao) were used as money long ago. Eating dumplings is a wish for wealth in the new year, and making them together is a way for the whole family to celebrate.',
    photoUrl: photo(7363964),
    photoAlt: 'Hands folding homemade jiaozi dumplings',
    photoCredit: 'Jiaozi Dumplings • China',
  },
  {
    id: 12,
    type: 'multiple-choice',
    category: 'New Year Soup',
    domain: 'Asia',
    location: 'South Korea • Seoul',
    question:
      'On Korean New Year (Seollal), families eat a soup with thin, sliced rice cakes. Koreans say that after eating this soup, you become one year older. What is the soup called?',
    options: [
      'Tteokguk',
      'Kimchi jjigae',
      'Miso soup',
      'Pho',
    ],
    correctIndex: 0,
    funFactTag: 'One Year Older',
    explanation:
      'Tteokguk is a clear broth with sliced rice cakes (tteok). Eating it is a happy way to celebrate the new year and growing up. Many families eat it on the first morning of the year.',
    photoUrl: photo(36865958),
    photoAlt: 'Korean rice cake soup in a bowl',
    photoCredit: 'Tteokguk • South Korea',
  },
  {
    id: 13,
    type: 'multiple-choice',
    category: 'Tết Traditions',
    domain: 'Asia',
    location: 'Vietnam • Hanoi',
    question:
      'For Tết (Lunar New Year), Vietnamese families make a square sticky rice cake wrapped in green leaves. It takes many hours to cook. What is this cake called?',
    options: [
      'Bánh mì',
      'Phở',
      'Bánh chưng',
      'Bánh xèo',
    ],
    correctIndex: 2,
    funFactTag: 'Square of the Earth',
    explanation:
      'Bánh chưng is square, which symbolizes the Earth. Families cook it for many hours and share it with relatives. It is one of the most important foods of Tết.',
    photoUrl: photo(6640111),
    photoAlt: 'Traditional Tết gift basket with food and decorations',
    photoCredit: 'Tết Holiday • Vietnam',
  },
  {
    id: 14,
    type: 'true-false',
    category: 'Round Fruits',
    domain: 'Lucky Symbols',
    location: 'Philippines • Manila',
    question:
      'True or False: Filipino families put 12 round fruits on the New Year table because round shapes look like coins and bring prosperity.',
    options: [
      'True — round fruits look like coins and bring prosperity',
      'False — round fruits are only for breakfast',
    ],
    correctIndex: 0,
    funFactTag: 'Shapes of Luck',
    explanation:
      'True! Filipinos often place 12 round fruits, such as grapes, oranges, and apples, on the table for 12 months of prosperity. They also eat long noodles called pancit for a long life.',
  },
  {
    id: 15,
    type: 'multiple-choice',
    category: 'Lucky Beans',
    domain: 'Americas',
    location: 'USA • Southern States',
    question:
      'In the Southern United States, many families eat a special dish of beans on New Year’s Day to bring good luck. Which beans are they?',
    options: [
      'Jelly beans',
      'Cocoa beans',
      'Coffee beans',
      'Black-eyed peas',
    ],
    correctIndex: 3,
    funFactTag: 'Luck in a Bowl',
    explanation:
      'Black-eyed peas are often cooked with rice or served as a side dish. People believe that these beans bring luck and money in the new year.',
    photoUrl: photo(36285397),
    photoAlt: 'Black-eyed peas in a wooden bowl',
    photoCredit: 'Black-Eyed Peas • USA',
  },
  {
    id: 16,
    type: 'multiple-choice',
    category: 'Lucky Greens',
    domain: 'Americas',
    location: 'USA • Southern States',
    question:
      'Southern families often eat collard greens together with black-eyed peas on New Year’s Day. Why are the green leaves a symbol of luck?',
    options: [
      'They make you grow taller',
      'They look like dollar bills, which symbolize money',
      'They keep away the rain',
      'They are only grown in winter',
    ],
    correctIndex: 1,
    funFactTag: 'Green for Money',
    explanation:
      'Collard greens are green, like paper money, so people believe they bring wealth in the new year. Some families also eat cornbread, which looks like gold.',
  },
  {
    id: 17,
    type: 'multiple-choice',
    category: 'Cooking Methods',
    domain: 'Food Facts',
    location: 'Netherlands • Amsterdam',
    question:
      'Which cooking method is used to make Dutch oliebollen?',
    options: [
      'Deep-frying in hot oil',
      'Boiling in water',
      'Steaming in a basket',
      'Baking in an oven',
    ],
    correctIndex: 0,
    funFactTag: 'Golden and Crispy',
    explanation:
      'Oliebollen are dough balls fried in very hot oil until golden. Deep-frying gives them a crispy outside and a soft, sweet inside.',
  },
  {
    id: 18,
    type: 'multiple-choice',
    category: 'Ingredients',
    domain: 'Food Facts',
    location: 'Denmark • Copenhagen',
    question:
      'What is the main ingredient of Danish kransekage?',
    options: [
      'Chocolate',
      'Cheese',
      'Rice flour',
      'Almond paste (marzipan)',
    ],
    correctIndex: 3,
    funFactTag: 'Almond Rings',
    explanation:
      'Kransekage is made from almond paste, sugar, and egg whites. It is also traditional at weddings, so it is a special cake for big family moments.',
  },
  {
    id: 19,
    type: 'multiple-choice',
    category: 'Lucky Symbols',
    domain: 'Lucky Symbols',
    location: 'China • Shanghai',
    question:
      'In China, fish is an important dish at New Year. Why do families serve it?',
    options: [
      'Fish is the cheapest food in the market',
      'Fish helps people sleep well',
      'The word for fish sounds like “surplus” or “more than enough”',
      'Fish is only eaten by the emperor',
    ],
    correctIndex: 2,
    funFactTag: 'Surplus on the Plate',
    explanation:
      'In Chinese, the word for fish (yú) sounds like the word for “surplus.” Families often leave a little fish on the plate to show that they will have more than enough in the new year.',
  },
  {
    id: 20,
    type: 'multiple-choice',
    category: 'Mochi Tradition',
    domain: 'Asia',
    location: 'Japan • Kyoto',
    question:
      'Japanese homes often decorate for the New Year with a special stack of rice cakes. What is kagami mochi?',
    options: [
      'A type of noodle soup',
      'Two round rice cakes stacked on a tray',
      'A dried fish snack',
      'A sweet bean paste',
    ],
    correctIndex: 1,
    funFactTag: 'Two Rice Cakes',
    explanation:
      'Kagami mochi (“mirror rice cakes”) are two round rice cakes, one on top of the other. They stand for the old year and the new year, and families often eat them in mid-January.',
  },
];
