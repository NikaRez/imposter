// Word banks grouped by category, per language.
// Innocents see the exact word; the imposter sees only the category.
// The host picks the word language in the lobby; everyone in the room shares it.

export const WORD_BANKS = {
  en: {
    Fruit: ["Watermelon", "Banana", "Strawberry", "Pineapple", "Mango", "Cherry", "Grapes", "Peach", "Blueberry", "Kiwi"],
    Animals: ["Elephant", "Penguin", "Kangaroo", "Dolphin", "Giraffe", "Octopus", "Cheetah", "Hedgehog", "Crocodile", "Owl"],
    Countries: ["Germany", "Brazil", "Japan", "Canada", "Egypt", "Australia", "Norway", "Mexico", "India", "Italy"],
    Sports: ["Basketball", "Tennis", "Swimming", "Boxing", "Surfing", "Skiing", "Archery", "Cycling", "Volleyball", "Golf"],
    Food: ["Pizza", "Sushi", "Burger", "Pancakes", "Tacos", "Lasagna", "Curry", "Dumplings", "Waffles", "Steak"],
    Jobs: ["Firefighter", "Astronaut", "Chef", "Teacher", "Pilot", "Surgeon", "Detective", "Plumber", "Photographer", "Lawyer"],
    Movies: ["Titanic", "Inception", "Frozen", "Gladiator", "Avatar", "Joker", "Shrek", "Interstellar", "Matrix", "Up"],
    Drinks: ["Coffee", "Lemonade", "Smoothie", "Cola", "Espresso", "Milkshake", "Champagne", "Tea", "Hot chocolate", "Mojito"],
    Places: ["Beach", "Library", "Airport", "Volcano", "Castle", "Desert", "Hospital", "Stadium", "Museum", "Jungle"],
    Vehicles: ["Helicopter", "Submarine", "Motorcycle", "Tractor", "Rocket", "Sailboat", "Ambulance", "Bicycle", "Train", "Hot air balloon"],
  },
  de: {
    Obst: ["Wassermelone", "Banane", "Erdbeere", "Ananas", "Mango", "Kirsche", "Trauben", "Pfirsich", "Heidelbeere", "Kiwi"],
    Tiere: ["Elefant", "Pinguin", "Känguru", "Delfin", "Giraffe", "Krake", "Gepard", "Igel", "Krokodil", "Eule"],
    Länder: ["Deutschland", "Brasilien", "Japan", "Kanada", "Ägypten", "Australien", "Norwegen", "Mexiko", "Indien", "Italien"],
    Sport: ["Basketball", "Tennis", "Schwimmen", "Boxen", "Surfen", "Skifahren", "Bogenschießen", "Radfahren", "Volleyball", "Golf"],
    Essen: ["Pizza", "Sushi", "Burger", "Pfannkuchen", "Tacos", "Lasagne", "Curry", "Teigtaschen", "Waffeln", "Steak"],
    Berufe: ["Feuerwehrmann", "Astronaut", "Koch", "Lehrer", "Pilot", "Chirurg", "Detektiv", "Klempner", "Fotograf", "Anwalt"],
    Filme: ["Titanic", "Inception", "Frozen", "Gladiator", "Avatar", "Joker", "Shrek", "Interstellar", "Matrix", "Oben"],
    Getränke: ["Kaffee", "Limonade", "Smoothie", "Cola", "Espresso", "Milchshake", "Champagner", "Tee", "Heiße Schokolade", "Mojito"],
    Orte: ["Strand", "Bibliothek", "Flughafen", "Vulkan", "Schloss", "Wüste", "Krankenhaus", "Stadion", "Museum", "Dschungel"],
    Fahrzeuge: ["Hubschrauber", "U-Boot", "Motorrad", "Traktor", "Rakete", "Segelboot", "Krankenwagen", "Fahrrad", "Zug", "Heißluftballon"],
  },
};

// Picks a random { category, word } pair from the given language's bank.
export function pickWord(language = "en") {
  const bank = WORD_BANKS[language] || WORD_BANKS.en;
  const categories = Object.keys(bank);
  const category = categories[Math.floor(Math.random() * categories.length)];
  const words = bank[category];
  const word = words[Math.floor(Math.random() * words.length)];
  return { category, word };
}
