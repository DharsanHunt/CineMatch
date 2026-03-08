import inceptionPoster from "../Movie_Poster/Inception.png";
import darkKnightPoster from "../Movie_Poster/The dark knight.jpg";
import interstellarPoster from "../Movie_Poster/Interstellar.png";
import pulpFictionPoster from "../Movie_Poster/Pulp Fiction.webp";
import matrixPoster from "../Movie_Poster/The Matrix.jpg";
import forrestGumpPoster from "../Movie_Poster/Forrest Gump.jpg";
import shawshankPoster from "../Movie_Poster/the shawshank redemption.jpg";
import fightClubPoster from "../Movie_Poster/fight club.jpg";
import spiritedAwayPoster from "../Movie_Poster/Spirited Away.jpg";
import notebookPoster from "../Movie_Poster/The Notebook.jpg";
import madMaxPoster from "../Movie_Poster/Mad Max Fury Road.jpg";
import conjuringPoster from "../Movie_Poster/The Conjuring.jpg";
import laLaLandPoster from "../Movie_Poster/La La Land.jpg";
import endgamePoster from "../Movie_Poster/Avengers Endgame.jpg";
import toyStoryPoster from "../Movie_Poster/Toy Story.jpg";
import silenceLambsPoster from "../Movie_Poster/The Silence of the Lambs.jpg";
import godfatherPoster from "../Movie_Poster/The Godfather.png";
import getOutPoster from "../Movie_Poster/Get Out.jpg";
import yourNamePoster from "../Movie_Poster/Your Name.jpg";
import johnWickPoster from "../Movie_Poster/John Wick.webp";
import grandBudapestPoster from "../Movie_Poster/The Grand Budapest Hotel.jpg";
import bladeRunnerPoster from "../Movie_Poster/Blade Runner 2049.jpg";
import superbadPoster from "../Movie_Poster/Superbad.jpg";
import hereditaryPoster from "../Movie_Poster/Hereditary.jpg";
import titanicPoster from "../Movie_Poster/Titanic.jpg";
import whiplashPoster from "../Movie_Poster/Whiplash.jpg";
import spiderVersePoster from "../Movie_Poster/Spider-Man Into the Spider-Verse.png";
import hangoverPoster from "../Movie_Poster/The Hangover.jpg";
import arrivalPoster from "../Movie_Poster/Arrival.jpg";
import prestigePoster from "../Movie_Poster/The Prestige.jpg";
import cocoPoster from "../Movie_Poster/Coco.jpeg";
import quietPlacePoster from "../Movie_Poster/A Quiet Place.jpg";
import pridePrejudicePoster from "../Movie_Poster/Pride and Prejudice.jpg";
import djangoPoster from "../Movie_Poster/Django Unchained.jpg";
import stepBrothersPoster from "../Movie_Poster/Step Brothers.jpg";
import dunePoster from "../Movie_Poster/Dune.jpg";
import exorcistPoster from "../Movie_Poster/The Exorcist.jpg";
import eternalSunshinePoster from "../Movie_Poster/Eternal Sunshine of the Spotless Mind.jpg";
import eeaaoPoster from "../Movie_Poster/Everything Everywhere All at Once.jpg";
import parasitePoster from "../Movie_Poster/parasite.jpg";

