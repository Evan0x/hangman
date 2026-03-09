// words.js  —  word bank with categories
const WORD_BANK = [
  {
    "word": "aardvark",
    "category": "Animals"
  },
  {
    "word": "albatross",
    "category": "Animals"
  },
  {
    "word": "alligator",
    "category": "Animals"
  },
  {
    "word": "alpaca",
    "category": "Animals"
  },
  {
    "word": "ant",
    "category": "Animals"
  },
  {
    "word": "anteater",
    "category": "Animals"
  },
  {
    "word": "antelope",
    "category": "Animals"
  },
  {
    "word": "ape",
    "category": "Animals"
  },
  {
    "word": "armadillo",
    "category": "Animals"
  },
  {
    "word": "baboon",
    "category": "Animals"
  },
  {
    "word": "badger",
    "category": "Animals"
  },
  {
    "word": "barracuda",
    "category": "Animals"
  },
  {
    "word": "bat",
    "category": "Animals"
  },
  {
    "word": "bear",
    "category": "Animals"
  },
  {
    "word": "beaver",
    "category": "Animals"
  },
  {
    "word": "bee",
    "category": "Animals"
  },
  {
    "word": "bison",
    "category": "Animals"
  },
  {
    "word": "boar",
    "category": "Animals"
  },
  {
    "word": "buffalo",
    "category": "Animals"
  },
  {
    "word": "butterfly",
    "category": "Animals"
  },
  {
    "word": "camel",
    "category": "Animals"
  },
  {
    "word": "capybara",
    "category": "Animals"
  },
  {
    "word": "caribou",
    "category": "Animals"
  },
  {
    "word": "cassowary",
    "category": "Animals"
  },
  {
    "word": "cat",
    "category": "Animals"
  },
  {
    "word": "caterpillar",
    "category": "Animals"
  },
  {
    "word": "cattle",
    "category": "Animals"
  },
  {
    "word": "chamois",
    "category": "Animals"
  },
  {
    "word": "cheetah",
    "category": "Animals"
  },
  {
    "word": "chicken",
    "category": "Animals"
  },
  {
    "word": "chimpanzee",
    "category": "Animals"
  },
  {
    "word": "chinchilla",
    "category": "Animals"
  },
  {
    "word": "chough",
    "category": "Animals"
  },
  {
    "word": "clam",
    "category": "Animals"
  },
  {
    "word": "cobra",
    "category": "Animals"
  },
  {
    "word": "cockroach",
    "category": "Animals"
  },
  {
    "word": "cod",
    "category": "Animals"
  },
  {
    "word": "cormorant",
    "category": "Animals"
  },
  {
    "word": "coyote",
    "category": "Animals"
  },
  {
    "word": "crab",
    "category": "Animals"
  },
  {
    "word": "crane",
    "category": "Animals"
  },
  {
    "word": "crocodile",
    "category": "Animals"
  },
  {
    "word": "crow",
    "category": "Animals"
  },
  {
    "word": "curlew",
    "category": "Animals"
  },
  {
    "word": "deer",
    "category": "Animals"
  },
  {
    "word": "dinosaur",
    "category": "Animals"
  },
  {
    "word": "dog",
    "category": "Animals"
  },
  {
    "word": "dogfish",
    "category": "Animals"
  },
  {
    "word": "dolphin",
    "category": "Animals"
  },
  {
    "word": "donkey",
    "category": "Animals"
  },
  {
    "word": "dotterel",
    "category": "Animals"
  },
  {
    "word": "dove",
    "category": "Animals"
  },
  {
    "word": "dragonfly",
    "category": "Animals"
  },
  {
    "word": "duck",
    "category": "Animals"
  },
  {
    "word": "dugong",
    "category": "Animals"
  },
  {
    "word": "dunlin",
    "category": "Animals"
  },
  {
    "word": "eagle",
    "category": "Animals"
  },
  {
    "word": "echidna",
    "category": "Animals"
  },
  {
    "word": "eel",
    "category": "Animals"
  },
  {
    "word": "eland",
    "category": "Animals"
  },
  {
    "word": "elephant",
    "category": "Animals"
  },
  {
    "word": "elephant-seal",
    "category": "Animals"
  },
  {
    "word": "elk",
    "category": "Animals"
  },
  {
    "word": "emu",
    "category": "Animals"
  },
  {
    "word": "falcon",
    "category": "Animals"
  },
  {
    "word": "ferret",
    "category": "Animals"
  },
  {
    "word": "finch",
    "category": "Animals"
  },
  {
    "word": "fish",
    "category": "Animals"
  },
  {
    "word": "flamingo",
    "category": "Animals"
  },
  {
    "word": "fly",
    "category": "Animals"
  },
  {
    "word": "fox",
    "category": "Animals"
  },
  {
    "word": "frog",
    "category": "Animals"
  },
  {
    "word": "gaur",
    "category": "Animals"
  },
  {
    "word": "gazelle",
    "category": "Animals"
  },
  {
    "word": "gerbil",
    "category": "Animals"
  },
  {
    "word": "giant-panda",
    "category": "Animals"
  },
  {
    "word": "giraffe",
    "category": "Animals"
  },
  {
    "word": "gnat",
    "category": "Animals"
  },
  {
    "word": "gnu",
    "category": "Animals"
  },
  {
    "word": "goat",
    "category": "Animals"
  },
  {
    "word": "goose",
    "category": "Animals"
  },
  {
    "word": "goldfinch",
    "category": "Animals"
  },
  {
    "word": "goldfish",
    "category": "Animals"
  },
  {
    "word": "gorilla",
    "category": "Animals"
  },
  {
    "word": "goshawk",
    "category": "Animals"
  },
  {
    "word": "grasshopper",
    "category": "Animals"
  },
  {
    "word": "grouse",
    "category": "Animals"
  },
  {
    "word": "guanaco",
    "category": "Animals"
  },
  {
    "word": "guinea-fowl",
    "category": "Animals"
  },
  {
    "word": "guinea-pig",
    "category": "Animals"
  },
  {
    "word": "gull",
    "category": "Animals"
  },
  {
    "word": "hamster",
    "category": "Animals"
  },
  {
    "word": "hare",
    "category": "Animals"
  },
  {
    "word": "hawk",
    "category": "Animals"
  },
  {
    "word": "hedgehog",
    "category": "Animals"
  },
  {
    "word": "heron",
    "category": "Animals"
  },
  {
    "word": "herring",
    "category": "Animals"
  },
  {
    "word": "hippopotamus",
    "category": "Animals"
  },
  {
    "word": "hornet",
    "category": "Animals"
  },
  {
    "word": "horse",
    "category": "Animals"
  },
  {
    "word": "human",
    "category": "Animals"
  },
  {
    "word": "hummingbird",
    "category": "Animals"
  },
  {
    "word": "hyena",
    "category": "Animals"
  },
  {
    "word": "ibex",
    "category": "Animals"
  },
  {
    "word": "ibis",
    "category": "Animals"
  },
  {
    "word": "jackal",
    "category": "Animals"
  },
  {
    "word": "jaguar",
    "category": "Animals"
  },
  {
    "word": "jay",
    "category": "Animals"
  },
  {
    "word": "jellyfish",
    "category": "Animals"
  },
  {
    "word": "kangaroo",
    "category": "Animals"
  },
  {
    "word": "kingfisher",
    "category": "Animals"
  },
  {
    "word": "koala",
    "category": "Animals"
  },
  {
    "word": "komodo-dragon",
    "category": "Animals"
  },
  {
    "word": "kookabura",
    "category": "Animals"
  },
  {
    "word": "kouprey",
    "category": "Animals"
  },
  {
    "word": "kudu",
    "category": "Animals"
  },
  {
    "word": "lapwing",
    "category": "Animals"
  },
  {
    "word": "lark",
    "category": "Animals"
  },
  {
    "word": "lemur",
    "category": "Animals"
  },
  {
    "word": "leopard",
    "category": "Animals"
  },
  {
    "word": "lion",
    "category": "Animals"
  },
  {
    "word": "llama",
    "category": "Animals"
  },
  {
    "word": "lobster",
    "category": "Animals"
  },
  {
    "word": "locust",
    "category": "Animals"
  },
  {
    "word": "loris",
    "category": "Animals"
  },
  {
    "word": "louse",
    "category": "Animals"
  },
  {
    "word": "lyrebird",
    "category": "Animals"
  },
  {
    "word": "magpie",
    "category": "Animals"
  },
  {
    "word": "mallard",
    "category": "Animals"
  },
  {
    "word": "manatee",
    "category": "Animals"
  },
  {
    "word": "mandrill",
    "category": "Animals"
  },
  {
    "word": "mantis",
    "category": "Animals"
  },
  {
    "word": "marten",
    "category": "Animals"
  },
  {
    "word": "meerkat",
    "category": "Animals"
  },
  {
    "word": "mink",
    "category": "Animals"
  },
  {
    "word": "mole",
    "category": "Animals"
  },
  {
    "word": "mongoose",
    "category": "Animals"
  },
  {
    "word": "monkey",
    "category": "Animals"
  },
  {
    "word": "moose",
    "category": "Animals"
  },
  {
    "word": "mouse",
    "category": "Animals"
  },
  {
    "word": "mosquito",
    "category": "Animals"
  },
  {
    "word": "mule",
    "category": "Animals"
  },
  {
    "word": "narwhal",
    "category": "Animals"
  },
  {
    "word": "newt",
    "category": "Animals"
  },
  {
    "word": "nightingale",
    "category": "Animals"
  },
  {
    "word": "octopus",
    "category": "Animals"
  },
  {
    "word": "okapi",
    "category": "Animals"
  },
  {
    "word": "opossum",
    "category": "Animals"
  },
  {
    "word": "oryx",
    "category": "Animals"
  },
  {
    "word": "ostrich",
    "category": "Animals"
  },
  {
    "word": "otter",
    "category": "Animals"
  },
  {
    "word": "owl",
    "category": "Animals"
  },
  {
    "word": "oyster",
    "category": "Animals"
  },
  {
    "word": "panther",
    "category": "Animals"
  },
  {
    "word": "parrot",
    "category": "Animals"
  },
  {
    "word": "partridge",
    "category": "Animals"
  },
  {
    "word": "peafowl",
    "category": "Animals"
  },
  {
    "word": "pelican",
    "category": "Animals"
  },
  {
    "word": "penguin",
    "category": "Animals"
  },
  {
    "word": "pheasant",
    "category": "Animals"
  },
  {
    "word": "pig",
    "category": "Animals"
  },
  {
    "word": "pigeon",
    "category": "Animals"
  },
  {
    "word": "polar-bear",
    "category": "Animals"
  },
  {
    "word": "pony",
    "category": "Animals"
  },
  {
    "word": "porcupine",
    "category": "Animals"
  },
  {
    "word": "porpoise",
    "category": "Animals"
  },
  {
    "word": "prairie-dog",
    "category": "Animals"
  },
  {
    "word": "quail",
    "category": "Animals"
  },
  {
    "word": "quelea",
    "category": "Animals"
  },
  {
    "word": "quetzal",
    "category": "Animals"
  },
  {
    "word": "rabbit",
    "category": "Animals"
  },
  {
    "word": "raccoon",
    "category": "Animals"
  },
  {
    "word": "rail",
    "category": "Animals"
  },
  {
    "word": "ram",
    "category": "Animals"
  },
  {
    "word": "rat",
    "category": "Animals"
  },
  {
    "word": "raven",
    "category": "Animals"
  },
  {
    "word": "red-deer",
    "category": "Animals"
  },
  {
    "word": "red-panda",
    "category": "Animals"
  },
  {
    "word": "reindeer",
    "category": "Animals"
  },
  {
    "word": "rhinoceros",
    "category": "Animals"
  },
  {
    "word": "rook",
    "category": "Animals"
  },
  {
    "word": "salamander",
    "category": "Animals"
  },
  {
    "word": "salmon",
    "category": "Animals"
  },
  {
    "word": "sand-dollar",
    "category": "Animals"
  },
  {
    "word": "sandpiper",
    "category": "Animals"
  },
  {
    "word": "sardine",
    "category": "Animals"
  },
  {
    "word": "scorpion",
    "category": "Animals"
  },
  {
    "word": "sea-lion",
    "category": "Animals"
  },
  {
    "word": "sea-urchin",
    "category": "Animals"
  },
  {
    "word": "seahorse",
    "category": "Animals"
  },
  {
    "word": "seal",
    "category": "Animals"
  },
  {
    "word": "shark",
    "category": "Animals"
  },
  {
    "word": "sheep",
    "category": "Animals"
  },
  {
    "word": "shrew",
    "category": "Animals"
  },
  {
    "word": "skunk",
    "category": "Animals"
  },
  {
    "word": "snail",
    "category": "Animals"
  },
  {
    "word": "snake",
    "category": "Animals"
  },
  {
    "word": "sparrow",
    "category": "Animals"
  },
  {
    "word": "spider",
    "category": "Animals"
  },
  {
    "word": "spoonbill",
    "category": "Animals"
  },
  {
    "word": "squid",
    "category": "Animals"
  },
  {
    "word": "squirrel",
    "category": "Animals"
  },
  {
    "word": "starling",
    "category": "Animals"
  },
  {
    "word": "stingray",
    "category": "Animals"
  },
  {
    "word": "stinkbug",
    "category": "Animals"
  },
  {
    "word": "stork",
    "category": "Animals"
  },
  {
    "word": "swallow",
    "category": "Animals"
  },
  {
    "word": "swan",
    "category": "Animals"
  },
  {
    "word": "tapir",
    "category": "Animals"
  },
  {
    "word": "tarsier",
    "category": "Animals"
  },
  {
    "word": "termite",
    "category": "Animals"
  },
  {
    "word": "tiger",
    "category": "Animals"
  },
  {
    "word": "toad",
    "category": "Animals"
  },
  {
    "word": "trout",
    "category": "Animals"
  },
  {
    "word": "turkey",
    "category": "Animals"
  },
  {
    "word": "turtle",
    "category": "Animals"
  },
  {
    "word": "vicu\u00f1a",
    "category": "Animals"
  },
  {
    "word": "viper",
    "category": "Animals"
  },
  {
    "word": "vulture",
    "category": "Animals"
  },
  {
    "word": "wallaby",
    "category": "Animals"
  },
  {
    "word": "walrus",
    "category": "Animals"
  },
  {
    "word": "wasp",
    "category": "Animals"
  },
  {
    "word": "water-buffalo",
    "category": "Animals"
  },
  {
    "word": "weasel",
    "category": "Animals"
  },
  {
    "word": "whale",
    "category": "Animals"
  },
  {
    "word": "wolf",
    "category": "Animals"
  },
  {
    "word": "wolverine",
    "category": "Animals"
  },
  {
    "word": "wombat",
    "category": "Animals"
  },
  {
    "word": "woodcock",
    "category": "Animals"
  },
  {
    "word": "woodpecker",
    "category": "Animals"
  },
  {
    "word": "worm",
    "category": "Animals"
  },
  {
    "word": "wren",
    "category": "Animals"
  },
  {
    "word": "yak",
    "category": "Animals"
  },
  {
    "word": "zebra",
    "category": "Animals"
  },
  {
    "word": "afghanistan",
    "category": "Countries"
  },
  {
    "word": "albania",
    "category": "Countries"
  },
  {
    "word": "algeria",
    "category": "Countries"
  },
  {
    "word": "american samoa",
    "category": "Countries"
  },
  {
    "word": "andorra",
    "category": "Countries"
  },
  {
    "word": "angola",
    "category": "Countries"
  },
  {
    "word": "anguilla",
    "category": "Countries"
  },
  {
    "word": "antarctica",
    "category": "Countries"
  },
  {
    "word": "antigua and barbuda",
    "category": "Countries"
  },
  {
    "word": "argentina",
    "category": "Countries"
  },
  {
    "word": "armenia",
    "category": "Countries"
  },
  {
    "word": "aruba",
    "category": "Countries"
  },
  {
    "word": "australia",
    "category": "Countries"
  },
  {
    "word": "austria",
    "category": "Countries"
  },
  {
    "word": "azerbaijan",
    "category": "Countries"
  },
  {
    "word": "bahamas",
    "category": "Countries"
  },
  {
    "word": "bahrain",
    "category": "Countries"
  },
  {
    "word": "bangladesh",
    "category": "Countries"
  },
  {
    "word": "barbados",
    "category": "Countries"
  },
  {
    "word": "belarus",
    "category": "Countries"
  },
  {
    "word": "belgium",
    "category": "Countries"
  },
  {
    "word": "belize",
    "category": "Countries"
  },
  {
    "word": "benin",
    "category": "Countries"
  },
  {
    "word": "bermuda",
    "category": "Countries"
  },
  {
    "word": "bhutan",
    "category": "Countries"
  },
  {
    "word": "bolivia",
    "category": "Countries"
  },
  {
    "word": "bosnia and herzegovina",
    "category": "Countries"
  },
  {
    "word": "botswana",
    "category": "Countries"
  },
  {
    "word": "bouvet island",
    "category": "Countries"
  },
  {
    "word": "brazil",
    "category": "Countries"
  },
  {
    "word": "british indian ocean territory",
    "category": "Countries"
  },
  {
    "word": "brunei",
    "category": "Countries"
  },
  {
    "word": "bulgaria",
    "category": "Countries"
  },
  {
    "word": "burkina faso",
    "category": "Countries"
  },
  {
    "word": "burundi",
    "category": "Countries"
  },
  {
    "word": "cambodia",
    "category": "Countries"
  },
  {
    "word": "cameroon",
    "category": "Countries"
  },
  {
    "word": "canada",
    "category": "Countries"
  },
  {
    "word": "cape verde",
    "category": "Countries"
  },
  {
    "word": "cayman islands",
    "category": "Countries"
  },
  {
    "word": "central african republic",
    "category": "Countries"
  },
  {
    "word": "chad",
    "category": "Countries"
  },
  {
    "word": "chile",
    "category": "Countries"
  },
  {
    "word": "china",
    "category": "Countries"
  },
  {
    "word": "christmas island",
    "category": "Countries"
  },
  {
    "word": "cocos (keeling) islands",
    "category": "Countries"
  },
  {
    "word": "colombia",
    "category": "Countries"
  },
  {
    "word": "comoros",
    "category": "Countries"
  },
  {
    "word": "congo",
    "category": "Countries"
  },
  {
    "word": "the democratic republic of congo",
    "category": "Countries"
  },
  {
    "word": "cook islands",
    "category": "Countries"
  },
  {
    "word": "costa rica",
    "category": "Countries"
  },
  {
    "word": "ivory coast",
    "category": "Countries"
  },
  {
    "word": "croatia",
    "category": "Countries"
  },
  {
    "word": "cuba",
    "category": "Countries"
  },
  {
    "word": "cyprus",
    "category": "Countries"
  },
  {
    "word": "czech republic",
    "category": "Countries"
  },
  {
    "word": "denmark",
    "category": "Countries"
  },
  {
    "word": "djibouti",
    "category": "Countries"
  },
  {
    "word": "dominica",
    "category": "Countries"
  },
  {
    "word": "dominican republic",
    "category": "Countries"
  },
  {
    "word": "east timor",
    "category": "Countries"
  },
  {
    "word": "ecuador",
    "category": "Countries"
  },
  {
    "word": "egypt",
    "category": "Countries"
  },
  {
    "word": "england",
    "category": "Countries"
  },
  {
    "word": "el salvador",
    "category": "Countries"
  },
  {
    "word": "equatorial guinea",
    "category": "Countries"
  },
  {
    "word": "eritrea",
    "category": "Countries"
  },
  {
    "word": "estonia",
    "category": "Countries"
  },
  {
    "word": "eswatini",
    "category": "Countries"
  },
  {
    "word": "ethiopia",
    "category": "Countries"
  },
  {
    "word": "falkland islands",
    "category": "Countries"
  },
  {
    "word": "faroe islands",
    "category": "Countries"
  },
  {
    "word": "fiji islands",
    "category": "Countries"
  },
  {
    "word": "finland",
    "category": "Countries"
  },
  {
    "word": "france",
    "category": "Countries"
  },
  {
    "word": "french guiana",
    "category": "Countries"
  },
  {
    "word": "french polynesia",
    "category": "Countries"
  },
  {
    "word": "french southern territories",
    "category": "Countries"
  },
  {
    "word": "gabon",
    "category": "Countries"
  },
  {
    "word": "gambia",
    "category": "Countries"
  },
  {
    "word": "georgia",
    "category": "Countries"
  },
  {
    "word": "germany",
    "category": "Countries"
  },
  {
    "word": "ghana",
    "category": "Countries"
  },
  {
    "word": "gibraltar",
    "category": "Countries"
  },
  {
    "word": "greece",
    "category": "Countries"
  },
  {
    "word": "greenland",
    "category": "Countries"
  },
  {
    "word": "grenada",
    "category": "Countries"
  },
  {
    "word": "guadeloupe",
    "category": "Countries"
  },
  {
    "word": "guam",
    "category": "Countries"
  },
  {
    "word": "guatemala",
    "category": "Countries"
  },
  {
    "word": "guernsey",
    "category": "Countries"
  },
  {
    "word": "guinea",
    "category": "Countries"
  },
  {
    "word": "guinea-bissau",
    "category": "Countries"
  },
  {
    "word": "guyana",
    "category": "Countries"
  },
  {
    "word": "haiti",
    "category": "Countries"
  },
  {
    "word": "heard island and mcdonald islands",
    "category": "Countries"
  },
  {
    "word": "holy see (vatican city state)",
    "category": "Countries"
  },
  {
    "word": "honduras",
    "category": "Countries"
  },
  {
    "word": "hong kong",
    "category": "Countries"
  },
  {
    "word": "hungary",
    "category": "Countries"
  },
  {
    "word": "iceland",
    "category": "Countries"
  },
  {
    "word": "india",
    "category": "Countries"
  },
  {
    "word": "indonesia",
    "category": "Countries"
  },
  {
    "word": "iran",
    "category": "Countries"
  },
  {
    "word": "iraq",
    "category": "Countries"
  },
  {
    "word": "ireland",
    "category": "Countries"
  },
  {
    "word": "israel",
    "category": "Countries"
  },
  {
    "word": "isle of man",
    "category": "Countries"
  },
  {
    "word": "italy",
    "category": "Countries"
  },
  {
    "word": "jamaica",
    "category": "Countries"
  },
  {
    "word": "japan",
    "category": "Countries"
  },
  {
    "word": "jersey",
    "category": "Countries"
  },
  {
    "word": "jordan",
    "category": "Countries"
  },
  {
    "word": "kazakhstan",
    "category": "Countries"
  },
  {
    "word": "kenya",
    "category": "Countries"
  },
  {
    "word": "kiribati",
    "category": "Countries"
  },
  {
    "word": "kuwait",
    "category": "Countries"
  },
  {
    "word": "kyrgyzstan",
    "category": "Countries"
  },
  {
    "word": "laos",
    "category": "Countries"
  },
  {
    "word": "latvia",
    "category": "Countries"
  },
  {
    "word": "lebanon",
    "category": "Countries"
  },
  {
    "word": "lesotho",
    "category": "Countries"
  },
  {
    "word": "liberia",
    "category": "Countries"
  },
  {
    "word": "libya",
    "category": "Countries"
  },
  {
    "word": "liechtenstein",
    "category": "Countries"
  },
  {
    "word": "lithuania",
    "category": "Countries"
  },
  {
    "word": "luxembourg",
    "category": "Countries"
  },
  {
    "word": "macao",
    "category": "Countries"
  },
  {
    "word": "north macedonia",
    "category": "Countries"
  },
  {
    "word": "madagascar",
    "category": "Countries"
  },
  {
    "word": "malawi",
    "category": "Countries"
  },
  {
    "word": "malaysia",
    "category": "Countries"
  },
  {
    "word": "maldives",
    "category": "Countries"
  },
  {
    "word": "mali",
    "category": "Countries"
  },
  {
    "word": "malta",
    "category": "Countries"
  },
  {
    "word": "marshall islands",
    "category": "Countries"
  },
  {
    "word": "martinique",
    "category": "Countries"
  },
  {
    "word": "mauritania",
    "category": "Countries"
  },
  {
    "word": "mauritius",
    "category": "Countries"
  },
  {
    "word": "mayotte",
    "category": "Countries"
  },
  {
    "word": "mexico",
    "category": "Countries"
  },
  {
    "word": "micronesia, federated states of",
    "category": "Countries"
  },
  {
    "word": "moldova",
    "category": "Countries"
  },
  {
    "word": "monaco",
    "category": "Countries"
  },
  {
    "word": "mongolia",
    "category": "Countries"
  },
  {
    "word": "montserrat",
    "category": "Countries"
  },
  {
    "word": "montenegro",
    "category": "Countries"
  },
  {
    "word": "morocco",
    "category": "Countries"
  },
  {
    "word": "mozambique",
    "category": "Countries"
  },
  {
    "word": "myanmar",
    "category": "Countries"
  },
  {
    "word": "namibia",
    "category": "Countries"
  },
  {
    "word": "nauru",
    "category": "Countries"
  },
  {
    "word": "nepal",
    "category": "Countries"
  },
  {
    "word": "netherlands",
    "category": "Countries"
  },
  {
    "word": "netherlands antilles",
    "category": "Countries"
  },
  {
    "word": "new caledonia",
    "category": "Countries"
  },
  {
    "word": "new zealand",
    "category": "Countries"
  },
  {
    "word": "nicaragua",
    "category": "Countries"
  },
  {
    "word": "niger",
    "category": "Countries"
  },
  {
    "word": "nigeria",
    "category": "Countries"
  },
  {
    "word": "niue",
    "category": "Countries"
  },
  {
    "word": "norfolk island",
    "category": "Countries"
  },
  {
    "word": "north korea",
    "category": "Countries"
  },
  {
    "word": "northern ireland",
    "category": "Countries"
  },
  {
    "word": "northern mariana islands",
    "category": "Countries"
  },
  {
    "word": "norway",
    "category": "Countries"
  },
  {
    "word": "oman",
    "category": "Countries"
  },
  {
    "word": "pakistan",
    "category": "Countries"
  },
  {
    "word": "palau",
    "category": "Countries"
  },
  {
    "word": "palestine",
    "category": "Countries"
  },
  {
    "word": "panama",
    "category": "Countries"
  },
  {
    "word": "papua new guinea",
    "category": "Countries"
  },
  {
    "word": "paraguay",
    "category": "Countries"
  },
  {
    "word": "peru",
    "category": "Countries"
  },
  {
    "word": "philippines",
    "category": "Countries"
  },
  {
    "word": "pitcairn",
    "category": "Countries"
  },
  {
    "word": "poland",
    "category": "Countries"
  },
  {
    "word": "portugal",
    "category": "Countries"
  },
  {
    "word": "puerto rico",
    "category": "Countries"
  },
  {
    "word": "qatar",
    "category": "Countries"
  },
  {
    "word": "reunion",
    "category": "Countries"
  },
  {
    "word": "romania",
    "category": "Countries"
  },
  {
    "word": "russia",
    "category": "Countries"
  },
  {
    "word": "rwanda",
    "category": "Countries"
  },
  {
    "word": "saint helena",
    "category": "Countries"
  },
  {
    "word": "saint kitts and nevis",
    "category": "Countries"
  },
  {
    "word": "saint lucia",
    "category": "Countries"
  },
  {
    "word": "saint pierre and miquelon",
    "category": "Countries"
  },
  {
    "word": "saint vincent and the grenadines",
    "category": "Countries"
  },
  {
    "word": "samoa",
    "category": "Countries"
  },
  {
    "word": "san marino",
    "category": "Countries"
  },
  {
    "word": "sao tome and principe",
    "category": "Countries"
  },
  {
    "word": "saudi arabia",
    "category": "Countries"
  },
  {
    "word": "scotland",
    "category": "Countries"
  },
  {
    "word": "senegal",
    "category": "Countries"
  },
  {
    "word": "serbia",
    "category": "Countries"
  },
  {
    "word": "seychelles",
    "category": "Countries"
  },
  {
    "word": "sierra leone",
    "category": "Countries"
  },
  {
    "word": "singapore",
    "category": "Countries"
  },
  {
    "word": "slovakia",
    "category": "Countries"
  },
  {
    "word": "slovenia",
    "category": "Countries"
  },
  {
    "word": "solomon islands",
    "category": "Countries"
  },
  {
    "word": "somalia",
    "category": "Countries"
  },
  {
    "word": "south africa",
    "category": "Countries"
  },
  {
    "word": "south georgia and the south sandwich islands",
    "category": "Countries"
  },
  {
    "word": "south korea",
    "category": "Countries"
  },
  {
    "word": "south sudan",
    "category": "Countries"
  },
  {
    "word": "spain",
    "category": "Countries"
  },
  {
    "word": "sri lanka",
    "category": "Countries"
  },
  {
    "word": "sudan",
    "category": "Countries"
  },
  {
    "word": "suriname",
    "category": "Countries"
  },
  {
    "word": "svalbard and jan mayen",
    "category": "Countries"
  },
  {
    "word": "sweden",
    "category": "Countries"
  },
  {
    "word": "switzerland",
    "category": "Countries"
  },
  {
    "word": "syria",
    "category": "Countries"
  },
  {
    "word": "tajikistan",
    "category": "Countries"
  },
  {
    "word": "tanzania",
    "category": "Countries"
  },
  {
    "word": "thailand",
    "category": "Countries"
  },
  {
    "word": "timor-leste",
    "category": "Countries"
  },
  {
    "word": "togo",
    "category": "Countries"
  },
  {
    "word": "tokelau",
    "category": "Countries"
  },
  {
    "word": "tonga",
    "category": "Countries"
  },
  {
    "word": "trinidad and tobago",
    "category": "Countries"
  },
  {
    "word": "tunisia",
    "category": "Countries"
  },
  {
    "word": "turkmenistan",
    "category": "Countries"
  },
  {
    "word": "turks and caicos islands",
    "category": "Countries"
  },
  {
    "word": "tuvalu",
    "category": "Countries"
  },
  {
    "word": "uganda",
    "category": "Countries"
  },
  {
    "word": "ukraine",
    "category": "Countries"
  },
  {
    "word": "united arab emirates",
    "category": "Countries"
  },
  {
    "word": "united kingdom",
    "category": "Countries"
  },
  {
    "word": "united states",
    "category": "Countries"
  },
  {
    "word": "united states minor outlying islands",
    "category": "Countries"
  },
  {
    "word": "uruguay",
    "category": "Countries"
  },
  {
    "word": "uzbekistan",
    "category": "Countries"
  },
  {
    "word": "vanuatu",
    "category": "Countries"
  },
  {
    "word": "venezuela",
    "category": "Countries"
  },
  {
    "word": "vietnam",
    "category": "Countries"
  },
  {
    "word": "virgin islands, british",
    "category": "Countries"
  },
  {
    "word": "virgin islands, u.s.",
    "category": "Countries"
  },
  {
    "word": "wales",
    "category": "Countries"
  },
  {
    "word": "wallis and futuna",
    "category": "Countries"
  },
  {
    "word": "western sahara",
    "category": "Countries"
  },
  {
    "word": "yemen",
    "category": "Countries"
  },
  {
    "word": "zambia",
    "category": "Countries"
  },
  {
    "word": "zimbabwe",
    "category": "Countries"
  },
  {
    "word": "apple",
    "category": "Fruits"
  },
  {
    "word": "apricot",
    "category": "Fruits"
  },
  {
    "word": "avocado",
    "category": "Fruits"
  },
  {
    "word": "banana",
    "category": "Fruits"
  },
  {
    "word": "bell pepper",
    "category": "Fruits"
  },
  {
    "word": "bilberry",
    "category": "Fruits"
  },
  {
    "word": "blackberry",
    "category": "Fruits"
  },
  {
    "word": "blackcurrant",
    "category": "Fruits"
  },
  {
    "word": "blood orange",
    "category": "Fruits"
  },
  {
    "word": "blueberry",
    "category": "Fruits"
  },
  {
    "word": "boysenberry",
    "category": "Fruits"
  },
  {
    "word": "breadfruit",
    "category": "Fruits"
  },
  {
    "word": "canary melon",
    "category": "Fruits"
  },
  {
    "word": "cantaloupe",
    "category": "Fruits"
  },
  {
    "word": "cherimoya",
    "category": "Fruits"
  },
  {
    "word": "cherry",
    "category": "Fruits"
  },
  {
    "word": "chili pepper",
    "category": "Fruits"
  },
  {
    "word": "clementine",
    "category": "Fruits"
  },
  {
    "word": "cloudberry",
    "category": "Fruits"
  },
  {
    "word": "coconut",
    "category": "Fruits"
  },
  {
    "word": "cranberry",
    "category": "Fruits"
  },
  {
    "word": "cucumber",
    "category": "Fruits"
  },
  {
    "word": "currant",
    "category": "Fruits"
  },
  {
    "word": "damson",
    "category": "Fruits"
  },
  {
    "word": "date",
    "category": "Fruits"
  },
  {
    "word": "dragonfruit",
    "category": "Fruits"
  },
  {
    "word": "durian",
    "category": "Fruits"
  },
  {
    "word": "eggplant",
    "category": "Fruits"
  },
  {
    "word": "elderberry",
    "category": "Fruits"
  },
  {
    "word": "feijoa",
    "category": "Fruits"
  },
  {
    "word": "fig",
    "category": "Fruits"
  },
  {
    "word": "goji berry",
    "category": "Fruits"
  },
  {
    "word": "gooseberry",
    "category": "Fruits"
  },
  {
    "word": "grape",
    "category": "Fruits"
  },
  {
    "word": "grapefruit",
    "category": "Fruits"
  },
  {
    "word": "guava",
    "category": "Fruits"
  },
  {
    "word": "honeydew",
    "category": "Fruits"
  },
  {
    "word": "huckleberry",
    "category": "Fruits"
  },
  {
    "word": "jackfruit",
    "category": "Fruits"
  },
  {
    "word": "jambul",
    "category": "Fruits"
  },
  {
    "word": "jujube",
    "category": "Fruits"
  },
  {
    "word": "kiwi fruit",
    "category": "Fruits"
  },
  {
    "word": "kumquat",
    "category": "Fruits"
  },
  {
    "word": "lemon",
    "category": "Fruits"
  },
  {
    "word": "lime",
    "category": "Fruits"
  },
  {
    "word": "loquat",
    "category": "Fruits"
  },
  {
    "word": "lychee",
    "category": "Fruits"
  },
  {
    "word": "mandarine",
    "category": "Fruits"
  },
  {
    "word": "mango",
    "category": "Fruits"
  },
  {
    "word": "mulberry",
    "category": "Fruits"
  },
  {
    "word": "nectarine",
    "category": "Fruits"
  },
  {
    "word": "nut",
    "category": "Fruits"
  },
  {
    "word": "olive",
    "category": "Fruits"
  },
  {
    "word": "orange",
    "category": "Fruits"
  },
  {
    "word": "pamelo",
    "category": "Fruits"
  },
  {
    "word": "papaya",
    "category": "Fruits"
  },
  {
    "word": "passionfruit",
    "category": "Fruits"
  },
  {
    "word": "peach",
    "category": "Fruits"
  },
  {
    "word": "pear",
    "category": "Fruits"
  },
  {
    "word": "persimmon",
    "category": "Fruits"
  },
  {
    "word": "physalis",
    "category": "Fruits"
  },
  {
    "word": "pineapple",
    "category": "Fruits"
  },
  {
    "word": "plum",
    "category": "Fruits"
  },
  {
    "word": "pomegranate",
    "category": "Fruits"
  },
  {
    "word": "pomelo",
    "category": "Fruits"
  },
  {
    "word": "purple mangosteen",
    "category": "Fruits"
  },
  {
    "word": "quince",
    "category": "Fruits"
  },
  {
    "word": "raisin",
    "category": "Fruits"
  },
  {
    "word": "rambutan",
    "category": "Fruits"
  },
  {
    "word": "raspberry",
    "category": "Fruits"
  },
  {
    "word": "redcurrant",
    "category": "Fruits"
  },
  {
    "word": "rock melon",
    "category": "Fruits"
  },
  {
    "word": "salal berry",
    "category": "Fruits"
  },
  {
    "word": "satsuma",
    "category": "Fruits"
  },
  {
    "word": "star fruit",
    "category": "Fruits"
  },
  {
    "word": "strawberry",
    "category": "Fruits"
  },
  {
    "word": "tamarillo",
    "category": "Fruits"
  },
  {
    "word": "tangerine",
    "category": "Fruits"
  },
  {
    "word": "tomato",
    "category": "Fruits"
  },
  {
    "word": "ugli fruit",
    "category": "Fruits"
  },
  {
    "word": "watermelon",
    "category": "Fruits"
  },
  {
    "word": "javascript",
    "category": "Technology"
  },
  {
    "word": "algorithm",
    "category": "Technology"
  },
  {
    "word": "database",
    "category": "Technology"
  },
  {
    "word": "framework",
    "category": "Technology"
  },
  {
    "word": "encryption",
    "category": "Technology"
  },
  {
    "word": "bandwidth",
    "category": "Technology"
  },
  {
    "word": "repository",
    "category": "Technology"
  },
  {
    "word": "kubernetes",
    "category": "Technology"
  },
  {
    "word": "quesadilla",
    "category": "Food"
  },
  {
    "word": "bruschetta",
    "category": "Food"
  },
  {
    "word": "prosciutto",
    "category": "Food"
  },
  {
    "word": "chimichanga",
    "category": "Food"
  },
  {
    "word": "guacamole",
    "category": "Food"
  },
  {
    "word": "croissant",
    "category": "Food"
  },
  {
    "word": "gazpacho",
    "category": "Food"
  },
  {
    "word": "edamame",
    "category": "Food"
  },
  {
    "word": "photosynthesis",
    "category": "Science"
  },
  {
    "word": "chromosome",
    "category": "Science"
  },
  {
    "word": "atmosphere",
    "category": "Science"
  },
  {
    "word": "hypothesis",
    "category": "Science"
  },
  {
    "word": "telescope",
    "category": "Science"
  },
  {
    "word": "molecule",
    "category": "Science"
  },
  {
    "word": "evolution",
    "category": "Science"
  },
  {
    "word": "radiation",
    "category": "Science"
  },
  {
    "word": "inception",
    "category": "Movies"
  },
  {
    "word": "parasite",
    "category": "Movies"
  },
  {
    "word": "interstellar",
    "category": "Movies"
  },
  {
    "word": "labyrinth",
    "category": "Movies"
  },
  {
    "word": "beetlejuice",
    "category": "Movies"
  },
  {
    "word": "doppelganger",
    "category": "Movies"
  },
  {
    "word": "pulp fiction",
    "category": "Movies"
  },
  {
    "word": "frankenstein",
    "category": "Movies"
  },
  {
    "word": "badminton",
    "category": "Sports"
  },
  {
    "word": "volleyball",
    "category": "Sports"
  },
  {
    "word": "gymnastics",
    "category": "Sports"
  },
  {
    "word": "skateboard",
    "category": "Sports"
  },
  {
    "word": "marathon",
    "category": "Sports"
  },
  {
    "word": "wrestling",
    "category": "Sports"
  },
  {
    "word": "lacrosse",
    "category": "Sports"
  },
  {
    "word": "fencing",
    "category": "Sports"
  }
];
