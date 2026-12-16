/**
 * Generated adventure levels. Written by tools/build-worlds.ts from fixed seeds.
 * Do not edit by hand: change the plan or the generator and run the tool again.
 */
import { LevelDef } from './DATA_Levels';

export const WORLD_GEN: LevelDef[] = [
 {
  "id": 2,
  "name": "Round the Corner",
  "hint": "Two Slides this time. Tap one to turn it.",
  "layout": [
   ". . . . .",
   "A . . . .",
   ". . ~ . .",
   ". . . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 3
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 502002,
  "palette": [
   "white",
   "orange",
   "black",
   "grey"
  ]
 },
 {
  "id": 4,
  "name": "Triple Trouble",
  "hint": "Three boxes, one cat. Copy a copy!",
  "layout": [
   ". . B . .",
   ". . . . .",
   ". . . ~ .",
   "C . . A .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 2,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "copycat",
    "count": 2,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 2,
    "dir": 1
   },
   {
    "type": "copycat",
    "x": 2,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 504000,
  "palette": [
   "white",
   "orange",
   "black",
   "grey"
  ]
 },
 {
  "id": 5,
  "name": "Copy That",
  "hint": "Make two cats, then show one of them the way.",
  "layout": [
   ". . . . .",
   ". . . . .",
   ". . . . .",
   "B . . . .",
   ". # . . .",
   "# . . A ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 2,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 0
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 1
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 505120,
  "palette": [
   "white",
   "orange",
   "black",
   "grey"
  ]
 },
 {
  "id": 6,
  "name": "Scenic Route",
  "hint": "One cat takes the short way. The other one does not.",
  "layout": [
   ". . B . .",
   ". . . . .",
   ". . . . .",
   ". # . . A",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 0
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "copycat",
    "x": 2,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 506120,
  "palette": [
   "white",
   "orange",
   "black",
   "grey"
  ]
 },
 {
  "id": 9,
  "name": "Air Mail",
  "hint": "A bit of everything: turn, copy and throw.",
  "layout": [
   ". . . . #",
   "B . . . .",
   ". ~ . . .",
   ". . . ~ .",
   ". . . A .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 2,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 3
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 0
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 2,
    "y": 2,
    "dir": 3
   },
   {
    "type": "copycat",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 3,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 509014,
  "palette": [
   "white",
   "orange",
   "black",
   "grey"
  ]
 },
 {
  "id": 10,
  "name": "Some Assembly Required",
  "hint": "Turn, turn, copy and throw. You know all of these!",
  "layout": [
   "~ . . A .",
   ". . . . .",
   ". . . ~ .",
   ". . . ~ .",
   ". . . . .",
   ". . B # .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 3
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 0
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 1
   },
   {
    "type": "launcher",
    "x": 3,
    "y": 4,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 510140,
  "palette": [
   "white",
   "orange",
   "black",
   "grey"
  ]
 },
 {
  "id": 17,
  "name": "Two Coats, Please",
  "hint": "Two cats, two colours. One booth each!",
  "layout": [
   ". . A . .",
   ". # . . .",
   ". . . . .",
   ". . . . .",
   ". . . B ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 2,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   },
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "paint",
    "count": 2
   }
  ],
  "solution": [
   {
    "type": "paint",
    "color": "white",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 3,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 702120,
  "palette": [
   "white",
   "orange",
   "black",
   "grey"
  ]
 },
 {
  "id": 18,
  "name": "Fresh Coat",
  "hint": "Paint the cat, then show it the way.",
  "layout": [
   ". . . . .",
   ". . . . .",
   ". . . # .",
   ". . . . A",
   ". . . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "paint",
    "color": "black",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 703000,
  "palette": [
   "white",
   "orange",
   "black",
   "grey"
  ]
 },
 {
  "id": 19,
  "name": "Same Same, but Orange",
  "hint": "Paint one, or paint both? Check the baskets.",
  "layout": [
   ". . . . .",
   ". . . . .",
   ". ~ . # .",
   ". B . . A",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "copycat",
    "count": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "paint",
    "color": "white",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "copycat",
    "x": 2,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 704000,
  "palette": [
   "white",
   "orange",
   "black",
   "grey"
  ]
 },
 {
  "id": 21,
  "name": "Dandelion Season",
  "hint": "Two cats, and both want to be fluffy.",
  "layout": [
   ". . A . .",
   ". . . ~ .",
   ". . . . #",
   ". . . . .",
   ". B . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 2,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   },
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "fluffy": true,
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "fluffy": true,
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "fluff",
    "count": 2
   }
  ],
  "solution": [
   {
    "type": "fluff",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "fluff",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 706120,
  "palette": [
   "white",
   "orange",
   "black",
   "grey"
  ]
 },
 {
  "id": 22,
  "name": "Marigold",
  "hint": "Fluffy AND a new colour, please.",
  "layout": [
   ". . . . .",
   ". . . . .",
   ". . ~ . .",
   ". . . . .",
   ". A . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "fluffy": true,
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "fluff",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "paint",
    "color": "orange",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "fluff",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 707000,
  "palette": [
   "white",
   "orange",
   "black",
   "grey"
  ]
 },
 {
  "id": 23,
  "name": "Fluff on the Wind",
  "hint": "Fluff it, throw it, catch it.",
  "layout": [
   "# . A . .",
   "# . . . .",
   ". . ~ . .",
   ". . # . .",
   ". . . . .",
   ". . . . #"
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "fluffy": true,
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 0
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 3
   },
   {
    "type": "fluff",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "fluff",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 2,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 708003,
  "palette": [
   "white",
   "orange",
   "black",
   "grey"
  ]
 },
 {
  "id": 24,
  "name": "Priority Purr",
  "hint": "Turn, paint and throw. Mind the pond.",
  "layout": [
   ". . A . .",
   ". . . # .",
   "# . # . .",
   ". . ~ . .",
   ". . . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 0
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 3
   },
   {
    "type": "paint",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "paint",
    "color": "orange",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 2,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 709000,
  "palette": [
   "white",
   "orange",
   "black",
   "grey"
  ]
 },
 {
  "id": 25,
  "name": "Flower Power",
  "hint": "Copies, colours and fluff, all together.",
  "layout": [
   "# . . . . .",
   ". . . . . .",
   "~ B # . . .",
   ". . ~ . . .",
   ". . . . . A",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "fluffy": true,
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "fluffy": true,
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 3
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "fluff",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "paint",
    "color": "white",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "fluff",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "copycat",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 710120,
  "palette": [
   "white",
   "orange",
   "black",
   "grey"
  ]
 },
 {
  "id": 32,
  "name": "Second Helping",
  "hint": "From small to LARGE takes two.",
  "layout": [
   ". . # . .",
   ". . . . .",
   ". . # . .",
   ". . . . A",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "white",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 0
   },
   {
    "type": "chonk",
    "count": 2
   }
  ],
  "solution": [
   {
    "type": "chonk",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 514000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 33,
  "name": "Big Soft Blanket",
  "hint": "Bigger and fluffier, please.",
  "layout": [
   ". . . # .",
   ". . . . .",
   ". . . . .",
   ". . . ~ .",
   ". . . . #",
   ". . A . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "fluffy": true,
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "fluff",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "fluff",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 515000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 34,
  "name": "Duvet Day",
  "hint": "Same two machines, longer way to bed.",
  "layout": [
   ". . . . .",
   ". . . . .",
   ". . . . .",
   ". . # . ~",
   ". . . . A",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 1,
    "cats": [
     {
      "color": "black",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "fluffy": true,
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "fluff",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 1
   },
   {
    "type": "fluff",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 516000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 37,
  "name": "Moon Door",
  "hint": "A snack, a portal, and straight to bed.",
  "layout": [
   ". . . . .",
   ". . . . .",
   ". . . # .",
   ". . . . .",
   "~ ~ ~ ~ ~",
   ". . . A ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 0
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "chonk",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "chonk",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 3,
    "y": 3,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 5,
    "dir": 0,
    "pair": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 519005,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 38,
  "name": "Midnight Express",
  "hint": "Fluff, snacks and portals, all together.",
  "layout": [
   ". A # . .",
   ". . . . .",
   ". . . . .",
   ". . . . .",
   ". ~ . . .",
   ". . . . .",
   ". . . # ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 4,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "fluffy": true,
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 3
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "fluff",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 2,
    "y": 4,
    "dir": 3
   },
   {
    "type": "fluff",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 2,
    "y": 1,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 3,
    "dir": 0,
    "pair": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 520002,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 39,
  "name": "Counting Cats",
  "hint": "Two beds, one cat. Who gets the snack?",
  "layout": [
   ". . B . .",
   ". . . . .",
   ". . . . .",
   ". . . # .",
   ". . A . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 2,
    "cats": [
     {
      "color": "grey",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "chonk",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "chonk",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "copycat",
    "x": 2,
    "y": 2,
    "dir": 1
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 511000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 40,
  "name": "Same Dream Twice",
  "hint": "Two cats, but only one portal. Who needs it?",
  "layout": [
   "B . . . .",
   ". # . . .",
   ". . # . .",
   ". . . . .",
   "A . . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 2
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 3,
    "dir": 1
   },
   {
    "type": "teleporter",
    "x": 3,
    "y": 1,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 0,
    "y": 2,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 4,
    "dir": 2
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 512124,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 41,
  "name": "Five More Minutes",
  "hint": "Check the order twice.",
  "layout": [
   ". . . . .",
   ". . . . .",
   "A . . . .",
   ". . . . .",
   "~ . . # .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "large",
      "fluffy": true,
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "fluff",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "fluff",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 2,
    "dir": 2
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "mixed",
  "seed": 721000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 42,
  "name": "Past Curfew",
  "hint": "There is a gap. There is always a gap.",
  "layout": [
   ". . ~ . . .",
   ". . . . . .",
   ". . . . . .",
   ". . ~ # . .",
   "# B . . A ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 3,
     "y": 2
    },
    "dir": 2,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 1,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 1
   }
  ],
  "difficulty": "medium",
  "template": "obstacle",
  "seed": 722000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 43,
  "name": "Sleepwalking",
  "hint": "They come out facing the same way.",
  "layout": [
   ". ~ . . .",
   ". . . . .",
   ". ~ . . #",
   ". # . . .",
   ". . . . .",
   ". . . . .",
   "A . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 1,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "fluffy": true,
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "fluff",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "launcher",
    "x": 1,
    "y": 1,
    "dir": 1
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 4,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 0,
    "y": 0,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "fluff",
    "x": 0,
    "y": 3,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 0,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "teleport",
  "seed": 723000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 44,
  "name": "Under the Bed",
  "hint": "Mind the corners.",
  "layout": [
   ". A # . .",
   ". . # . .",
   ". . . . .",
   ". . # # .",
   ". . . . .",
   ". . B # .",
   ". . # . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "white",
      "size": "large"
     }
    ]
   },
   {
    "pad": {
     "x": 4,
     "y": 4
    },
    "dir": 2,
    "cats": [
     {
      "color": "black",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 3,
    "y": 2,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 4,
    "dir": 1
   }
  ],
  "difficulty": "medium",
  "template": "obstacle",
  "seed": 724000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 45,
  "name": "Lights Out Shuffle",
  "hint": "Here they come!",
  "layout": [
   ". . . . . .",
   ". . ~ . . .",
   ". . . . A .",
   ". . . ~ . .",
   "~ . . . . .",
   ". # . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 2,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     },
     {
      "color": "grey",
      "size": "medium"
     },
     {
      "color": "orange",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "large",
      "fluffy": true,
      "count": 1
     },
     {
      "color": "orange",
      "size": "medium",
      "fluffy": true,
      "count": 2
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "fluff",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "fluff",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "chaos",
  "seed": 725000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 46,
  "name": "Bedhead",
  "hint": "Check the order twice.",
  "layout": [
   ". . . . .",
   ". . . . ~",
   "# . . . .",
   ". . . . .",
   "# . . . .",
   ". . A . .",
   ". . . . #"
  ],
  "doors": [
   {
    "side": "left",
    "at": 5,
    "cats": [
     {
      "color": "white",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "small",
      "fluffy": true,
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "fluff",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 1,
    "y": 5,
    "dir": 3
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 2,
    "dir": 1
   },
   {
    "type": "fluff",
    "x": 2,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 726000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 47,
  "name": "One More Story",
  "hint": "Plan the whole route first.",
  "layout": [
   ". ~ . # A .",
   ". . . . . .",
   ". . . . . .",
   ". . . . . .",
   ". . . . . .",
   ". # . ~ ~ .",
   "# . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 1,
     "y": 6
    },
    "dir": 0,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "fluffy": true,
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "fluff",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "chonk",
    "x": 3,
    "y": 6,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 4,
    "y": 6,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 4,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "fluff",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 727001,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 48,
  "name": "Lullaby Lane",
  "hint": "Every machine earns its place.",
  "layout": [
   ". . . . . .",
   ". . . . . .",
   ". . ~ . A .",
   ". . . . # .",
   ". . # . . .",
   "~ . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "chonk",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 3,
    "y": 5,
    "dir": 2
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 5,
    "dir": 3
   },
   {
    "type": "paint",
    "color": "black",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 728001,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 49,
  "name": "Snooze Button",
  "hint": "Too wet to walk. Go over.",
  "layout": [
   ". . . . . . .",
   ". . . . . . .",
   ". B . . . . .",
   ". # . . . . .",
   ". . . # . . .",
   "A . . . . . .",
   ". . . . . . .",
   ". . . . # . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 1,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 3,
     "y": 3
    },
    "dir": 3,
    "cats": [
     {
      "color": "orange",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 2,
    "y": 1,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 5,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 1,
    "dir": 1
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 2,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 729000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 50,
  "name": "The Big Sleep",
  "hint": "Take it one cat at a time.",
  "layout": [
   ". . # . . .",
   ". . A . . .",
   ". . . . ~ .",
   ". . . . . .",
   ". . # . . .",
   ". . # . . .",
   ". . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "orange",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "fluffy": true,
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "fluff",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "chonk",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 6,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 6,
    "dir": 3
   },
   {
    "type": "fluff",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 1,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 2,
    "y": 3,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "paint",
    "color": "black",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 730000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 52,
  "name": "Signal Boost",
  "hint": "Two space cadets, two pairs of antennas.",
  "layout": [
   ". B . . .",
   ". . . . .",
   "# . . . .",
   ". . . . .",
   ". . A . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "green",
      "size": "small"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 1,
    "cats": [
     {
      "color": "green",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "green",
      "size": "small",
      "gear": [
       "antenna"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "green",
      "size": "small",
      "gear": [
       "antenna"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "antenna",
    "count": 2
   }
  ],
  "solution": [
   {
    "type": "antenna",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "antenna",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 527120,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 56,
  "name": "Tractor Beam",
  "hint": "Same two machines, with a few turns on the way.",
  "layout": [
   ". A . . .",
   ". . . . .",
   "# . ~ . .",
   "# . ~ . .",
   ". . ~ . #",
   ". . . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "purple",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "purple",
      "size": "large",
      "gear": [
       "antenna"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 2
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "antenna",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "fan",
    "x": 2,
    "y": 1,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 5,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 5,
    "dir": 3
   },
   {
    "type": "antenna",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 531000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 59,
  "name": "Clone Wars-ish",
  "hint": "Antennas for one, or for both? Check the orders.",
  "layout": [
   ". . . . .",
   ". . # B .",
   ". . . . .",
   ". . ~ . .",
   ". . # A ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 2,
    "cats": [
     {
      "color": "pink",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "pink",
      "size": "medium",
      "gear": [
       "antenna"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "pink",
      "size": "medium",
      "gear": [
       "antenna"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "antenna",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "antenna",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "copycat",
    "x": 3,
    "y": 2,
    "dir": 1
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 534000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 60,
  "name": "Mothership",
  "hint": "Everything from this world, all together.",
  "layout": [
   ". . . . .",
   "B . . . .",
   ". # . ~ #",
   ". . . ~ .",
   ". . . ~ .",
   ". . . . .",
   ". . . A ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 5,
    "cats": [
     {
      "color": "green",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "green",
      "size": "medium",
      "gear": [
       "antenna"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "green",
      "size": "medium",
      "gear": [
       "antenna"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 3
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 0
   },
   {
    "type": "antenna",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 2,
    "y": 5,
    "dir": 3
   },
   {
    "type": "antenna",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "copycat",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 3,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 535000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 62,
  "name": "Moon Landing",
  "hint": "There is a gap. There is always a gap.",
  "layout": [
   ". # . . .",
   "# . A # .",
   ". . . . .",
   ". ~ ~ . .",
   ". . . . .",
   ". . . . .",
   ". # . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 0,
     "y": 4
    },
    "dir": 0,
    "cats": [
     {
      "color": "green",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "green",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 3,
    "y": 4,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 2,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "obstacle",
  "seed": 737000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 63,
  "name": "Hyperspace Bypass",
  "hint": "They come out facing the same way.",
  "layout": [
   ". . . . .",
   "~ . # . .",
   ". . . . .",
   "~ ~ ~ ~ ~",
   "# . . . A",
   ". . . . #",
   ". . ~ . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "pink",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "pink",
      "size": "large",
      "gear": [
       "antenna"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "antenna",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 3,
    "y": 2,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 4,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "antenna",
    "x": 2,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "teleport",
  "seed": 738000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 64,
  "name": "Space Oddi-kitty",
  "hint": "Count the cats on the order.",
  "layout": [
   ". . B . A .",
   ". # . . . .",
   ". . . . . .",
   ". # . . . .",
   ". . . . . .",
   ". . # . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 3,
     "y": 0
    },
    "dir": 1,
    "cats": [
     {
      "color": "green",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "green",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "green",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 4,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "medium",
  "template": "duplicate",
  "seed": 739000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 65,
  "name": "First Contact",
  "hint": "Here they come!",
  "layout": [
   ". . . . . .",
   ". A . . . .",
   ". # . # . .",
   ". . . . ~ .",
   ". . . . # ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 2,
    "cats": [
     {
      "color": "pink",
      "size": "large"
     },
     {
      "color": "pink",
      "size": "small"
     },
     {
      "color": "pink",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "blue",
      "size": "large",
      "gear": [
       "antenna"
      ],
      "count": 2
     },
     {
      "color": "blue",
      "size": "small",
      "gear": [
       "antenna"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "antenna",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "antenna",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "blue",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 1,
    "dir": 2
   }
  ],
  "difficulty": "medium",
  "template": "chaos",
  "seed": 740002,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 66,
  "name": "Phone Home",
  "hint": "Same cat, different orders.",
  "layout": [
   ". . . . . .",
   ". B . . . .",
   "# . . . . .",
   ". . . . . ~",
   "# . . . . #",
   ". A . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "green",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "blue",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "green",
      "size": "large",
      "gear": [
       "antenna"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "antenna",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 1,
    "y": 3,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "blue",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "antenna",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 741000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 67,
  "name": "Asteroid Belt",
  "hint": "There is a gap. There is always a gap.",
  "layout": [
   ". . . . .",
   "# . B . .",
   ". . ~ . .",
   ". # . . .",
   ". . . . #",
   ". # . . .",
   ". . . A #"
  ],
  "doors": [
   {
    "side": "right",
    "at": 3,
    "cats": [
     {
      "color": "green",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 0,
     "y": 6
    },
    "dir": 3,
    "cats": [
     {
      "color": "green",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "green",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "green",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 0,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "obstacle",
  "seed": 742000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 68,
  "name": "Dish Network",
  "hint": "Every machine earns its place.",
  "layout": [
   ". . . A .",
   ". . # . .",
   ". . . . .",
   ". . # . .",
   ". . . . .",
   ". . . . .",
   "B . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 1,
    "cats": [
     {
      "color": "blue",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 0,
     "y": 2
    },
    "dir": 1,
    "cats": [
     {
      "color": "blue",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "blue",
      "size": "medium",
      "gear": [
       "antenna"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "purple",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "antenna",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "antenna",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 2,
    "dir": 3
   },
   {
    "type": "paint",
    "color": "purple",
    "x": 0,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 743000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 69,
  "name": "Orbital Delivery",
  "hint": "Start with the fussiest box.",
  "layout": [
   ". . . . . .",
   "C . . . A .",
   ". . ~ # # .",
   "B . . . . .",
   ". . . . . .",
   ". . . . ~ #",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "blue",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 5,
     "y": 1
    },
    "dir": 1,
    "cats": [
     {
      "color": "blue",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "purple",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "blue",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "blue",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "chonk",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "purple",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 3,
    "dir": 2
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 744180,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 70,
  "name": "Final Frontier",
  "hint": "One copy can save you a lot of work.",
  "layout": [
   ". . . . . . .",
   ". B # . . . .",
   ". . . . . . #",
   ". . . . # . .",
   ". . . . . . A",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "green",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "purple",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "green",
      "size": "large",
      "gear": [
       "antenna"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "antenna",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "purple",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 4,
    "dir": 3
   },
   {
    "type": "teleporter",
    "x": 2,
    "y": 2,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 4,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "antenna",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 745000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 71,
  "name": "Floaty Business",
  "hint": "Same cat, different orders.",
  "layout": [
   ". . . . . . .",
   ". . # . # # .",
   "C . . . . . #",
   ". # . . . ~ .",
   ". . . . . ~ .",
   ". . . ~ . ~ .",
   ". # . . . . .",
   "B . . . . A ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "blue",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 0,
     "y": 3
    },
    "dir": 1,
    "cats": [
     {
      "color": "green",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "blue",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "green",
      "size": "large",
      "gear": [
       "antenna"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "blue",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "antenna",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "antenna",
    "x": 0,
    "y": 5,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 5,
    "y": 2,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 746001,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 72,
  "name": "Big Bang Theory",
  "hint": "A big one. No rush.",
  "layout": [
   ". . . . . A .",
   ". . ~ . . . .",
   ". . . . ~ . .",
   ". ~ . . . . .",
   ". ~ . . ~ . .",
   ". . . . # . .",
   ". . B . . ~ ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 3,
    "cats": [
     {
      "color": "green",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "purple",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "green",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "chonk",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "purple",
    "x": 4,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
    "dir": 1
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 3,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 747180,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 73,
  "name": "Beam Me Up, Kitty",
  "hint": "Mind where they land.",
  "layout": [
   ". # B . . . .",
   ". . . . . . A",
   ". . . . . . #",
   ". # . ~ . . .",
   ". . . ~ # . .",
   ". . . . . . .",
   ". . . ~ . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 5,
    "cats": [
     {
      "color": "green",
      "size": "large"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 4,
    "cats": [
     {
      "color": "purple",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "green",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "purple",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 6,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "fan",
    "x": 3,
    "y": 5,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 5,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 2,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 2,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 748000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 74,
  "name": "Binary Stars",
  "hint": "Who goes where?",
  "layout": [
   ". . . . . . .",
   ". . . . . . .",
   "# . . . . . .",
   ". . . ~ . . .",
   ". . . . . . #",
   ". . ~ # . . A",
   ". . ~ ~ ~ . B",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "purple",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "purple",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "purple",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 5,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
    "dir": 1
   },
   {
    "type": "copycat",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 1
   },
   {
    "type": "fan",
    "x": 1,
    "y": 6,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 749000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 75,
  "name": "Mission: Impawsible",
  "hint": "Some cats can share a machine.",
  "layout": [
   ". B . . . . .",
   ". . . . ~ . .",
   ". . # . ~ . .",
   ". . . . . . .",
   ". . . . # . .",
   "# . . . . . A",
   ". . . . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "green",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "green",
      "size": "medium",
      "gear": [
       "antenna"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "pink",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "antenna",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "antenna",
    "x": 4,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 3
   },
   {
    "type": "teleporter",
    "x": 5,
    "y": 3,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 3,
    "y": 5,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "paint",
    "color": "pink",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 750000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 77,
  "name": "Spooky Siblings",
  "hint": "Two cats, two different frights.",
  "layout": [
   ". # . B .",
   ". . . . .",
   ". . . . .",
   ". . . . #",
   ". ~ A . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 3,
    "cats": [
     {
      "color": "black",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "form": "ghost",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "large",
      "form": "vampire",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "converter",
    "count": 2
   }
  ],
  "solution": [
   {
    "type": "converter",
    "form": "vampire",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "converter",
    "form": "ghost",
    "x": 2,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 552120,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 83,
  "name": "Cape Expectations",
  "hint": "Two cats, two capes.",
  "layout": [
   ". # . . .",
   ". B . . .",
   ". . . . .",
   ". . A . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "black",
      "size": "small"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 1,
    "cats": [
     {
      "color": "black",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "small",
      "gear": [
       "cloak"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "small",
      "gear": [
       "cloak"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "cloak",
    "count": 2
   }
  ],
  "solution": [
   {
    "type": "cloak",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "cloak",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 558120,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 84,
  "name": "Cloak and Dagger",
  "hint": "A cloak AND wings. Very dramatic.",
  "layout": [
   ". . . . .",
   ". . . . .",
   ". . ~ . .",
   ". . . . .",
   ". . . . .",
   ". . . A ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 1,
    "cats": [
     {
      "color": "red",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "red",
      "size": "medium",
      "gear": [
       "wings",
       "cloak"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "wings",
    "count": 1
   },
   {
    "type": "cloak",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "cloak",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 1
   },
   {
    "type": "wings",
    "x": 3,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 559000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 85,
  "name": "Full Moon Frenzy",
  "hint": "Everything from this world, all together.",
  "layout": [
   ". ~ . . .",
   ". . # . .",
   ". . . . .",
   ". . ~ . .",
   "A . . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "form": "skeleton",
      "gear": [
       "wings",
       "cloak"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 2
   },
   {
    "type": "wings",
    "count": 1
   },
   {
    "type": "cloak",
    "count": 1
   },
   {
    "type": "converter",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "converter",
    "form": "skeleton",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "cloak",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 4,
    "dir": 2
   },
   {
    "type": "wings",
    "x": 2,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 560000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 86,
  "name": "Mirror, Mirror",
  "hint": "The order says more than one.",
  "layout": [
   ". . . . .",
   ". . # ~ .",
   ". . . . .",
   ". . . # .",
   "# . . ~ .",
   ". . . . .",
   "# B . A ."
  ],
  "doors": [
   {
    "pad": {
     "x": 2,
     "y": 6
    },
    "dir": 3,
    "cats": [
     {
      "color": "grey",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "x": 3,
    "y": 2,
    "dir": 1
   }
  ],
  "difficulty": "medium",
  "template": "duplicate",
  "seed": 761000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 87,
  "name": "Bone Appetit",
  "hint": "Twins, but make it fashion.",
  "layout": [
   ". . . . B .",
   ". . . . . #",
   ". . . # . .",
   ". . . . . #",
   ". . . ~ . .",
   ". . . . . .",
   ". . . . A ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "grey",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "small",
      "form": "ghost",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "small",
      "gear": [
       "cloak"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "cloak",
    "count": 1
   },
   {
    "type": "converter",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 4,
    "y": 3,
    "dir": 1
   },
   {
    "type": "converter",
    "form": "ghost",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "cloak",
    "x": 4,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "specialize",
  "seed": 762003,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 88,
  "name": "Secret Passage",
  "hint": "Work backwards from the box.",
  "layout": [
   "# . . . .",
   "A . . . .",
   ". ~ . . #",
   "# . . . .",
   "# B # . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 3,
    "cats": [
     {
      "color": "black",
      "size": "small"
     }
    ]
   },
   {
    "pad": {
     "x": 2,
     "y": 1
    },
    "dir": 1,
    "cats": [
     {
      "color": "black",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 1
   }
  ],
  "difficulty": "medium",
  "template": "obstacle",
  "seed": 763000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 89,
  "name": "Dead Tired",
  "hint": "Try it, watch it, fix it.",
  "layout": [
   ". . . . . .",
   ". . . . . .",
   ". # # ~ . .",
   ". . . . . B",
   ". . . . . .",
   ". . . . . .",
   ". A . . . #"
  ],
  "doors": [
   {
    "side": "right",
    "at": 1,
    "cats": [
     {
      "color": "white",
      "size": "small"
     }
    ]
   },
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "white",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "red",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "gear": [
       "wings"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "wings",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "paint",
    "color": "red",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "wings",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 764000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 90,
  "name": "Monster Mash",
  "hint": "Here they come!",
  "layout": [
   ". . . # .",
   ". . . . .",
   ". . . A .",
   ". . # . .",
   ". . . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 4,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     },
     {
      "color": "white",
      "size": "large"
     },
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "gear": [
       "wings",
       "cloak"
      ],
      "count": 1
     },
     {
      "color": "white",
      "size": "large",
      "gear": [
       "wings",
       "cloak"
      ],
      "count": 1
     },
     {
      "color": "grey",
      "size": "medium",
      "gear": [
       "wings",
       "cloak"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "wings",
    "count": 1
   },
   {
    "type": "cloak",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "wings",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "cloak",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "medium",
  "template": "chaos",
  "seed": 765000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 91,
  "name": "Double Toil",
  "hint": "Some cats can share a machine.",
  "layout": [
   ". # . ~ . .",
   ". . . . . A",
   ". . # . . #",
   ". B . . . .",
   ". . . # . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "form": "ghost",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "converter",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "converter",
    "form": "ghost",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 1
   },
   {
    "type": "chonk",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 766001,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 92,
  "name": "Something's Brewing",
  "hint": "Twins, but make it fashion.",
  "layout": [
   ". # . . .",
   "B . . . .",
   ". . # . .",
   ". . . . .",
   ". . # . .",
   ". . . A .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "red",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "form": "vampire",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "converter",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 3,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "red",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "converter",
    "form": "vampire",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 767000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 93,
  "name": "Ghostly Giant",
  "hint": "Every machine earns its place.",
  "layout": [
   ". . . . .",
   ". A . . .",
   ". # # . .",
   "# . . . .",
   ". . # . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 1,
    "cats": [
     {
      "color": "white",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "form": "ghost",
      "gear": [
       "wings"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "wings",
    "count": 1
   },
   {
    "type": "converter",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "converter",
    "form": "ghost",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 3
   },
   {
    "type": "wings",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 768000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 94,
  "name": "Grave Mistake",
  "hint": "Too wet to walk. Go over.",
  "layout": [
   ". B . . . .",
   ". . . A ~ .",
   "# . # . . .",
   ". . ~ . # .",
   ". . . . . .",
   ". . # . . .",
   ". . ~ ~ . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 0,
     "y": 5
    },
    "dir": 3,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 2,
     "y": 4
    },
    "dir": 0,
    "cats": [
     {
      "color": "black",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 2,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "launcher",
    "x": 0,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 3
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 6,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 6,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 769000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 95,
  "name": "Grand Opening Night",
  "hint": "Take it one cat at a time.",
  "layout": [
   ". . . . . .",
   ". . . . . .",
   ". . # ~ ~ .",
   ". . . . . .",
   ". . # . . .",
   ". . . . . .",
   ". A . . B .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 3,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "gear": [
       "wings"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "form": "skeleton",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "wings",
    "count": 1
   },
   {
    "type": "converter",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 1,
    "y": 3,
    "dir": 1
   },
   {
    "type": "wings",
    "x": 1,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 1,
    "dir": 1
   },
   {
    "type": "converter",
    "form": "skeleton",
    "x": 4,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 770000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 96,
  "name": "Two Coffins, Please",
  "hint": "Split them up!",
  "layout": [
   ". . . . . . .",
   ". . # . . . .",
   ". . . . . . .",
   ". ~ # . . # .",
   ". . . . . . .",
   ". B # . . . A",
   ". . . . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 4,
    "cats": [
     {
      "color": "red",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "red",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "red",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 5,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 4,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 2,
    "dir": 2
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 6,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 6,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 771000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 97,
  "name": "Spirited Away-ish",
  "hint": "Everything you know. All at once.",
  "layout": [
   ". . . . ~ .",
   ". . . . . B",
   ". . # . . .",
   ". . . . . .",
   ". . ~ . . .",
   "A . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "form": "skeleton",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "form": "ghost",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "converter",
    "count": 2
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 3,
    "dir": 1
   },
   {
    "type": "converter",
    "form": "skeleton",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "converter",
    "form": "ghost",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 5,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 772001,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 98,
  "name": "Winging It",
  "hint": "Change one. Leave the other alone.",
  "layout": [
   ". ~ . . . . .",
   ". . . . . . .",
   "# . . . . . .",
   ". ~ ~ . # . .",
   ". ~ . . . . .",
   "~ . ~ . ~ . .",
   ". B . . . A ."
  ],
  "doors": [
   {
    "pad": {
     "x": 3,
     "y": 5
    },
    "dir": 3,
    "cats": [
     {
      "color": "white",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "gear": [
       "wings"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "form": "ghost",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "wings",
    "count": 1
   },
   {
    "type": "converter",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "wings",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "converter",
    "form": "ghost",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 2,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 773001,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 99,
  "name": "Dressed to Chill",
  "hint": "Try it, watch it, fix it.",
  "layout": [
   ". . . . # .",
   "B . . . . .",
   ". . . . . #",
   ". . . . . .",
   ". . . . . .",
   "# . . . . .",
   ". . . . . .",
   ". A . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 4,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   },
   {
    "side": "right",
    "at": 3,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "gear": [
       "cloak"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "form": "ghost",
      "gear": [
       "wings"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "wings",
    "count": 1
   },
   {
    "type": "cloak",
    "count": 1
   },
   {
    "type": "converter",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 3,
    "dir": 3
   },
   {
    "type": "converter",
    "form": "ghost",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "cloak",
    "x": 1,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 1,
    "dir": 2
   },
   {
    "type": "wings",
    "x": 2,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 774000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 100,
  "name": "Family Crypt",
  "hint": "Here they come!",
  "layout": [
   ". . . # ~ . .",
   ". . . . . . A",
   ". . . ~ . . .",
   ". . . . . . .",
   ". . . . . . .",
   ". B # . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 2,
     "y": 4
    },
    "dir": 3,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     },
     {
      "color": "red",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "gear": [
       "wings"
      ],
      "count": 1
     },
     {
      "color": "white",
      "size": "small",
      "gear": [
       "wings"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "gear": [
       "wings"
      ],
      "count": 1
     },
     {
      "color": "red",
      "size": "small",
      "gear": [
       "wings"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "wings",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "wings",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "copycat",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "white",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "chaos",
  "seed": 775001,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 101,
  "name": "Bat Out of Bed",
  "hint": "Start with the fussiest box.",
  "layout": [
   ". . . . . ~",
   ". . # ~ A .",
   ". . . . # .",
   ". . . # # .",
   "# . . . . .",
   ". . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 2,
     "y": 2
    },
    "dir": 1,
    "cats": [
     {
      "color": "red",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "red",
      "size": "medium",
      "form": "vampire",
      "count": 1
     },
     {
      "color": "red",
      "size": "medium",
      "gear": [
       "wings"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "wings",
    "count": 1
   },
   {
    "type": "converter",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "converter",
    "form": "vampire",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 3
   },
   {
    "type": "wings",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 4,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 0,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 0,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 776000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 102,
  "name": "Thrown Out of the Castle",
  "hint": "Twins, but make it fashion.",
  "layout": [
   ". B . . . .",
   ". . . . . .",
   ". . ~ . . #",
   ". . . . . .",
   ". . . . . .",
   ". . . # # .",
   ". . . # . .",
   "# . A # C ."
  ],
  "doors": [
   {
    "pad": {
     "x": 4,
     "y": 4
    },
    "dir": 2,
    "cats": [
     {
      "color": "white",
      "size": "small"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 1,
    "cats": [
     {
      "color": "white",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "gear": [
       "wings"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "form": "skeleton",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "wings",
    "count": 1
   },
   {
    "type": "converter",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 4,
    "dir": 1
   },
   {
    "type": "wings",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "converter",
    "form": "skeleton",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 3,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 777001,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 103,
  "name": "Very Dramatic",
  "hint": "Every machine earns its place.",
  "layout": [
   "# . . . . . .",
   ". ~ # . . . B",
   ". . . . . . #",
   "~ . . # # . .",
   "A . . . . . .",
   ". . . . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 4,
     "y": 4
    },
    "dir": 2,
    "cats": [
     {
      "color": "white",
      "size": "small"
     }
    ]
   },
   {
    "side": "left",
    "at": 5,
    "cats": [
     {
      "color": "black",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "red",
      "size": "large",
      "gear": [
       "cloak"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "cloak",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 5,
    "y": 5,
    "dir": 3
   },
   {
    "type": "cloak",
    "x": 5,
    "y": 3,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 2,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 2,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "red",
    "x": 4,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 778000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 104,
  "name": "The Velvet Room",
  "hint": "Too wet to walk. Go over.",
  "layout": [
   ". . . . . . .",
   "~ A . ~ . B .",
   ". # ~ . . # .",
   ". . # . . # .",
   ". . . . . . .",
   ". ~ . . . . .",
   ". . . . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 0,
     "y": 4
    },
    "dir": 3,
    "cats": [
     {
      "color": "red",
      "size": "medium"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 4,
    "cats": [
     {
      "color": "red",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "red",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "red",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 5,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 3,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 4,
    "dir": 3
   },
   {
    "type": "launcher",
    "x": 0,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 4,
    "dir": 2
   },
   {
    "type": "launcher",
    "x": 2,
    "y": 4,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 1,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 779000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 105,
  "name": "Count Catula's Ball",
  "hint": "Everything you know. All at once.",
  "layout": [
   ". . . B . .",
   ". # . . . .",
   ". . . . # ~",
   ". A # ~ . .",
   ". ~ . ~ . .",
   ". ~ . . . .",
   "C . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 4,
     "y": 6
    },
    "dir": 3,
    "cats": [
     {
      "color": "red",
      "size": "small"
     }
    ]
   },
   {
    "pad": {
     "x": 2,
     "y": 4
    },
    "dir": 1,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "red",
      "size": "small",
      "form": "vampire",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "gear": [
       "cloak"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 2,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "cloak",
    "count": 1
   },
   {
    "type": "converter",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 6,
    "dir": 0
   },
   {
    "type": "converter",
    "form": "vampire",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 6,
    "dir": 3
   },
   {
    "type": "launcher",
    "x": 3,
    "y": 5,
    "dir": 3
   },
   {
    "type": "cloak",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 3,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 780002,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 107,
  "name": "Robo Twins",
  "hint": "Two cats to upgrade.",
  "layout": [
   ". . A . .",
   ". . . . .",
   ". . . . .",
   ". # . . .",
   ". . . B ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 2,
    "cats": [
     {
      "color": "white",
      "size": "large"
     }
    ]
   },
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "orange",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "form": "robot",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "large",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "robot",
    "count": 2
   }
  ],
  "solution": [
   {
    "type": "robot",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 2,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 582120,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 111,
  "name": "Animal Magnetism",
  "hint": "Robot first, magnet second, and mind the corners.",
  "layout": [
   ". . . . .",
   ". . . # .",
   "# . ~ A #",
   ". . ~ . .",
   ". . . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 1,
    "cats": [
     {
      "color": "blue",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "blue",
      "size": "small",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 0
   },
   {
    "type": "magnet",
    "count": 1,
    "dir": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "robot",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 2,
    "y": 1,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 586003,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 113,
  "name": "Extra Compressed",
  "hint": "From large to small takes two.",
  "layout": [
   ". . A . #",
   ". . . . .",
   ". ~ . . .",
   ". . . . .",
   ". . # . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "blue",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "blue",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 3
   },
   {
    "type": "smol",
    "count": 2
   }
  ],
  "solution": [
   {
    "type": "smol",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
    "dir": 3
   },
   {
    "type": "smol",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 588000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 114,
  "name": "Nuts and Bolts",
  "hint": "A small robot, coming right up.",
  "layout": [
   ". . . . .",
   ". . . . .",
   ". . # . .",
   ". . . A .",
   ". . . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 1,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "robot",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 1
   },
   {
    "type": "smol",
    "x": 3,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 589000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 115,
  "name": "System Overlord",
  "hint": "Everything from this world, all together.",
  "layout": [
   ". . . # .",
   ". . . . .",
   ". # . . .",
   ". # . . .",
   ". . . . .",
   ". . # . .",
   ". A . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 3,
    "cats": [
     {
      "color": "blue",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "blue",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 2
   },
   {
    "type": "magnet",
    "count": 1,
    "dir": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "smol",
    "x": 3,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   },
   {
    "type": "robot",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 1,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 590001,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 117,
  "name": "Memory Upgrade",
  "hint": "In one side, out the other.",
  "layout": [
   ". . . . . ~",
   ". . . . . .",
   ". . ~ ~ . .",
   "# # # # # #",
   ". . . . . #",
   "A . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 4,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "magnet",
    "count": 1,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "robot",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 4,
    "y": 2,
    "dir": 2
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 2,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 4,
    "y": 5,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "teleport",
  "seed": 792000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 118,
  "name": "Attraction Ride",
  "hint": "Every machine earns its place.",
  "layout": [
   "# . . ~ .",
   "A . . . .",
   ". . . # .",
   "# # . ~ .",
   ". . . . .",
   ". . . . .",
   ". # . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 4,
    "cats": [
     {
      "color": "white",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "magnet",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "robot",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 3,
    "y": 4,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 2,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "mixed",
  "seed": 793120,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 119,
  "name": "Circuit Maze",
  "hint": "Mind the corners.",
  "layout": [
   ". . # . . .",
   "A . . . . .",
   "# . ~ # . ~",
   ". . . . . #",
   ". # . . . B",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "blue",
      "size": "small"
     }
    ]
   },
   {
    "pad": {
     "x": 4,
     "y": 3
    },
    "dir": 2,
    "cats": [
     {
      "color": "blue",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "blue",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "blue",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "obstacle",
  "seed": 794000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 120,
  "name": "Mass Production",
  "hint": "Here they come!",
  "layout": [
   ". . # . . .",
   ". . . . . .",
   ". . . # . .",
   ". A . . . .",
   ". . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 4,
    "cats": [
     {
      "color": "white",
      "size": "small"
     },
     {
      "color": "grey",
      "size": "small"
     },
     {
      "color": "orange",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "small",
      "form": "robot",
      "count": 2
     },
     {
      "color": "orange",
      "size": "large",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "robot",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 3,
    "dir": 2
   }
  ],
  "difficulty": "medium",
  "template": "chaos",
  "seed": 795000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 121,
  "name": "Pole Position",
  "hint": "Check the order twice.",
  "layout": [
   ". A . . .",
   ". . # . .",
   ". ~ # . .",
   ". # ~ . .",
   ". . . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "blue",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "large",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "magnet",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "chonk",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 4,
    "dir": 2
   },
   {
    "type": "magnet",
    "x": 1,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 796000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 122,
  "name": "Copy and Paste",
  "hint": "Read every order before you build.",
  "layout": [
   ". . . . . .",
   ". # . . . B",
   ". . # . . .",
   ". . . . . .",
   ". . ~ . . .",
   ". . . A . .",
   ". . . ~ . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "orange",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "small",
      "form": "robot",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "blue",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 3,
    "dir": 1
   },
   {
    "type": "robot",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "blue",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 797002,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 123,
  "name": "Colour Printer",
  "hint": "Every machine earns its place.",
  "layout": [
   ". # . . . .",
   "~ . . . . .",
   ". # # ~ ~ .",
   ". # . . . .",
   ". . . # . .",
   ". . . . . .",
   ". A . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 5,
     "y": 4
    },
    "dir": 3,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "blue",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "magnet",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 5,
    "y": 1,
    "dir": 2
   },
   {
    "type": "robot",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "blue",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 1,
    "y": 1,
    "dir": 1
   },
   {
    "type": "smol",
    "x": 1,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 798120,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 124,
  "name": "Firmware Update",
  "hint": "Try it, watch it, fix it.",
  "layout": [
   ". . ~ # . .",
   ". . . . . A",
   ". . # . . B",
   ". . . . # .",
   ". # ~ . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "blue",
      "size": "large"
     }
    ]
   },
   {
    "pad": {
     "x": 3,
     "y": 4
    },
    "dir": 3,
    "cats": [
     {
      "color": "white",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "blue",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "smol",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 3,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 799003,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 125,
  "name": "Mainframe",
  "hint": "Start with the fussiest box.",
  "layout": [
   ". . . . . .",
   ". . # . B .",
   ". . # . # .",
   ". . . . . .",
   ". # . . ~ .",
   ". . . . A .",
   ". . . . # ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 3,
    "cats": [
     {
      "color": "white",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "form": "robot",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "blue",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 3,
    "dir": 1
   },
   {
    "type": "robot",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 5,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "blue",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 800000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 126,
  "name": "Magnetic Field Trip",
  "hint": "Up and over!",
  "layout": [
   ". . . . . . .",
   ". . . . . . .",
   ". . . . # . .",
   "~ . . . . . .",
   ". . . # . . .",
   ". . . # ~ B .",
   ". . # ~ . . A",
   ". . . . . ~ ."
  ],
  "doors": [
   {
    "pad": {
     "x": 2,
     "y": 7
    },
    "dir": 0,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 4,
     "y": 3
    },
    "dir": 2,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   },
   {
    "type": "magnet",
    "count": 1,
    "dir": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 4,
    "y": 7,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 6,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
    "dir": 1
   },
   {
    "type": "robot",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 2,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 801000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 127,
  "name": "Iron Whiskers",
  "hint": "Each box has its own favourite.",
  "layout": [
   ". B . . # . .",
   ". . . . . . .",
   ". . # . . . .",
   ". . ~ ~ . . .",
   ". . . ~ . . .",
   ". . . . . # .",
   ". . . # . . A",
   ". . . . . # ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 5,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "magnet",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 4,
    "y": 5,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 6,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 4,
    "y": 3,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 802000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 128,
  "name": "Maximum Voltage",
  "hint": "Every machine earns its place.",
  "layout": [
   ". . A . . . .",
   ". ~ . ~ . . #",
   ". . . # . . .",
   ". # . # . . .",
   ". . . ~ # . #",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 5,
    "cats": [
     {
      "color": "orange",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "magnet",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "robot",
    "x": 5,
    "y": 1,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 5,
    "y": 4,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 4,
    "dir": 3
   },
   {
    "type": "smol",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 803120,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 129,
  "name": "Cloud Storage",
  "hint": "No door? Make one.",
  "layout": [
   ". A . # . .",
   ". . . # . .",
   ". . # # . .",
   "~ . . # . .",
   ". . # # . .",
   "# . . ~ # .",
   "# . . # . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "blue",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "magnet",
    "count": 1,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "teleporter",
    "x": 2,
    "y": 1,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 5,
    "y": 1,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "robot",
    "x": 5,
    "y": 3,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 5,
    "y": 5,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 5,
    "dir": 3
   },
   {
    "type": "paint",
    "color": "blue",
    "x": 1,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "teleport",
  "seed": 804000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 130,
  "name": "Shift Change",
  "hint": "Here they come!",
  "layout": [
   ". . . . .",
   ". . # ~ .",
   ". . A # .",
   ". . . . .",
   ". . . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "blue",
      "size": "medium"
     },
     {
      "color": "white",
      "size": "large"
     },
     {
      "color": "blue",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "form": "robot",
      "count": 2
     },
     {
      "color": "grey",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "chonk",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "chaos",
  "seed": 805000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 131,
  "name": "Ctrl + C",
  "hint": "Same cat, different orders.",
  "layout": [
   ". . . . # . .",
   "# . . . . . .",
   ". . # . ~ . .",
   ". . . . # . .",
   ". B . . . . .",
   ". . . . . . .",
   ". . . . . A #"
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "orange",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "small",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 1,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 806000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 132,
  "name": "Does Not Compute",
  "hint": "Looks first, or route first? You decide.",
  "layout": [
   ". . . . . . .",
   ". . . . # . .",
   ". . . . . . A",
   ". . . ~ ~ . #",
   ". . . . ~ . .",
   ". . # . ~ . .",
   ". . . . . . .",
   ". . . . # . ~"
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 5,
    "cats": [
     {
      "color": "blue",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "magnet",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "robot",
    "x": 5,
    "y": 4,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 5,
    "y": 3,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 4,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 807004,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 133,
  "name": "Error 404: Cat",
  "hint": "Start with the fussiest box.",
  "layout": [
   ". . . . . . .",
   "B . . . . . .",
   ". . . . . . .",
   ". . # . . . .",
   ". . . . . . .",
   "# . . . . . A",
   ". ~ . . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 2,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "smol",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 1,
    "y": 2,
    "dir": 1
   },
   {
    "type": "smol",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 5,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 1,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 0,
    "y": 4,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "chonk",
    "x": 0,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 808002,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 134,
  "name": "Beep Boop Meow",
  "hint": "Where they split is the trick.",
  "layout": [
   ". C . . B .",
   "~ . . . . .",
   ". . . . . .",
   ". . . . . .",
   ". . # . . .",
   ". . . A . .",
   ". . # . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 2,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 1,
     "y": 3
    },
    "dir": 0,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 1,
    "y": 2,
    "dir": 1
   },
   {
    "type": "robot",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 3,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 809000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 135,
  "name": "Factory Reset",
  "hint": "Take it one cat at a time.",
  "layout": [
   ". . . # . .",
   ". . # . . C",
   ". . . . . .",
   "# . . . # .",
   ". . . . . .",
   ". B . . . .",
   ". . A . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 2,
     "y": 2
    },
    "dir": 1,
    "cats": [
     {
      "color": "blue",
      "size": "medium"
     }
    ]
   },
   {
    "side": "right",
    "at": 2,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "blue",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "smol",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 2,
    "dir": 1
   },
   {
    "type": "smol",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 3,
    "y": 3,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 0,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "chonk",
    "x": 1,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 810001,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 136,
  "name": "Tin Can Kitty",
  "hint": "Check the order twice.",
  "layout": [
   ". B # . # . .",
   ". . A . . . .",
   ". . ~ . ~ . .",
   ". . # . ~ . .",
   ". . . . . . ~",
   ". . . . . . .",
   ". . . . # . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 5,
     "y": 2
    },
    "dir": 1,
    "cats": [
     {
      "color": "white",
      "size": "large"
     }
    ]
   },
   {
    "side": "right",
    "at": 5,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "form": "robot",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "magnet",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "robot",
    "count": 2
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 5,
    "y": 4,
    "dir": 2
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 5,
    "y": 5,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 4,
    "y": 5,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 2,
    "y": 4,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 5,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 811000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 137,
  "name": "Robo-Purr",
  "hint": "Walking is not an option here.",
  "layout": [
   ". . ~ . . . .",
   ". . B . . . .",
   ". . ~ . . . .",
   ". . ~ . . . .",
   ". . . # . . .",
   ". # . . . . .",
   ". . . . . A #"
  ],
  "doors": [
   {
    "pad": {
     "x": 3,
     "y": 0
    },
    "dir": 0,
    "cats": [
     {
      "color": "grey",
      "size": "small"
     }
    ]
   },
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   },
   {
    "type": "magnet",
    "count": 2,
    "dir": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "robot",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 0,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 5,
    "dir": 3
   },
   {
    "type": "magnet",
    "x": 2,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 812007,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 138,
  "name": "Parallel Processing",
  "hint": "After the copy, they go their own ways.",
  "layout": [
   ". . . . . .",
   "# A . B . .",
   ". . . # . .",
   ". ~ . . . .",
   ". . ~ ~ . .",
   ". . . . . .",
   "# . . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 2,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "form": "robot",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   },
   {
    "type": "magnet",
    "count": 2,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 3,
    "dir": 1
   },
   {
    "type": "magnet",
    "x": 4,
    "y": 4,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 1,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 813000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 139,
  "name": "Low Battery",
  "hint": "Some cats can share a machine.",
  "layout": [
   ". . . . . . .",
   ". . . # . . .",
   ". . . . . . .",
   ". . . . . . .",
   ". . . # . . .",
   ". . . . A . .",
   ". . . . . # ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 3,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     },
     {
      "color": "white",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 3,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 2,
    "y": 1,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 0,
    "y": 5,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 0,
    "y": 0,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 0,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 814002,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 140,
  "name": "Assembly Required",
  "hint": "Here they come!",
  "layout": [
   ". . . . . . .",
   ". . . # . . .",
   ". . . . . . .",
   ". . . ~ . . .",
   ". . . . . . .",
   ". . . . . A .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 2,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     },
     {
      "color": "orange",
      "size": "large"
     },
     {
      "color": "orange",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "count": 3
     },
     {
      "color": "orange",
      "size": "large",
      "count": 3
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "smol",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "chonk",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "copycat",
    "x": 4,
    "y": 2,
    "dir": 1
   },
   {
    "type": "smol",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "chaos",
  "seed": 815003,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 141,
  "name": "Turing Test",
  "hint": "Some walls need a shortcut.",
  "layout": [
   ". . . . . . .",
   ". . . . . . .",
   ". # . . . . .",
   ". . # ~ # . .",
   ". . ~ . . . .",
   ". . . ~ . # .",
   ". . . . . . #",
   ". . A # . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 2,
     "y": 6
    },
    "dir": 0,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "magnet",
    "count": 1,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "teleporter",
    "x": 5,
    "y": 6,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 3,
    "y": 4,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "smol",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 4,
    "dir": 3
   },
   {
    "type": "robot",
    "x": 5,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 2,
    "dir": 2
   },
   {
    "type": "magnet",
    "x": 2,
    "y": 2,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "white",
    "x": 2,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "teleport",
  "seed": 816000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 142,
  "name": "Backup Copy",
  "hint": "Twins, but make it fashion.",
  "layout": [
   ". . . . . . .",
   ". . . . . . .",
   ". . . ~ . . .",
   ". . . . . . .",
   ". . # # . . .",
   ". . . # . . .",
   ". A . . . . .",
   ". . . . # B ~"
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "white",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "blue",
      "size": "large",
      "form": "robot",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 4,
    "y": 3,
    "dir": 1
   },
   {
    "type": "robot",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "smol",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "blue",
    "x": 4,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 1,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 6,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 817017,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 143,
  "name": "Heavy Metal",
  "hint": "Every machine earns its place.",
  "layout": [
   ". . . . . ~ .",
   ". . . . . . .",
   ". . ~ . . . #",
   "B . . . . . .",
   ". # . # . . .",
   ". . . . . . .",
   ". . . . . A ."
  ],
  "doors": [
   {
    "pad": {
     "x": 4,
     "y": 6
    },
    "dir": 3,
    "cats": [
     {
      "color": "blue",
      "size": "small"
     }
    ]
   },
   {
    "side": "right",
    "at": 1,
    "cats": [
     {
      "color": "orange",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 5,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 2,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "white",
    "x": 5,
    "y": 3,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 2
   },
   {
    "type": "robot",
    "x": 2,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 818003,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 144,
  "name": "Download Complete",
  "hint": "A big one. No rush.",
  "layout": [
   ". . . . # B .",
   ". . # . . . .",
   ". . . . . . .",
   "C . . ~ . . .",
   "# . . . . . .",
   ". . . . A . ~",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 2,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 5,
    "cats": [
     {
      "color": "blue",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "form": "robot",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "blue",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 4,
    "y": 2,
    "dir": 1
   },
   {
    "type": "robot",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 1,
    "dir": 2
   },
   {
    "type": "smol",
    "x": 5,
    "y": 5,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 3,
    "y": 1,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 2,
    "y": 3,
    "dir": 0,
    "pair": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 819004,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 145,
  "name": "The Singularikitty",
  "hint": "Everything you know. All at once.",
  "layout": [
   ". . C ~ A .",
   ". # . . . .",
   "# . . . . .",
   ". . . . . .",
   ". ~ . . . .",
   ". . . # . .",
   "B . . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 4,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   },
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "form": "robot",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 3,
    "dir": 1
   },
   {
    "type": "smol",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 5,
    "dir": 2
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 5,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 3,
    "y": 6,
    "dir": 0,
    "pair": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 820000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 147,
  "name": "Suit Yourself",
  "hint": "Two brave knights, two suits.",
  "layout": [
   ". . . . .",
   ". . B . .",
   ". . # . .",
   ". A . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 3,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   },
   {
    "side": "left",
    "at": 1,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "armour",
    "count": 2
   }
  ],
  "solution": [
   {
    "type": "armour",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "armour",
    "x": 2,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 622120,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 149,
  "name": "Two Kingdoms",
  "hint": "One crown each, or there will be a war.",
  "layout": [
   ". . B . .",
   ". . . # #",
   ". . . . .",
   ". . . . .",
   ". A . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "white",
      "size": "large"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 2,
    "cats": [
     {
      "color": "orange",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "large",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "crown",
    "count": 2
   }
  ],
  "solution": [
   {
    "type": "crown",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 624120,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 150,
  "name": "Knight School",
  "hint": "Armour and a crown. Very royal.",
  "layout": [
   ". . . A .",
   ". . . . .",
   ". . . . .",
   ". . . . .",
   ". . . . .",
   ". . . . ~"
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 3,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "gear": [
       "armour",
       "crown"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "armour",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "armour",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 3,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 625000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 151,
  "name": "Heir Mail",
  "hint": "Same two machines, longer road.",
  "layout": [
   ". . . . . .",
   ". . . . . #",
   ". . . ~ . .",
   ". . . . . .",
   ". . . . A #",
   ". . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 3,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "gear": [
       "armour",
       "crown"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "armour",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "armour",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 626000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 152,
  "name": "Siege Engine",
  "hint": "The Catapult throws cats 3 tiles, just like a Paw Launcher.",
  "layout": [
   ". . . . .",
   ". . . . .",
   ". # . . .",
   ". ~ . # .",
   ". . . . A",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "orange",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 0
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "launcher",
    "x": 1,
    "y": 1,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 627000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 155,
  "name": "Castle Siege",
  "hint": "The whole kingdom, all together.",
  "layout": [
   ". . . . . .",
   ". . . . . .",
   ". . ~ ~ . A",
   ". . . . . .",
   ". . ~ # . .",
   ". . . . . .",
   ". . ~ . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 5,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "gear": [
       "armour",
       "crown"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 3
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 0
   },
   {
    "type": "armour",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "armour",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 5,
    "dir": 3
   },
   {
    "type": "crown",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 630000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 156,
  "name": "Through the Looking Glass",
  "hint": "Magic Mirrors: step into one, out of the other.",
  "layout": [
   ". . ~ . .",
   ". . . . .",
   "# # # # #",
   "A . . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 2
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   },
   {
    "type": "teleporter",
    "x": 2,
    "y": 1,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 3,
    "y": 3,
    "dir": 0,
    "pair": 0
   }
  ],
  "difficulty": "easy",
  "template": "lesson",
  "seed": 631001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 157,
  "name": "Tin Tabby",
  "hint": "Twins, but make it fashion.",
  "layout": [
   ". . B . . .",
   ". . . . . .",
   ". # . . . .",
   ". . . . . .",
   ". ~ . . . .",
   ". . . . . .",
   ". . A . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "white",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "armour",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 3,
    "dir": 1
   },
   {
    "type": "crown",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "armour",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "specialize",
  "seed": 832001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 158,
  "name": "Labyrinth",
  "hint": "Work backwards from the box.",
  "layout": [
   ". . # . . .",
   ". # . . # .",
   "# . . . . .",
   ". . . . . .",
   ". . A . . #",
   ". B # . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 3,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 4,
     "y": 5
    },
    "dir": 3,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 2,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 1
   }
  ],
  "difficulty": "medium",
  "template": "obstacle",
  "seed": 833000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 159,
  "name": "Coat of Arms",
  "hint": "Try it, watch it, fix it.",
  "layout": [
   ". # . . ~ .",
   ". . . . . .",
   ". # # ~ . .",
   ". # . . . .",
   ". . . . . .",
   ". . . . . .",
   ". . # . A ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 1,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "launcher",
    "x": 1,
    "y": 4,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "armour",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "black",
    "x": 4,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "mixed",
  "seed": 834001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 160,
  "name": "Royal Parade",
  "hint": "Here they come!",
  "layout": [
   ". . . . . .",
   ". . . . . .",
   "~ ~ . . . .",
   ". . . . # .",
   ". . . ~ . .",
   ". . . A . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     },
     {
      "color": "black",
      "size": "medium"
     },
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "gear": [
       "crown"
      ],
      "count": 3
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "paint",
    "color": "black",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "chaos",
  "seed": 835000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 161,
  "name": "Royal Treatment",
  "hint": "Everything you know. All at once.",
  "layout": [
   ". . . . .",
   ". B . . .",
   ". . # . .",
   ". . . . .",
   ". # ~ . .",
   ". . . . .",
   ". . . A ."
  ],
  "doors": [
   {
    "pad": {
     "x": 0,
     "y": 3
    },
    "dir": 0,
    "cats": [
     {
      "color": "white",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "armour",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 3,
    "dir": 1
   },
   {
    "type": "crown",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   },
   {
    "type": "armour",
    "x": 2,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 836064,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 162,
  "name": "Once Upon a Time",
  "hint": "Looks first, or route first? You decide.",
  "layout": [
   ". . . . . .",
   ". . . # . .",
   ". ~ . . . A",
   ". # . . . .",
   ". ~ . ~ . B",
   ". # . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 2,
    "cats": [
     {
      "color": "black",
      "size": "small"
     }
    ]
   },
   {
    "pad": {
     "x": 0,
     "y": 1
    },
    "dir": 1,
    "cats": [
     {
      "color": "black",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 2
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 0,
    "y": 3,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 0,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 837120,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 163,
  "name": "Knight Shift",
  "hint": "Every machine earns its place.",
  "layout": [
   ". . . . . .",
   ". . . . . .",
   ". . # . . .",
   ". . . . # .",
   ". A # . . .",
   ". . . . # #"
  ],
  "doors": [
   {
    "side": "right",
    "at": 2,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "armour",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 2
   },
   {
    "type": "paint",
    "color": "white",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 838000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 164,
  "name": "Trebu-cat",
  "hint": "Too wet to walk. Go over.",
  "layout": [
   ". . . . . #",
   ". . . ~ ~ .",
   ". ~ ~ # . .",
   ". . . . ~ .",
   ". . # . # .",
   ". . . . A .",
   ". B . . . #"
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "black",
      "size": "small"
     }
    ]
   },
   {
    "pad": {
     "x": 5,
     "y": 5
    },
    "dir": 3,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 2,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 5,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 1,
    "dir": 2
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 839000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 165,
  "name": "King's Gambit",
  "hint": "Start with the fussiest box.",
  "layout": [
   ". . . . . . .",
   ". . . . . A #",
   ". . ~ . # . .",
   ". . ~ . . . .",
   ". . ~ . . . .",
   ". # . . . . .",
   "B . . . . . .",
   ". . ~ . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 3,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 2,
    "y": 1,
    "dir": 1
   },
   {
    "type": "smol",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 6,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 840000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 166,
  "name": "Hear Ye, Hear Ye",
  "hint": "Split them up!",
  "layout": [
   ". C . . . . .",
   ". . . B # A .",
   ". . . . . . .",
   ". ~ . . . . .",
   ". ~ . . . # .",
   ". ~ # . . . .",
   ". . . . . . .",
   ". . . # . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 3,
     "y": 2
    },
    "dir": 0,
    "cats": [
     {
      "color": "orange",
      "size": "large"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 2,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 6,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 2,
    "dir": 3
   },
   {
    "type": "fan",
    "x": 1,
    "y": 6,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 6,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 841000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 167,
  "name": "Forged in Fur",
  "hint": "Take it one cat at a time.",
  "layout": [
   ". . . . . . .",
   ". . # . . . B",
   "# . . . . . .",
   ". . . . # . .",
   "# . . . . . .",
   ". . . . . . .",
   ". . ~ A . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 6,
     "y": 2
    },
    "dir": 2,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 2,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "armour",
    "x": 4,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 842000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 168,
  "name": "Mirror Mischief",
  "hint": "They come out facing the same way.",
  "layout": [
   ". . # . A .",
   ". . . . . .",
   ". . # . . .",
   ". . # . . .",
   ". . . . . #",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "teleporter",
    "x": 3,
    "y": 3,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 0,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "crown",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "white",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "teleport",
  "seed": 843000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 169,
  "name": "Chainmail Delivery",
  "hint": "Where they split is the trick.",
  "layout": [
   ". # . . . . .",
   "B . . . . . .",
   ". . # . . . .",
   ". . . . . . .",
   ". . # . . . .",
   "A . . . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 0,
     "y": 3
    },
    "dir": 0,
    "cats": [
     {
      "color": "black",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "large",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 3,
    "dir": 1
   },
   {
    "type": "armour",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 5,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 844000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 170,
  "name": "Peasant Revolt",
  "hint": "Here they come!",
  "layout": [
   ". ~ . . .",
   ". . . . .",
   ". . # . .",
   ". . . # .",
   ". ~ . # .",
   ". . . . #",
   ". . . A ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 1,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     },
     {
      "color": "grey",
      "size": "medium"
     },
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "small",
      "gear": [
       "armour"
      ],
      "count": 2
     },
     {
      "color": "black",
      "size": "small",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "smol",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "armour",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 1
   },
   {
    "type": "launcher",
    "x": 3,
    "y": 2,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "chaos",
  "seed": 845005,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 171,
  "name": "Over the Moat",
  "hint": "Check the order twice.",
  "layout": [
   ". . . ~ . . .",
   ". . . . . . .",
   ". . . . . ~ .",
   ". . # . . ~ .",
   "B . . . . . .",
   "# # # . ~ . .",
   "A . . . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 5,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 4,
     "y": 0
    },
    "dir": 1,
    "cats": [
     {
      "color": "black",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "small",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "launcher",
    "x": 5,
    "y": 1,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 6,
    "dir": 2
   },
   {
    "type": "smol",
    "x": 2,
    "y": 6,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 3,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 846000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 172,
  "name": "Storm the Castle",
  "hint": "Plan the whole route first.",
  "layout": [
   ". . . # . . .",
   ". # . # ~ . .",
   ". . ~ . . . #",
   ". . # . # . .",
   ". . . # . . .",
   ". . . . . A .",
   ". . B . . . .",
   ". . ~ . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 3,
     "y": 2
    },
    "dir": 0,
    "cats": [
     {
      "color": "white",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "launcher",
    "count": 2,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 5,
    "y": 2,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 5,
    "y": 4,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 1,
    "dir": 2
   },
   {
    "type": "launcher",
    "x": 2,
    "y": 1,
    "dir": 1
   },
   {
    "type": "armour",
    "x": 2,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 847000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 173,
  "name": "Body Doubles",
  "hint": "Change one. Leave the other alone.",
  "layout": [
   ". . B . . .",
   ". . . A . .",
   ". # . ~ . #",
   ". . . ~ . .",
   ". ~ . ~ . .",
   ". . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 3,
    "dir": 1
   },
   {
    "type": "armour",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "black",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 3,
    "y": 5,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 848000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 174,
  "name": "Squire Size",
  "hint": "Try it, watch it, fix it.",
  "layout": [
   ". . . . . . .",
   ". # . # . . ~",
   ". A . . . . .",
   ". . ~ # . ~ .",
   ". . ~ . . ~ .",
   ". . . . . . .",
   ". . . # . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "white",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "gear": [
       "armour",
       "crown"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "fan",
    "x": 2,
    "y": 1,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "armour",
    "x": 3,
    "y": 5,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 4,
    "y": 5,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 5,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 2,
    "dir": 2
   },
   {
    "type": "smol",
    "x": 3,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 849001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 175,
  "name": "Round Table",
  "hint": "Take it one cat at a time.",
  "layout": [
   ". . . . . . .",
   ". . . . . . C",
   ". . ~ . . . .",
   ". . . . ~ # .",
   ". . . . . . .",
   ". . . . # . .",
   ". . . . . . B",
   "A . . # . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 0,
     "y": 0
    },
    "dir": 1,
    "cats": [
     {
      "color": "orange",
      "size": "large"
     }
    ]
   },
   {
    "side": "right",
    "at": 2,
    "cats": [
     {
      "color": "orange",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "large",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "orange",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 2,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 0,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 6,
    "dir": 0
   },
   {
    "type": "armour",
    "x": 4,
    "y": 6,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 850000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 176,
  "name": "By Royal Decree",
  "hint": "Up and over!",
  "layout": [
   ". . . . . # .",
   ". . . . . . .",
   ". . # . # . .",
   ". . . ~ . . .",
   ". ~ ~ ~ . . .",
   ". ~ # ~ . . .",
   ". B . A . . .",
   "~ . . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 5,
     "y": 6
    },
    "dir": 3,
    "cats": [
     {
      "color": "black",
      "size": "small"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 2,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 2,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "launcher",
    "x": 2,
    "y": 6,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 1,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 1
   },
   {
    "type": "fan",
    "x": 3,
    "y": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 3,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 851002,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 177,
  "name": "Incoming!",
  "hint": "Each box has its own favourite.",
  "layout": [
   ". . . . . . .",
   ". . . . . B .",
   ". . . . ~ # .",
   ". ~ . . . . .",
   ". ~ . . . # #",
   ". . . . . . A",
   "# C . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 6,
     "y": 3
    },
    "dir": 2,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   },
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "grey",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "grey",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 3,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 1
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 2,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 852000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 178,
  "name": "Her Meow-jesty",
  "hint": "Read every order before you build.",
  "layout": [
   ". . . C ~ #",
   ". . ~ . . .",
   ". . . . . .",
   ". ~ ~ . . .",
   "~ . . . . .",
   ". . . B ~ .",
   ". A . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 4,
     "y": 4
    },
    "dir": 3,
    "cats": [
     {
      "color": "white",
      "size": "large"
     }
    ]
   },
   {
    "pad": {
     "x": 1,
     "y": 2
    },
    "dir": 0,
    "cats": [
     {
      "color": "white",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "launcher",
    "count": 2,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 2,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 1,
    "dir": 2
   },
   {
    "type": "crown",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 853001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 179,
  "name": "Quest Accepted",
  "hint": "No door? Make one.",
  "layout": [
   ". . . . . .",
   ". . . . A .",
   ". . . . . .",
   ". ~ . . . .",
   ". . . ~ . .",
   "# . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "smol",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "teleporter",
    "x": 3,
    "y": 3,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 0,
    "y": 0,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 0,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 0,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 5,
    "dir": 0
   },
   {
    "type": "smol",
    "x": 3,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "teleport",
  "seed": 854001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 180,
  "name": "Market Day",
  "hint": "Here they come!",
  "layout": [
   ". . . . . . .",
   ". ~ . . # A #",
   ". . . . . ~ .",
   ". . . . . ~ .",
   ". . . . . ~ .",
   ". . . . # . .",
   ". . . . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "white",
      "size": "small"
     },
     {
      "color": "orange",
      "size": "large"
     },
     {
      "color": "grey",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "gear": [
       "crown"
      ],
      "count": 2
     },
     {
      "color": "black",
      "size": "large",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "crown",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "black",
    "x": 3,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 6,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 6,
    "dir": 3
   },
   {
    "type": "fan",
    "x": 5,
    "y": 5,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "chaos",
  "seed": 855000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 181,
  "name": "Pretender to the Throne",
  "hint": "Same cat, different orders.",
  "layout": [
   ". . . B . .",
   ". . . . ~ .",
   ". . # . A .",
   ". . . . . #",
   ". . # . # .",
   "# . . . # .",
   ". . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "black",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "large",
      "gear": [
       "armour",
       "crown"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 3,
    "dir": 1
   },
   {
    "type": "armour",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 3,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 6,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 6,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 856020,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 182,
  "name": "Wind in the Whiskers",
  "hint": "Looks first, or route first? You decide.",
  "layout": [
   ". . . # . . #",
   ". . . . . B .",
   ". . . . ~ . .",
   ". . . ~ . ~ #",
   "# . . ~ . # .",
   ". . . ~ # . .",
   ". . . . . . .",
   ". . . . # A ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   },
   {
    "pad": {
     "x": 5,
     "y": 6
    },
    "dir": 2,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 2,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "fan",
    "x": 3,
    "y": 6,
    "dir": 3
   },
   {
    "type": "armour",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 2,
    "dir": 1
   },
   {
    "type": "crown",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "smol",
    "x": 5,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 857000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 183,
  "name": "Twin Princes",
  "hint": "Take it one cat at a time.",
  "layout": [
   "~ C . . . .",
   ". . . . # .",
   ". ~ . . . .",
   ". # . # # .",
   ". . . . . A",
   "# . . . . .",
   "B . . . . #"
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "white",
      "size": "small"
     }
    ]
   },
   {
    "side": "right",
    "at": 5,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 4,
    "dir": 3
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 5,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 4,
    "y": 6,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "paint",
    "color": "black",
    "x": 2,
    "y": 6,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 858000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 184,
  "name": "King Size",
  "hint": "Where they split is the trick.",
  "layout": [
   ". B . . . . .",
   ". . . . # C .",
   ". . . . A . .",
   ". ~ . # . . .",
   ". ~ . . . . #",
   ". ~ . . . . .",
   ". . . # . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 4,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   },
   {
    "side": "right",
    "at": 3,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 5,
    "y": 3,
    "dir": 1
   },
   {
    "type": "crown",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "smol",
    "x": 5,
    "y": 4,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 5,
    "y": 2,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 6,
    "dir": 2
   },
   {
    "type": "fan",
    "x": 1,
    "y": 6,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 859003,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 185,
  "name": "The Dragon Is Out",
  "hint": "Everything you know. All at once.",
  "layout": [
   ". . . . . . .",
   ". . . . . . .",
   ". . # . . . .",
   "C . . ~ . . .",
   "~ . . . . . .",
   ". A . # . . .",
   ". . . . . . .",
   ". . . . . B ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 4,
    "cats": [
     {
      "color": "orange",
      "size": "small"
     }
    ]
   },
   {
    "side": "right",
    "at": 4,
    "cats": [
     {
      "color": "orange",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "small",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "small",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "orange",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "armour",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 5,
    "y": 4,
    "dir": 1
   },
   {
    "type": "crown",
    "x": 4,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 1,
    "dir": 2
   },
   {
    "type": "armour",
    "x": 5,
    "y": 5,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 3,
    "dir": 2
   },
   {
    "type": "teleporter",
    "x": 2,
    "y": 1,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 2,
    "y": 5,
    "dir": 0,
    "pair": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 860014,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 186,
  "name": "Bellows and Whistles",
  "hint": "Check the order twice.",
  "layout": [
   ". # A . . # .",
   ". . . . . . B",
   "~ . . . . . .",
   ". . . . # . .",
   ". # . . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 4,
     "y": 0
    },
    "dir": 1,
    "cats": [
     {
      "color": "grey",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "gear": [
       "armour",
       "crown"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "small",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "crown",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 2,
    "dir": 2
   },
   {
    "type": "paint",
    "color": "black",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 4,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 4,
    "dir": 3
   },
   {
    "type": "fan",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "armour",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 861004,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 187,
  "name": "Throne Away",
  "hint": "Walking is not an option here.",
  "layout": [
   ". ~ . . # . #",
   "# . . . . . .",
   ". . . . . . .",
   ". ~ ~ . . . .",
   ". ~ ~ . . # .",
   "B . . . . . .",
   ". . . ~ ~ . .",
   ". A . ~ . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 3,
     "y": 0
    },
    "dir": 1,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   },
   {
    "pad": {
     "x": 2,
     "y": 0
    },
    "dir": 1,
    "cats": [
     {
      "color": "orange",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "orange",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 5,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 2,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 2,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "fan",
    "x": 2,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 3
   },
   {
    "type": "launcher",
    "x": 2,
    "y": 6,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 1,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 6,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 1
   },
   {
    "type": "fan",
    "x": 1,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 5,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 862004,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 188,
  "name": "Royal Decoy",
  "hint": "After the copy, they go their own ways.",
  "layout": [
   ". . . # . B .",
   ". # A . . . .",
   ". . ~ . . C .",
   ". ~ . ~ . ~ .",
   ". ~ . ~ . . .",
   ". . . . . . #",
   ". . . . . . .",
   "# . . . . # ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 6,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   },
   {
    "side": "top",
    "at": 4,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 2,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 2,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 4,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 5,
    "dir": 3
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 4,
    "dir": 3
   },
   {
    "type": "fan",
    "x": 3,
    "y": 6,
    "dir": 3
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 5,
    "dir": 3
   },
   {
    "type": "fan",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 863005,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 189,
  "name": "Shining Armour",
  "hint": "Start with the fussiest box.",
  "layout": [
   ". A . . . . .",
   ". . . . ~ . .",
   ". . # . ~ . #",
   ". . . ~ # . .",
   ". B . . . . #",
   ". . ~ . # . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 3,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "gear": [
       "armour",
       "crown"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "black",
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "armour",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 4,
    "dir": 3
   },
   {
    "type": "paint",
    "color": "black",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 3,
    "dir": 2
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 3,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 4,
    "y": 0,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "crown",
    "x": 3,
    "y": 0,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 864001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 190,
  "name": "The Whole Army",
  "hint": "Here they come!",
  "layout": [
   ". . . . . . A",
   ". B # ~ # . .",
   ". ~ . . . . .",
   ". ~ . . . . .",
   ". ~ . . # . .",
   ". . . . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 1,
     "y": 0
    },
    "dir": 0,
    "cats": [
     {
      "color": "orange",
      "size": "small"
     },
     {
      "color": "grey",
      "size": "small"
     },
     {
      "color": "orange",
      "size": "small"
     }
    ]
   },
   {
    "pad": {
     "x": 2,
     "y": 3
    },
    "dir": 0,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "count": 2
     },
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "small",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "chonk",
    "x": 4,
    "y": 0,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 4,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 3,
    "dir": 1
   },
   {
    "type": "smol",
    "x": 5,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 5,
    "dir": 2
   },
   {
    "type": "fan",
    "x": 1,
    "y": 5,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "chaos",
  "seed": 865000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 191,
  "name": "Wizard's Shortcut",
  "hint": "Some walls need a shortcut.",
  "layout": [
   ". A . . . . .",
   ". . . . . . .",
   ". . . . . # .",
   ". . # . . ~ .",
   ". # . . . . .",
   ". # ~ . . . .",
   ". . . . . . .",
   ". . . . ~ . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 3,
     "y": 6
    },
    "dir": 3,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "gear": [
       "armour",
       "crown"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 2,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "teleporter",
    "x": 3,
    "y": 3,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 4,
    "y": 5,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 1,
    "dir": 1
   },
   {
    "type": "crown",
    "x": 5,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 6,
    "dir": 2
   },
   {
    "type": "armour",
    "x": 2,
    "y": 6,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 6,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "teleport",
  "seed": 866007,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 192,
  "name": "Crown Jewels",
  "hint": "Twins, but make it fashion.",
  "layout": [
   ". . . . A .",
   ". . . # . .",
   ". # . # . .",
   ". # . . . .",
   ". . . ~ ~ .",
   ". . . . ~ .",
   ". . . . . .",
   ". B ~ . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 3,
    "cats": [
     {
      "color": "grey",
      "size": "small"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "small",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 2,
    "y": 3,
    "dir": 1
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 6,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 1,
    "dir": 2
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 1,
    "dir": 1
   },
   {
    "type": "fan",
    "x": 4,
    "y": 6,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 867003,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 193,
  "name": "Good Knight",
  "hint": "Every machine earns its place.",
  "layout": [
   ". . . . . A .",
   ". . . # . . .",
   ". . . . . . .",
   ". ~ # ~ . . .",
   ". . . ~ ~ . .",
   "# # . . . . #",
   ". . . # # . B",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   },
   {
    "side": "left",
    "at": 4,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "large",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 4,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 2,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 3,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 4,
    "dir": 1
   },
   {
    "type": "armour",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 2,
    "y": 6,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 5,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 4,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 5,
    "dir": 3
   },
   {
    "type": "paint",
    "color": "black",
    "x": 5,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 868004,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 194,
  "name": "Heavy Is the Head",
  "hint": "Read every order before you build.",
  "layout": [
   ". . # . # A .",
   ". . . . . . .",
   "~ . . . . . .",
   ". . . . # . .",
   ". . ~ . ~ ~ .",
   ". . ~ . . B .",
   "~ . . . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "orange",
      "size": "medium",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "white",
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 3,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "chonk",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 3,
    "y": 6,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 4,
    "y": 6,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 2,
    "y": 6,
    "dir": 3
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 6,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 1,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 1
   },
   {
    "type": "chonk",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 5,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 5,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 869001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 195,
  "name": "Long Live the Kitty",
  "hint": "Some cats can share a machine.",
  "layout": [
   ". . . . . . .",
   ". . . . . . C",
   ". . ~ . . . .",
   ". . . . # . .",
   ". . . . . # .",
   ". . . . . # .",
   ". . . . . . .",
   ". B # . . A ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 3,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   },
   {
    "side": "left",
    "at": 4,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "gear": [
       "armour"
      ],
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "grey",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
    "wants": [
     {
      "color": "grey",
      "size": "large",
      "gear": [
       "crown"
      ],
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 3,
    "dir": 1
   },
   {
    "type": "launcher",
    "count": 1,
    "dir": 1
   },
   {
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
    "x": 1,
    "y": 4,
    "dir": 1
   },
   {
    "type": "armour",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "smol",
    "x": 1,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 2,
    "dir": 1
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 3,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 870015,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 }
];