const movies = [
  {
    id: 1,
    title: "Inception",
    genre: "Sci-Fi",
    rating: 8.8,
    year: 2010,
    runtime: "148 min",
    poster: inceptionPoster,
    description:
      "A skilled thief who steals secrets from people's dreams is offered a chance to have his criminal record erased if he can successfully perform inception — planting an idea in someone's subconscious.",
    tags: ["mind-bending", "dreams", "heist", "thriller"],
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Tom Hardy", "Elliot Page"],
  },
  {
    id: 2,
    title: "The Dark Knight",
    genre: "Action",
    rating: 9.0,
    year: 2008,
    runtime: "152 min",
    poster: darkKnightPoster,
    description:
      "When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    tags: ["superhero", "crime", "dark", "iconic"],
    director: "Christopher Nolan",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
  },
  {
    id: 3,
    title: "Interstellar",
    genre: "Sci-Fi",
    rating: 8.6,
    year: 2014,
    runtime: "169 min",
    poster: interstellarPoster,
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival as Earth becomes uninhabitable.",
    tags: ["space", "time", "emotional", "epic"],
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
  },
  {
    id: 4,
    title: "Pulp Fiction",
    genre: "Drama",
    rating: 8.9,
    year: 1994,
    runtime: "154 min",
    poster: pulpFictionPoster,
    description:
      "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    tags: ["crime", "nonlinear", "cult-classic", "dialogue"],
    director: "Quentin Tarantino",
    cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson"],
  },
  {
    id: 5,
    title: "The Matrix",
    genre: "Sci-Fi",
    rating: 8.7,
    year: 1999,
    runtime: "136 min",
    poster: matrixPoster,
    description:
      "A computer programmer discovers that reality as he knows it is a simulation created by machines, and joins a rebellion to break free.",
    tags: ["cyberpunk", "action", "philosophy", "iconic"],
    director: "The Wachowskis",
    cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
  },
  {
    id: 6,
    title: "Forrest Gump",
    genre: "Drama",
    rating: 8.8,
    year: 1994,
    runtime: "142 min",
    poster: forrestGumpPoster,
    description:
      "The story of a man with a low IQ who accomplishes great things in his life, and serves as a witness to and participant in many of the defining events of the 20th century.",
    tags: ["heartwarming", "history", "inspirational", "classic"],
    director: "Robert Zemeckis",
    cast: ["Tom Hanks", "Robin Wright", "Gary Sinise"],
  },
  {
    id: 7,
    title: "The Shawshank Redemption",
    genre: "Drama",
    rating: 9.3,
    year: 1994,
    runtime: "142 min",
    poster: shawshankPoster,
    description:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    tags: ["prison", "hope", "friendship", "masterpiece"],
    director: "Frank Darabont",
    cast: ["Tim Robbins", "Morgan Freeman"],
  },
  {
    id: 8,
    title: "Fight Club",
    genre: "Thriller",
    rating: 8.8,
    year: 1999,
    runtime: "139 min",
    poster: fightClubPoster,
    description:
      "An insomniac office worker and a soap maker form an underground fight club that evolves into something much more dangerous.",
    tags: ["twist", "psychological", "dark", "cult-classic"],
    director: "David Fincher",
    cast: ["Brad Pitt", "Edward Norton", "Helena Bonham Carter"],
  },
  {
    id: 9,
    title: "Spirited Away",
    genre: "Animation",
    rating: 8.6,
    year: 2001,
    runtime: "125 min",
    poster: spiritedAwayPoster,
    description:
      "During her family's move to the suburbs, a young girl wanders into a world of spirits and must find a way to free herself and her parents.",
    tags: ["fantasy", "japanese", "magical", "coming-of-age"],
    director: "Hayao Miyazaki",
    cast: ["Rumi Hiiragi", "Miyu Irino"],
  },
  {
    id: 10,
    title: "The Notebook",
    genre: "Romance",
    rating: 7.8,
    year: 2004,
    runtime: "123 min",
    poster: notebookPoster,
    description:
      "A poor young man falls in love with a rich girl, and their love endures through the years despite obstacles and separation.",
    tags: ["love-story", "emotional", "classic-romance", "tearjerker"],
    director: "Nick Cassavetes",
    cast: ["Ryan Gosling", "Rachel McAdams"],
  },
  {
    id: 11,
    title: "Mad Max: Fury Road",
    genre: "Action",
    rating: 8.1,
    year: 2015,
    runtime: "120 min",
    poster: madMaxPoster,
    description:
      "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search of her homeland with the aid of a group of prisoners.",
    tags: ["post-apocalyptic", "chase", "intense", "visual-masterpiece"],
    director: "George Miller",
    cast: ["Tom Hardy", "Charlize Theron"],
  },
  {
    id: 12,
    title: "The Conjuring",
    genre: "Horror",
    rating: 7.5,
    year: 2013,
    runtime: "112 min",
    poster: conjuringPoster,
    description:
      "Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse.",
    tags: ["supernatural", "scary", "based-on-true-story", "suspense"],
    director: "James Wan",
    cast: ["Vera Farmiga", "Patrick Wilson"],
  },
  {
    id: 13,
    title: "La La Land",
    genre: "Romance",
    rating: 8.0,
    year: 2016,
    runtime: "128 min",
    poster: laLaLandPoster,
    description:
      "A jazz musician and an aspiring actress fall in love while pursuing their dreams in Los Angeles.",
    tags: ["musical", "bittersweet", "beautiful", "dreams"],
    director: "Damien Chazelle",
    cast: ["Ryan Gosling", "Emma Stone"],
  },
  {
    id: 14,
    title: "Avengers: Endgame",
    genre: "Action",
    rating: 8.4,
    year: 2019,
    runtime: "181 min",
    poster: endgamePoster,
    description:
      "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos's actions and restore balance to the universe.",
    tags: ["superhero", "epic", "emotional", "finale"],
    director: "Russo Brothers",
    cast: ["Robert Downey Jr.", "Chris Evans", "Scarlett Johansson"],
  },
  {
    id: 15,
    title: "Parasite",
    genre: "Thriller",
    rating: 8.5,
    year: 2019,
    runtime: "132 min",
    poster: parasitePoster,
    description:
      "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    tags: ["social-commentary", "twists", "dark-comedy", "masterpiece"],
    director: "Bong Joon-ho",
    cast: ["Song Kang-ho", "Choi Woo-shik"],
  },
  {
    id: 16,
    title: "Toy Story",
    genre: "Animation",
    rating: 8.3,
    year: 1995,
    runtime: "81 min",
    poster: toyStoryPoster,
    description:
      "A cowboy doll is profoundly threatened and jealous when a new spaceman figure supplants him as top toy in a boy's room.",
    tags: ["pixar", "friendship", "adventure", "family"],
    director: "John Lasseter",
    cast: ["Tom Hanks", "Tim Allen"],
  },
  {
    id: 17,
    title: "The Silence of the Lambs",
    genre: "Thriller",
    rating: 8.6,
    year: 1991,
    runtime: "118 min",
    poster: silenceLambsPoster,
    description:
      "A young FBI cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer.",
    tags: ["psychological", "suspense", "iconic", "crime"],
    director: "Jonathan Demme",
    cast: ["Jodie Foster", "Anthony Hopkins"],
  },
  {
    id: 18,
    title: "The Godfather",
    genre: "Drama",
    rating: 9.2,
    year: 1972,
    runtime: "175 min",
    poster: godfatherPoster,
    description:
      "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant youngest son.",
    tags: ["mafia", "family", "power", "classic"],
    director: "Francis Ford Coppola",
    cast: ["Marlon Brando", "Al Pacino", "James Caan"],
  },
  {
    id: 19,
    title: "Get Out",
    genre: "Horror",
    rating: 7.7,
    year: 2017,
    runtime: "104 min",
    poster: getOutPoster,
    description:
      "A young African American visits his white girlfriend's parents for the weekend, where his simmering uneasiness about their reception turns to terror.",
    tags: ["social-thriller", "suspense", "smart", "horror"],
    director: "Jordan Peele",
    cast: ["Daniel Kaluuya", "Allison Williams"],
  },
  {
    id: 20,
    title: "Your Name",
    genre: "Animation",
    rating: 8.4,
    year: 2016,
    runtime: "106 min",
    poster: yourNamePoster,
    description:
      "Two teenagers share a profound, magical connection upon discovering they are swapping bodies, and embark on a quest to meet each other.",
    tags: ["anime", "romance", "beautiful", "emotional"],
    director: "Makoto Shinkai",
    cast: ["Ryunosuke Kamiki", "Mone Kamishiraishi"],
  },
  {
    id: 21,
    title: "John Wick",
    genre: "Action",
    rating: 7.4,
    year: 2014,
    runtime: "101 min",
    poster: johnWickPoster,
    description:
      "An ex-hitman comes out of retirement to track down the gangsters that killed his dog and took everything from him.",
    tags: ["revenge", "stylish", "gun-fu", "intense"],
    director: "Chad Stahelski",
    cast: ["Keanu Reeves", "Michael Nyqvist"],
  },
  {
    id: 22,
    title: "The Grand Budapest Hotel",
    genre: "Comedy",
    rating: 8.1,
    year: 2014,
    runtime: "99 min",
    poster: grandBudapestPoster,
    description:
      "A writer encounters the owner of an aging hotel, who tells him of his early years serving as a lobby boy and his relationship with the hotel's legendary concierge.",
    tags: ["quirky", "visually-stunning", "witty", "adventure"],
    director: "Wes Anderson",
    cast: ["Ralph Fiennes", "Tony Revolori"],
  },
  {
    id: 23,
    title: "Blade Runner 2049",
    genre: "Sci-Fi",
    rating: 8.0,
    year: 2017,
    runtime: "164 min",
    poster: bladeRunnerPoster,
    description:
      "A young blade runner discovers a long-buried secret that has the potential to plunge what's left of society into chaos.",
    tags: ["dystopian", "neo-noir", "philosophical", "visual-masterpiece"],
    director: "Denis Villeneuve",
    cast: ["Ryan Gosling", "Harrison Ford"],
  },
  {
    id: 24,
    title: "Superbad",
    genre: "Comedy",
    rating: 7.6,
    year: 2007,
    runtime: "113 min",
    poster: superbadPoster,
    description:
      "Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-fueled party goes awry.",
    tags: ["teen", "hilarious", "coming-of-age", "party"],
    director: "Greg Mottola",
    cast: ["Jonah Hill", "Michael Cera"],
  },
  {
    id: 25,
    title: "Hereditary",
    genre: "Horror",
    rating: 7.3,
    year: 2018,
    runtime: "127 min",
    poster: hereditaryPoster,
    description:
      "A grieving family is haunted by tragic and disturbing occurrences after the death of their secretive grandmother.",
    tags: ["disturbing", "supernatural", "family", "terrifying"],
    director: "Ari Aster",
    cast: ["Toni Collette", "Alex Wolff"],
  },
  {
    id: 26,
    title: "Titanic",
    genre: "Romance",
    rating: 7.9,
    year: 1997,
    runtime: "194 min",
    poster: titanicPoster,
    description:
      "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated Titanic.",
    tags: ["epic", "tragedy", "love-story", "historical"],
    director: "James Cameron",
    cast: ["Leonardo DiCaprio", "Kate Winslet"],
  },
  {
    id: 27,
    title: "Whiplash",
    genre: "Drama",
    rating: 8.5,
    year: 2014,
    runtime: "106 min",
    poster: whiplashPoster,
    description:
      "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by a ruthless instructor.",
    tags: ["intense", "music", "ambition", "psychological"],
    director: "Damien Chazelle",
    cast: ["Miles Teller", "J.K. Simmons"],
  },
  {
    id: 28,
    title: "Spider-Man: Into the Spider-Verse",
    genre: "Animation",
    rating: 8.4,
    year: 2018,
    runtime: "117 min",
    poster: spiderVersePoster,
    description:
      "Teen Miles Morales becomes the Spider-Man of his dimension and crosses paths with his counterparts from other universes.",
    tags: ["superhero", "innovative", "colorful", "groundbreaking"],
    director: "Bob Persichetti",
    cast: ["Shameik Moore", "Jake Johnson"],
  },
  {
    id: 29,
    title: "The Hangover",
    genre: "Comedy",
    rating: 7.7,
    year: 2009,
    runtime: "100 min",
    poster: hangoverPoster,
    description:
      "Three buddies wake up from a bachelor party in Las Vegas with no memory of the previous night and the bachelor missing.",
    tags: ["hilarious", "wild", "vegas", "mystery"],
    director: "Todd Phillips",
    cast: ["Bradley Cooper", "Zach Galifianakis", "Ed Helms"],
  },
  {
    id: 30,
    title: "Arrival",
    genre: "Sci-Fi",
    rating: 7.9,
    year: 2016,
    runtime: "116 min",
    poster: arrivalPoster,
    description:
      "A linguist is recruited by the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.",
    tags: ["aliens", "linguistics", "emotional", "mind-bending"],
    director: "Denis Villeneuve",
    cast: ["Amy Adams", "Jeremy Renner"],
  },
  {
    id: 31,
    title: "The Prestige",
    genre: "Thriller",
    rating: 8.5,
    year: 2006,
    runtime: "130 min",
    poster: prestigePoster,
    description:
      "Two rival magicians engage in competitive one-upmanship in an attempt to create the ultimate stage illusion.",
    tags: ["magic", "rivalry", "twist", "obsession"],
    director: "Christopher Nolan",
    cast: ["Hugh Jackman", "Christian Bale"],
  },
  {
    id: 32,
    title: "Coco",
    genre: "Animation",
    rating: 8.4,
    year: 2017,
    runtime: "105 min",
    poster: cocoPoster,
    description:
      "Aspiring musician Miguel enters the Land of the Dead to find his great-great-grandfather and prove his family wrong about music.",
    tags: ["family", "music", "emotional", "beautiful"],
    director: "Lee Unkrich",
    cast: ["Anthony Gonzalez", "Gael García Bernal"],
  },
  {
    id: 33,
    title: "A Quiet Place",
    genre: "Horror",
    rating: 7.5,
    year: 2018,
    runtime: "90 min",
    poster: quietPlacePoster,
    description:
      "In a post-apocalyptic world, a family must navigate their lives in silence to avoid mysterious creatures that hunt by sound.",
    tags: ["survival", "tense", "family", "creatures"],
    director: "John Krasinski",
    cast: ["Emily Blunt", "John Krasinski"],
  },
  {
    id: 34,
    title: "Pride and Prejudice",
    genre: "Romance",
    rating: 7.8,
    year: 2005,
    runtime: "129 min",
    poster: pridePrejudicePoster,
    description:
      "Sparks fly when spirited Elizabeth Bennet meets single, rich, and proud Mr. Darcy in this adaptation of Jane Austen's beloved novel.",
    tags: ["period", "witty", "love-story", "british"],
    director: "Joe Wright",
    cast: ["Keira Knightley", "Matthew Macfadyen"],
  },
  {
    id: 35,
    title: "Django Unchained",
    genre: "Action",
    rating: 8.4,
    year: 2012,
    runtime: "165 min",
    poster: djangoPoster,
    description:
      "With the help of a German bounty hunter, a freed slave sets out to rescue his wife from a brutal Mississippi plantation owner.",
    tags: ["western", "revenge", "stylish", "intense"],
    director: "Quentin Tarantino",
    cast: ["Jamie Foxx", "Christoph Waltz", "Leonardo DiCaprio"],
  },
  {
    id: 36,
    title: "Step Brothers",
    genre: "Comedy",
    rating: 6.9,
    year: 2008,
    runtime: "98 min",
    poster: stepBrothersPoster,
    description:
      "Two aimless middle-aged losers still living at home are forced against their will to become roommates when their parents marry.",
    tags: ["hilarious", "absurd", "quotable", "slapstick"],
    director: "Adam McKay",
    cast: ["Will Ferrell", "John C. Reilly"],
  },
  {
    id: 37,
    title: "Dune",
    genre: "Sci-Fi",
    rating: 8.0,
    year: 2021,
    runtime: "155 min",
    poster: dunePoster,
    description:
      "A noble family becomes embroiled in a war for control over the galaxy's most valuable asset while its heir becomes troubled by visions of a dark future.",
    tags: ["epic", "desert", "political", "visual-masterpiece"],
    director: "Denis Villeneuve",
    cast: ["Timothée Chalamet", "Zendaya", "Oscar Isaac"],
  },
  {
    id: 38,
    title: "The Exorcist",
    genre: "Horror",
    rating: 8.1,
    year: 1973,
    runtime: "122 min",
    poster: exorcistPoster,
    description:
      "When a young girl is possessed by a mysterious entity, her mother seeks the help of two Catholic priests to save her.",
    tags: ["classic", "possession", "terrifying", "supernatural"],
    director: "William Friedkin",
    cast: ["Ellen Burstyn", "Linda Blair"],
  },
  {
    id: 39,
    title: "Eternal Sunshine of the Spotless Mind",
    genre: "Romance",
    rating: 8.3,
    year: 2004,
    runtime: "108 min",
    poster: eternalSunshinePoster,
    description:
      "When their relationship turns sour, a couple undergoes a medical procedure to have each other erased from their memories.",
    tags: ["surreal", "emotional", "unique", "mind-bending"],
    director: "Michel Gondry",
    cast: ["Jim Carrey", "Kate Winslet"],
  },
  {
    id: 40,
    title: "Everything Everywhere All at Once",
    genre: "Sci-Fi",
    rating: 8.0,
    year: 2022,
    runtime: "139 min",
    poster: eeaaoPoster,
    description:
      "A middle-aged Chinese immigrant is swept up in an insane adventure in which she alone can save the multiverse by exploring other universes and connecting with the lives she could have led.",
    tags: ["multiverse", "family", "emotional", "creative"],
    director: "Daniels",
    cast: ["Michelle Yeoh", "Ke Huy Quan", "Stephanie Hsu"],
  },
];

export default movies;
