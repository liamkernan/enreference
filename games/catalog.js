const puzzleCatalog = {
  "epoch": "2026-12-02",
  "dates": {},
  "games": {
    "frame": [
      {
        "id": "cohen-baldy",
        "answer": "Leonard Cohen",
        "aliases": ["Cohen", "Leonard Norman Cohen"],
        "image": "images/cohen.jpg",
        "focus": [48, 79],
        "descriptions": ["A sliver of a shoe beneath black cloth.", "A sneaker under the hem of a dark robe.", "Dark robes and sneakers on a rock.", "A robed figure outdoors against snowy mountains.", "A Canadian poet and musician stands in monastic robes among snowy mountains."],
        "detail": "Leonard Cohen in his Mount Baldy years, the subject of Issue 002.",
        "source": "article.html#artifacts"
      },
      {
        "id": "starry-night",
        "answer": "The Starry Night",
        "aliases": ["Starry Night", "La Nuit étoilée"],
        "image": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Starry_Night.webp",
        "focus": [50, 33],
        "descriptions": ["Thick blue and white brushstrokes curl together.", "Yellow points of light sit inside ripples of blue.", "A broad spiral arcs across the sky.", "A tall, dark cypress rises over a village.", "A village sits beneath the swirling sky Vincent van Gogh painted in 1889."],
        "detail": "The Starry Night by Vincent van Gogh, 1889.",
        "source": "https://commons.wikimedia.org/wiki/File:Starry_Night.webp"
      },
      {
        "id": "pearl-earring",
        "answer": "Girl with a Pearl Earring",
        "aliases": ["The Girl with a Pearl Earring", "Girl with the Pearl Earring", "Meisje met de parel"],
        "image": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Girl_with_a_Pearl_Earring.jpg",
        "focus": [62, 39],
        "descriptions": ["Folded blue fabric against deep shadow.", "A bright blue head covering catches the light.", "A figure’s face turns over one shoulder.", "A bright drop earring hangs beside the blue and yellow fabric.", "A young woman turns toward the viewer in a painting by Johannes Vermeer."],
        "detail": "Girl with a Pearl Earring by Johannes Vermeer, c. 1665.",
        "source": "https://commons.wikimedia.org/wiki/File:Girl_with_a_Pearl_Earring.jpg"
      },
      {
        "id": "great-wave",
        "answer": "The Great Wave off Kanagawa",
        "aliases": ["Great Wave off Kanagawa", "The Great Wave", "Great Wave", "Under the Wave off Kanagawa", "Kanagawa-oki nami ura"],
        "image": "https://upload.wikimedia.org/wikipedia/commons/0/0a/The_Great_Wave_off_Kanagawa.jpg",
        "focus": [36, 30],
        "descriptions": ["White shapes curl away from a patch of dark blue.", "White foam breaks into claw-like points.", "A wave crests over narrow wooden boats.", "A small mountain sits far below the wave’s crest.", "Hokusai’s woodblock print shows boats beneath a towering wave with Mount Fuji in the distance."],
        "detail": "The Great Wave off Kanagawa by Katsushika Hokusai, c. 1831.",
        "source": "https://commons.wikimedia.org/wiki/File:The_Great_Wave_off_Kanagawa.jpg"
      }
    ],
    "needle": [
      {
        "id": "fur-elise",
        "answer": "Für Elise",
        "aliases": ["Fur Elise", "For Elise", "Bagatelle in A Minor", "WoO 59"],
        "audio": "games/media/fur-elise.mp3",
        "description": "A piano melody rocking between two adjacent notes.",
        "hints": ["A solo piano bagatelle.", "The key is A minor.", "The composer was born in Bonn.", "Its catalog number is WoO 59.", "The composer is Ludwig van Beethoven."],
        "detail": "Für Elise, a piano bagatelle by Ludwig van Beethoven. A synthesized performance from the score.",
        "source": "https://github.com/KyleSerbov/midi-piano/blob/main/midi/fur-elise.mid"
      },
      {
        "id": "gymnopedie",
        "answer": "Gymnopédie No. 1",
        "aliases": ["Gymnopedie 1", "First Gymnopedie", "Gymnopedie Number 1", "Gymnopedie No 1"],
        "audio": "games/media/gymnopedie-no1.mp3",
        "description": "A slow, widely spaced piano melody over alternating chords.",
        "hints": ["A slow piece for solo piano.", "It moves in 3/4 time.", "It dates to 1888.", "It’s the first of a set of three.", "The composer is Erik Satie."],
        "detail": "Gymnopédie No. 1 by Erik Satie. A synthesized performance from the score.",
        "source": "https://github.com/KyleSerbov/midi-piano/blob/main/midi/gymnopedie-no1.mid"
      },
      {
        "id": "entertainer",
        "answer": "The Entertainer",
        "aliases": ["Entertainer", "The Entertainer A Rag Time Two Step"],
        "audio": "games/media/the-entertainer.mp3",
        "description": "A syncopated piano melody over a steady bass.",
        "hints": ["A rag for solo piano.", "It was published in 1902.", "The composer also wrote Maple Leaf Rag.", "It features in the 1973 film The Sting.", "The composer is Scott Joplin."],
        "detail": "The Entertainer by Scott Joplin, published in 1902. A synthesized performance from the score.",
        "source": "https://github.com/KyleSerbov/midi-piano/blob/main/midi/the-entertainer.mid"
      },
      {
        "id": "e-minor-prelude",
        "answer": "Prelude in E minor, Op. 28, No. 4",
        "aliases": ["Prelude in E minor", "Prelude Op 28 No 4", "Chopin Prelude in E minor", "Op 28 No 4", "Chopin Prelude No 4"],
        "audio": "games/media/chopin-prelude-op28-no4.mp3",
        "description": "Slow piano chords descend under a quiet melody.",
        "hints": ["A prelude for solo piano.", "The key is E minor.", "It is the fourth in a set of 24.", "The set is Op. 28.", "The composer is Frédéric Chopin."],
        "detail": "Prelude in E minor, Op. 28, No. 4 by Frédéric Chopin. A synthesized performance from the score.",
        "source": "https://github.com/KyleSerbov/midi-piano/blob/main/midi/chopin-prelude-op28-no4.mid"
      },
      {
        "id": "clair-de-lune",
        "answer": "Clair de lune",
        "aliases": ["Moonlight", "Clair de Lune Debussy"],
        "audio": "games/media/clair-de-lune.mp3",
        "description": "A soft piano melody moves through gently shifting harmonies.",
        "hints": ["It’s in D-flat major.", "It is the third movement of a suite.", "It takes its name from a Paul Verlaine poem.", "The suite is Suite bergamasque.", "The composer is Claude Debussy."],
        "detail": "Clair de lune from Suite bergamasque by Claude Debussy. A synthesized performance from the score.",
        "source": "https://github.com/KyleSerbov/midi-piano/blob/main/midi/clair-de-lune.mid"
      }
    ],
    "where": [
      {
        "id": "baldy",
        "answer": "Mount Baldy Zen Center, California",
        "lat": 34.27, "lon": -117.63, "year": 1994,
        "clue": "A Canadian songwriter trades touring for robes and meditation in the San Gabriel Mountains. Pin the monastery and date the start of his five-year stay.",
        "source": "article.html#artifacts"
      },
      {
        "id": "ellis-island",
        "answer": "Ellis Island, New York Harbor",
        "lat": 40.6995, "lon": -74.0396, "year": 1892,
        "clue": "An immigration station opens on a small island. A teenager named Annie Moore is first through. Where and when?",
        "source": "https://www.nps.gov/elis/learn/historyculture/index.htm"
      },
      {
        "id": "sydney",
        "answer": "Sydney Opera House, Australia",
        "lat": -33.8568, "lon": 151.2153, "year": 1973,
        "clue": "White tiled shells rise above a harbor. A queen opens the arts venue designed by Danish architect Jørn Utzon. Pin it and date the opening.",
        "source": "https://www.sydneyoperahouse.com/our-story"
      },
      {
        "id": "eiffel",
        "answer": "Eiffel Tower, Paris",
        "lat": 48.8584, "lon": 2.2945, "year": 1889,
        "clue": "An iron tower built for a world’s fair briefly becomes the tallest structure on Earth. Pin it and date the fair.",
        "source": "https://www.toureiffel.paris/en/the-monument/history"
      },
      {
        "id": "woodstock",
        "answer": "Bethel, New York",
        "lat": 41.7015, "lon": -74.8802, "year": 1969,
        "clue": "A dairy farm hosts a festival billed as three days of peace and music. Jimi Hendrix plays on Monday morning. Pin the farm and date the festival.",
        "source": "https://www.bethelwoodscenter.org/museum"
      }
    ],
    "final": [
      {
        "id": "train-robbery",
        "answer": "The Great Train Robbery",
        "aliases": ["Great Train Robbery", "The Great Train Robbery 1903"],
        "image": "https://upload.wikimedia.org/wikipedia/commons/d/db/The_Great_Train_Robbery_0021.jpg",
        "description": "In a close-up, a man in a wide-brimmed hat points a revolver straight at the camera.",
        "hints": ["Decade: 1900s.", "Director: Edwin S. Porter."],
        "detail": "The Great Train Robbery, directed by Edwin S. Porter, 1903.",
        "source": "https://commons.wikimedia.org/wiki/File:The_Great_Train_Robbery_0021.jpg"
      },
      {
        "id": "a-trip-to-the-moon",
        "answer": "A Trip to the Moon",
        "aliases": ["Trip to the Moon", "Le Voyage dans la Lune", "Voyage dans la Lune"],
        "image": "https://upload.wikimedia.org/wikipedia/commons/c/cd/Trip_to_the_Moon_Statue_Color.jpg",
        "description": "A hand-colored tableau shows a crowd gathered around a statue of an explorer with a pointing arm.",
        "hints": ["Decade: 1900s.", "Director: Georges Méliès."],
        "detail": "A Trip to the Moon, directed by Georges Méliès, 1902. This frame is from the closing celebration.",
        "source": "https://commons.wikimedia.org/wiki/File:Trip_to_the_Moon_Statue_Color.jpg"
      },
      {
        "id": "the-kiss",
        "answer": "The Kiss",
        "aliases": ["May Irwin Kiss", "The May Irwin Kiss", "Kiss", "The Kiss 1896"],
        "image": "https://upload.wikimedia.org/wikipedia/commons/8/84/May_Irwin_John_C._Rice_Kiss_1896.jpg",
        "description": "Two formally dressed stage performers lean close, cheek to cheek, in a tight black-and-white shot.",
        "hints": ["Decade: 1890s.", "Director: William Heise, for the Edison company."],
        "detail": "The Kiss, also known as the May Irwin Kiss, filmed by William Heise in 1896.",
        "source": "https://commons.wikimedia.org/wiki/File:May_Irwin_John_C._Rice_Kiss_1896.jpg"
      }
    ]
  }
};
