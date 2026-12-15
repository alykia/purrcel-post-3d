/**
 * Generated adventure levels. Written by tools/build-worlds.ts from fixed seeds.
 * Do not edit by hand: change the plan or the generator and run the tool again.
 */
import { LevelDef } from './DATA_Levels';

export const WORLD_GEN: LevelDef[] = [
 {
  "id": 12,
  "name": "Midnight Snack",
  "hint": "Looks first, or route first? You decide.",
  "layout": [
   ". # . . .",
   ". . . . A",
   ". . ~ . .",
   ". . . . ~",
   "# . ~ . ."
  ],
  "doors": [
   {
    "side": "bottom",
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
    "x": 1,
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
    "type": "chonk",
    "x": 2,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "mixed",
  "seed": 712000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 14,
  "name": "Five More Minutes",
  "hint": "Mind the corners.",
  "layout": [
   "# . . . .",
   ". . . . .",
   ". . # . #",
   ". . # . .",
   ". . . . .",
   ". . # . .",
   ". A . # ."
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
    "x": 3,
    "y": 3,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "medium",
  "template": "obstacle",
  "seed": 714000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 16,
  "name": "Moon Door",
  "hint": "Some walls need a shortcut.",
  "layout": [
   "# . . # . .",
   ". ~ . . . ~",
   ". . . . ~ .",
   ". . . . . .",
   "# # # # # #",
   "A . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 4,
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
    "type": "chonk",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 4,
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
  "seed": 716000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 17,
  "name": "Past Curfew",
  "hint": "The order says more than one.",
  "layout": [
   "# . . . .",
   ". . B . .",
   ". . . # .",
   ". . # . .",
   ". . . . .",
   ". . . A #",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "right",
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
    "type": "copycat",
    "count": 1,
    "dir": 1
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
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "duplicate",
  "seed": 717000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 18,
  "name": "Same Dream Twice",
  "hint": "Change one. Leave the other alone.",
  "layout": [
   ". . . B .",
   ". . . . .",
   ". . ~ . .",
   ". . . . .",
   ". . # . .",
   ". . . . #",
   ". . . A ."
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
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "black",
      "size": "small",
      "fluffy": true,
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
    "type": "copycat",
    "x": 3,
    "y": 3,
    "dir": 1
   },
   {
    "type": "fluff",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 3,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "specialize",
  "seed": 718001,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 19,
  "name": "Under the Bed",
  "hint": "Mind the corners.",
  "layout": [
   ". # . . .",
   "B . . . .",
   ". . . # .",
   "# . . . .",
   ". . . . A",
   ". # # . .",
   ". # . . ."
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
   },
   {
    "side": "left",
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
    "x": 1,
    "y": 3,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 2,
    "dir": 3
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
    "y": 1,
    "dir": 2
   }
  ],
  "difficulty": "medium",
  "template": "obstacle",
  "seed": 719000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 20,
  "name": "Midnight Express",
  "hint": "Start with the fussiest box.",
  "layout": [
   ". . . . . .",
   ". # . ~ . .",
   ". B . . . .",
   ". . . # . .",
   ". . . . A .",
   ". . # . . ."
  ],
  "doors": [
   {
    "side": "top",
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
      "fluffy": true,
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
    "type": "fluff",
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
    "type": "fluff",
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
    "type": "chonk",
    "x": 1,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 720004,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 21,
  "name": "One More Story",
  "hint": "Check the order twice.",
  "layout": [
   ". . . . .",
   ". . A . .",
   ". . # . .",
   ". . # . .",
   ". . . . .",
   "# ~ . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 1,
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
    "y": 4,
    "dir": 0
   },
   {
    "type": "fluff",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 4,
    "dir": 3
   },
   {
    "type": "paint",
    "color": "grey",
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
  "id": 22,
  "name": "Bedhead",
  "hint": "Take it one cat at a time.",
  "layout": [
   ". . . # . .",
   ". . . . . B",
   ". # . # . .",
   ". . . . . .",
   ". . . . . .",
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
    "type": "copycat",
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
    "type": "redirector",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "fluff",
    "x": 3,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 722000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 23,
  "name": "Counting Cats",
  "hint": "Change one. Leave the other alone.",
  "layout": [
   ". . . # . .",
   ". . B . . ~",
   ". # . . . .",
   ". . . . . .",
   ". . . # . .",
   ". . . . A .",
   ". . . . . ."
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
    "type": "fluff",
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
    "type": "fluff",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 723010,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 24,
  "name": "Duvet Day",
  "hint": "Try it, watch it, fix it.",
  "layout": [
   "# B . . . . .",
   ". . . . . . A",
   ". . . # . ~ .",
   "# . . . . . .",
   ". . . . . . .",
   ". . . . . . ."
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
      "color": "black",
      "size": "large"
     }
    ]
   },
   {
    "pad": {
     "x": 1,
     "y": 5
    },
    "dir": 3,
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
      "fluffy": true,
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
    "x": 2,
    "y": 3,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "fluff",
    "x": 4,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 724000,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 25,
  "name": "The Big Sleep",
  "hint": "Read every order before you build.",
  "layout": [
   ". . . # . ~",
   "B . . . . .",
   ". . # . . .",
   ". . . . . .",
   ". . . . . .",
   ". . . . . .",
   ". . . . A ."
  ],
  "doors": [
   {
    "pad": {
     "x": 1,
     "y": 3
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
    "type": "fluff",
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
    "type": "smol",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 3,
    "y": 5,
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
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   },
   {
    "type": "fluff",
    "x": 2,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 725009,
  "palette": [
   "white",
   "grey",
   "orange",
   "black"
  ]
 },
 {
  "id": 28,
  "name": "Moon Landing",
  "hint": "Work backwards from the box.",
  "layout": [
   ". # . . ~ .",
   "# . . . . .",
   ". . # . . .",
   "# . . A . .",
   ". # . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 2,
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
    "y": 2,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "medium",
  "template": "obstacle",
  "seed": 728000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 29,
  "name": "Wormhole",
  "hint": "No door? Make one.",
  "layout": [
   ". . ~ . . .",
   ". . ~ # . ~",
   ". . ~ # . .",
   ". . ~ . . .",
   "A . ~ . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 4,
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
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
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
    "type": "teleporter",
    "x": 4,
    "y": 1,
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
    "type": "chonk",
    "x": 0,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "teleport",
  "seed": 729000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 30,
  "name": "Alien Invasion",
  "hint": "Here they come!",
  "layout": [
   ". . . . .",
   ". . . . .",
   "~ . . . .",
   "# . . . .",
   ". . . # .",
   ". A ~ . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "green",
      "size": "medium"
     },
     {
      "color": "green",
      "size": "medium"
     },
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
      "gear": [
       "antenna"
      ],
      "count": 2
     },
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
    "type": "antenna",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 1,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "chaos",
  "seed": 730001,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 31,
  "name": "Space Oddi-kitty",
  "hint": "Count the cats on the order.",
  "layout": [
   ". . . . # ~",
   ". . . . . .",
   ". . . . . .",
   "# . . . . A",
   ". . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 4,
     "y": 2
    },
    "dir": 2,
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
      "count": 2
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
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "medium",
  "template": "duplicate",
  "seed": 731000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 32,
  "name": "Signal Boost",
  "hint": "Twins, but make it fashion.",
  "layout": [
   ". B . . .",
   ". . . . .",
   ". . . . .",
   ". . . . .",
   ". . # . .",
   ". A . . .",
   ". . . # ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 3,
    "cats": [
     {
      "color": "purple",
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
      "color": "purple",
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
      "color": "pink",
      "size": "small",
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
    "type": "antenna",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "pink",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "specialize",
  "seed": 732001,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 33,
  "name": "Binary Stars",
  "hint": "After the copy, they go their own ways.",
  "layout": [
   ". . . . ~",
   "# . . . B",
   ". . . ~ .",
   ". . . . .",
   ". . . ~ .",
   ". . . A .",
   ". . . # ."
  ],
  "doors": [
   {
    "pad": {
     "x": 2,
     "y": 1
    },
    "dir": 1,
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
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "branching",
  "seed": 733000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 34,
  "name": "Dwarf Planet",
  "hint": "One makeover at a time.",
  "layout": [
   ". ~ # . .",
   ". . . A .",
   ". . . # .",
   ". . . . .",
   ". . . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 2,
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
    "type": "antenna",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "antenna",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "purple",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "smol",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "transform",
  "seed": 734000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 35,
  "name": "Mothership",
  "hint": "Plan the whole route first.",
  "layout": [
   ". # . . .",
   "# . . . .",
   ". B . . #",
   ". . # . .",
   ". . . . #",
   ". . . . .",
   ". . . A ."
  ],
  "doors": [
   {
    "side": "right",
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
    "type": "smol",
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
    "dir": 1
   },
   {
    "type": "antenna",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 2,
    "dir": 2
   },
   {
    "type": "smol",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 735018,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 36,
  "name": "Clone Wars-ish",
  "hint": "Same cat, different orders.",
  "layout": [
   ". . B . . .",
   ". . . . . .",
   ". ~ . # . .",
   "~ . . . . .",
   ". . . # . .",
   ". . A . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 3,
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
      "size": "small",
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
    "type": "smol",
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
    "x": 2,
    "y": 3,
    "dir": 1
   },
   {
    "type": "antenna",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "smol",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "specialize",
  "seed": 736001,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 37,
  "name": "Big Bang Theory",
  "hint": "Looks first, or route first? You decide.",
  "layout": [
   ". A . . . .",
   ". . # . . .",
   ". . . ~ . .",
   ". . . . . ~",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "right",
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
    "count": 4,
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
    "type": "redirector",
    "x": 4,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 3,
    "dir": 2
   },
   {
    "type": "chonk",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "antenna",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 737000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 38,
  "name": "Zero Gravi-kitty",
  "hint": "Mind where they land.",
  "layout": [
   ". . . . . #",
   ". . # . B .",
   "A . . . . .",
   ". . . ~ . .",
   ". . . ~ . #",
   ". . . . . .",
   ". . . . ~ #"
  ],
  "doors": [
   {
    "side": "right",
    "at": 5,
    "cats": [
     {
      "color": "green",
      "size": "small"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 3,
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
      "color": "green",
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
   },
   {
    "type": "fan",
    "count": 1,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 3
   },
   {
    "type": "fan",
    "x": 3,
    "y": 5,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 2,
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
  "template": "airborne",
  "seed": 738000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 39,
  "name": "Orbital Delivery",
  "hint": "Who goes where?",
  "layout": [
   "# . . ~ A .",
   "B . . . . .",
   ". . . . . .",
   ". . # . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 2,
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
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 3,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 739000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 40,
  "name": "First Contact",
  "hint": "Here they come!",
  "layout": [
   ". . . . A .",
   ". . . # . .",
   ". . . . . .",
   ". . . # . .",
   ". . . . . .",
   "# . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 2,
    "cats": [
     {
      "color": "blue",
      "size": "small"
     },
     {
      "color": "green",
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
      "color": "blue",
      "size": "medium",
      "gear": [
       "antenna"
      ],
      "count": 2
     },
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
    "count": 2,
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
    "type": "antenna",
    "x": 2,
    "y": 5,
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
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 2,
    "dir": 3
   }
  ],
  "difficulty": "medium",
  "template": "chaos",
  "seed": 740001,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 41,
  "name": "Floaty Business",
  "hint": "Read every order before you build.",
  "layout": [
   "# # A . . .",
   ". B . . . .",
   "~ . ~ . . .",
   ". . ~ . . .",
   "# . ~ . . .",
   ". . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
    "cats": [
     {
      "color": "pink",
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
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "purple",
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
    "count": 2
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
    "color": "green",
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
    "type": "paint",
    "color": "purple",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 2,
    "y": 5,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 741184,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 42,
  "name": "Hyperspace Bypass",
  "hint": "In one side, out the other.",
  "layout": [
   ". . . . . . #",
   ". . . . ~ . .",
   ". . ~ . . . .",
   ". . . . . . .",
   ". . . . . . .",
   ". . # . . # .",
   ". . . ~ . . .",
   ". A . . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 4,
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
      "color": "purple",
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
    "count": 3,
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
    "type": "antenna",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "teleporter",
    "x": 4,
    "y": 2,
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
    "type": "redirector",
    "x": 3,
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
    "type": "antenna",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "purple",
    "x": 1,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "teleport",
  "seed": 742000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 43,
  "name": "Tractor Beam",
  "hint": "Change one. Leave the other alone.",
  "layout": [
   ". . A B . . .",
   ". . . . . . .",
   ". . ~ . # . .",
   ". . ~ . . . .",
   ". . ~ . # . .",
   ". # . . . . .",
   ". . . . . . #",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 3,
    "cats": [
     {
      "color": "purple",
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
      "color": "purple",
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
    "type": "antenna",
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
    "type": "antenna",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "chonk",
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
    "type": "fan",
    "x": 2,
    "y": 5,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 743000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 44,
  "name": "Asteroid Belt",
  "hint": "Mind the corners.",
  "layout": [
   ". . . . # # .",
   "B . . # # . .",
   ". # . . . . .",
   ". . . . . # .",
   ". . . # . . A",
   ". . . . . . #"
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 2,
    "cats": [
     {
      "color": "pink",
      "size": "small"
     }
    ]
   },
   {
    "pad": {
     "x": 4,
     "y": 2
    },
    "dir": 2,
    "cats": [
     {
      "color": "pink",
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
      "color": "pink",
      "size": "small",
      "count": 1
     }
    ]
   },
   {
    "id": "B",
    "wants": [
     {
      "color": "pink",
      "size": "small",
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
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 2,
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
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 2,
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
  "template": "obstacle",
  "seed": 744000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 45,
  "name": "Final Frontier",
  "hint": "One copy can save you a lot of work.",
  "layout": [
   ". . . . . . .",
   ". . . . . A .",
   ". . . # . ~ .",
   ". . . . . ~ .",
   ". . . # . ~ .",
   ". . . . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 3,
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
     },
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
    "count": 3,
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
    "type": "antenna",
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
    "type": "antenna",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 5,
    "y": 5,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 0,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 0,
    "dir": 1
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
  "id": 46,
  "name": "Good Reception",
  "hint": "Check the order twice.",
  "layout": [
   ". . . . . . .",
   ". . . . . . .",
   "~ . . . . . #",
   ". . . . . . .",
   ". . . . . B #",
   ". . . A . ~ ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 4,
    "cats": [
     {
      "color": "green",
      "size": "medium"
     }
    ]
   },
   {
    "side": "right",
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
    "count": 3,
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
    "x": 5,
    "y": 1,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 4,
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
    "type": "paint",
    "color": "purple",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "antenna",
    "x": 5,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 746000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 47,
  "name": "Phone Home",
  "hint": "A big one. No rush.",
  "layout": [
   ". . . . # . .",
   ". . . . . . A",
   ". . # ~ . . .",
   ". . . . . . .",
   ". . ~ ~ ~ . B",
   ". . . . . . .",
   ". . . . . . .",
   ". . . . . . ."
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
   }
  ],
  "boxes": [
   {
    "id": "A",
    "wants": [
     {
      "color": "blue",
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
      "color": "purple",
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
    "y": 1,
    "dir": 0
   },
   {
    "type": "antenna",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "purple",
    "x": 2,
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
    "type": "fan",
    "x": 1,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 747000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 48,
  "name": "Parallel Universe",
  "hint": "Change one. Leave the other alone.",
  "layout": [
   ". . . . . # .",
   ". . . . . . #",
   ". B . # . . .",
   ". # . . . . C",
   ". . . . . . .",
   ". . . . ~ . .",
   ". . . . . . .",
   ". . . A . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 4,
    "cats": [
     {
      "color": "green",
      "size": "medium"
     }
    ]
   },
   {
    "side": "bottom",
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
      "color": "purple",
      "size": "medium",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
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
    "count": 2,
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
    "type": "antenna",
    "count": 1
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
    "type": "antenna",
    "x": 3,
    "y": 5,
    "dir": 0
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
    "y": 2,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 748001,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 49,
  "name": "Beam Me Up, Kitty",
  "hint": "Try it, watch it, fix it.",
  "layout": [
   ". . A # . . #",
   ". . . . . . B",
   ". . . . . . .",
   ". . ~ . . ~ .",
   ". . ~ . . . .",
   ". . . . ~ . .",
   ". . . . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 6,
    "cats": [
     {
      "color": "pink",
      "size": "large"
     }
    ]
   },
   {
    "side": "left",
    "at": 5,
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
    "type": "smol",
    "count": 1
   },
   {
    "type": "antenna",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "paint",
    "color": "blue",
    "x": 1,
    "y": 5,
    "dir": 0
   },
   {
    "type": "smol",
    "x": 3,
    "y": 6,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 5,
    "dir": 3
   },
   {
    "type": "fan",
    "x": 2,
    "y": 6,
    "dir": 3
   },
   {
    "type": "antenna",
    "x": 3,
    "y": 3,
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
  "template": "mixed",
  "seed": 749000,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 50,
  "name": "Mission: Impawsible",
  "hint": "Some cats can share a machine.",
  "layout": [
   "~ . . . . # .",
   ". . ~ . . B .",
   ". . ~ # ~ . .",
   ". . . . . . .",
   ". . . . ~ . .",
   ". . . . # . .",
   ". . . . . . .",
   ". . A . . # ."
  ],
  "doors": [
   {
    "side": "left",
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
      "color": "green",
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
    "type": "fan",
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
    "type": "antenna",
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
    "type": "antenna",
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
    "type": "smol",
    "x": 5,
    "y": 2,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 3,
    "y": 6,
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
    "type": "fan",
    "x": 2,
    "y": 0,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 750005,
  "palette": [
   "green",
   "purple",
   "pink",
   "blue"
  ]
 },
 {
  "id": 53,
  "name": "Dead Tired",
  "hint": "The order says more than one.",
  "layout": [
   ". . . . . .",
   ". . . . . .",
   ". . . . . .",
   ". . . . . .",
   "B . . . . .",
   "# A . . . .",
   ". . . . # ."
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
    "type": "copycat",
    "count": 1,
    "dir": 1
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
    "x": 3,
    "y": 4,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 5,
    "dir": 2
   }
  ],
  "difficulty": "medium",
  "template": "duplicate",
  "seed": 753000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 55,
  "name": "Monster Mash",
  "hint": "Here they come!",
  "layout": [
   ". . . . . .",
   "A . . . . .",
   ". . . # . .",
   ". . . . . .",
   "# . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 4,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     },
     {
      "color": "black",
      "size": "medium"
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
      "color": "black",
      "size": "small",
      "gear": [
       "cloak"
      ],
      "count": 2
     },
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
    "type": "redirector",
    "count": 1,
    "dir": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "cloak",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "smol",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "cloak",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 1,
    "dir": 2
   }
  ],
  "difficulty": "medium",
  "template": "chaos",
  "seed": 755000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 56,
  "name": "Belfry Business",
  "hint": "Same cat, different orders.",
  "layout": [
   ". # B . .",
   ". . . . .",
   ". . . # .",
   ". . . . .",
   ". # . # .",
   ". . A . .",
   ". . ~ . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 4,
     "y": 3
    },
    "dir": 2,
    "cats": [
     {
      "color": "red",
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
      "color": "red",
      "size": "large",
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
    "y": 3,
    "dir": 1
   },
   {
    "type": "wings",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "converter",
    "form": "vampire",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "specialize",
  "seed": 756011,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 57,
  "name": "Secret Passage",
  "hint": "There is a gap. There is always a gap.",
  "layout": [
   ". . B ~ A .",
   ". # . . . .",
   ". # . ~ . .",
   ". . . . . .",
   ". . # # . #"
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
   },
   {
    "side": "bottom",
    "at": 1,
    "cats": [
     {
      "color": "red",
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
    "x": 4,
    "y": 2,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
    "dir": 3
   }
  ],
  "difficulty": "medium",
  "template": "obstacle",
  "seed": 757000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 58,
  "name": "Cloak and Dagger",
  "hint": "Every machine earns its place.",
  "layout": [
   ". . ~ . . .",
   ". # . . . .",
   ". . . . . #",
   ". # . # # .",
   ". . . . ~ .",
   ". . . . A .",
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
    "count": 2,
    "dir": 1
   },
   {
    "type": "launcher",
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
    "type": "redirector",
    "x": 0,
    "y": 2,
    "dir": 0
   },
   {
    "type": "cloak",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "wings",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 2,
    "dir": 1
   }
  ],
  "difficulty": "medium",
  "template": "mixed",
  "seed": 758001,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 59,
  "name": "Bone Appetit",
  "hint": "Plan the whole route first.",
  "layout": [
   ". . . . .",
   ". # . . .",
   ". . . . B",
   ". . . . .",
   "~ . # . .",
   "~ . . . .",
   ". A . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 4,
     "y": 3
    },
    "dir": 2,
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
      "form": "skeleton",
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
      "form": "ghost",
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
    "type": "converter",
    "count": 2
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
    "type": "converter",
    "form": "skeleton",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "converter",
    "form": "ghost",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 759009,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 60,
  "name": "Full Moon Frenzy",
  "hint": "Start with the fussiest box.",
  "layout": [
   ". . . . .",
   "# . . . B",
   ". . ~ . .",
   "# . # . .",
   ". A . . .",
   ". . . . .",
   ". . . . ."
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
      "form": "vampire",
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
    "x": 1,
    "y": 2,
    "dir": 1
   },
   {
    "type": "converter",
    "form": "vampire",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "cloak",
    "x": 2,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 760007,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 61,
  "name": "Bat Out of Bed",
  "hint": "Same cat, different orders.",
  "layout": [
   ". . . . . .",
   "B . # ~ . ~",
   ". . . . . #",
   ". . . . . .",
   "# . ~ . . ~",
   ". . . . A .",
   "# . . . . ."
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
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "wings",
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
    "type": "smol",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "wings",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 1,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 761007,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 62,
  "name": "No Body Home",
  "hint": "Looks first, or route first? You decide.",
  "layout": [
   ". . . . B .",
   "~ . . . . .",
   ". . # . . .",
   ". . . . . .",
   ". . . # . .",
   ". A # . . .",
   ". . . . # ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   },
   {
    "side": "bottom",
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
      "size": "medium",
      "form": "skeleton",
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
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "cloak",
    "x": 1,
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
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 762002,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 63,
  "name": "Thrown Out of the Castle",
  "hint": "Mind where they land.",
  "layout": [
   ". . . . . .",
   ". A ~ . . .",
   "# . . . . .",
   ". # ~ . . .",
   ". . # . . .",
   ". . . # B ~",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 2,
    "cats": [
     {
      "color": "red",
      "size": "large"
     }
    ]
   },
   {
    "side": "right",
    "at": 4,
    "cats": [
     {
      "color": "red",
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
      "size": "large",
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
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 1
   },
   {
    "type": "launcher",
    "x": 2,
    "y": 5,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 2,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 763001,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 64,
  "name": "Body Double",
  "hint": "Who goes where?",
  "layout": [
   "~ . . A . .",
   "# . . . . .",
   ". . . . # .",
   ". . # . . .",
   ". . . . . .",
   ". . . # . .",
   ". C . . B ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 3,
    "cats": [
     {
      "color": "red",
      "size": "medium"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 2,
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
      "color": "black",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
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
    "type": "copycat",
    "count": 1,
    "dir": 1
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
    "x": 3,
    "y": 3,
    "dir": 3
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
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 764000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 65,
  "name": "Family Crypt",
  "hint": "Here they come!",
  "layout": [
   ". . A . . #",
   ". . . . . .",
   ". . . . # .",
   ". # . . # .",
   ". . . . . .",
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
     },
     {
      "color": "white",
      "size": "large"
     },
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
      "color": "black",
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
      "color": "white",
      "size": "small",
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
    "count": 2,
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
    "type": "redirector",
    "x": 2,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "medium",
  "template": "chaos",
  "seed": 765001,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 66,
  "name": "Winging It",
  "hint": "Some cats can share a machine.",
  "layout": [
   ". B . . . . .",
   ". . . . . . .",
   ". # . . . . .",
   ". ~ # . . . .",
   ". . . . . . .",
   ". . . . # . .",
   ". . # . . . .",
   ". . . . # A ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 3,
    "cats": [
     {
      "color": "red",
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
      "color": "red",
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
    "type": "copycat",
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
    "type": "copycat",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "cloak",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "wings",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 4,
    "dir": 1
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 4,
    "dir": 3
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
  "id": 67,
  "name": "Dressed to Chill",
  "hint": "Twins, but make it fashion.",
  "layout": [
   ". # . . . . .",
   ". . . . . . B",
   ". . # . . # .",
   ". . ~ . . . .",
   ". . . . . . .",
   ". . . . . . #",
   ". . ~ ~ . . A",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "right",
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
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 1
   },
   {
    "type": "cloak",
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
    "type": "cloak",
    "x": 1,
    "y": 5,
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
    "y": 1,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 6,
    "dir": 0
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
  "id": 68,
  "name": "Grave Mistake",
  "hint": "Work backwards from the box.",
  "layout": [
   ". # . ~ . .",
   "# . . # A .",
   ". . . . . .",
   "# . . . # .",
   "# . . . . .",
   ". . B ~ . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 4,
    "cats": [
     {
      "color": "grey",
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
    "count": 5,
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
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 1,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 2,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "obstacle",
  "seed": 768000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 69,
  "name": "Fangs a Lot",
  "hint": "Try it, watch it, fix it.",
  "layout": [
   ". . . . # . .",
   ". # A ~ ~ . .",
   ". . . . . . .",
   ". . . . . # .",
   ". . . . . . .",
   "B . . # . . .",
   ". . . . . . .",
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
    "pad": {
     "x": 0,
     "y": 1
    },
    "dir": 1,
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
      "form": "skeleton",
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
    "type": "converter",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "converter",
    "form": "skeleton",
    "x": 4,
    "y": 3,
    "dir": 0
   },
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
    "dir": 3
   },
   {
    "type": "paint",
    "color": "red",
    "x": 0,
    "y": 4,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 1,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 769000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 70,
  "name": "Grand Opening Night",
  "hint": "Take it one cat at a time.",
  "layout": [
   ". ~ . . . .",
   ". ~ . ~ B .",
   ". . . ~ . .",
   ". . . . . .",
   ". . . . . .",
   ". . . # . .",
   ". . . . A .",
   ". . . # . ."
  ],
  "doors": [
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
    "form": "ghost",
    "x": 3,
    "y": 6,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 6,
    "dir": 3
   },
   {
    "type": "cloak",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 2,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 770001,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 71,
  "name": "Mirror, Mirror",
  "hint": "Same cat, different orders.",
  "layout": [
   ". . . . . # .",
   "B . # ~ . . .",
   "# . . # . . .",
   ". . . . . . .",
   ". . . ~ . . .",
   ". . . . . . ~",
   ". . . . . . A",
   ". . . . # . ."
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
    "type": "wings",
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
    "type": "wings",
    "x": 4,
    "y": 5,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "red",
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
    "type": "redirector",
    "x": 4,
    "y": 6,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 771009,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 72,
  "name": "Something's Brewing",
  "hint": "Looks first, or route first? You decide.",
  "layout": [
   ". . . . . . .",
   ". . . . . . .",
   ". . . . . B #",
   ". . ~ # . ~ .",
   ". . # . . . .",
   "# . . . . . .",
   ". . . . . A ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 1,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     }
    ]
   },
   {
    "pad": {
     "x": 4,
     "y": 5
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
      "color": "red",
      "size": "large",
      "form": "vampire",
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
    "type": "launcher",
    "x": 5,
    "y": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "red",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "cloak",
    "x": 5,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 5,
    "dir": 3
   },
   {
    "type": "converter",
    "form": "vampire",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 772000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 73,
  "name": "The Velvet Room",
  "hint": "Mind where they land.",
  "layout": [
   ". . . . . .",
   "A . # ~ . .",
   "B . . ~ . .",
   ". . ~ . # .",
   "# . # . ~ ~",
   "# . . # . #",
   ". . . . . .",
   ". # . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 6,
    "cats": [
     {
      "color": "grey",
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
    "count": 4,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 1,
    "y": 6,
    "dir": 3
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 5,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 2,
    "y": 5,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 2,
    "dir": 2
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 5,
    "dir": 3
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 1,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 773002,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 74,
  "name": "Two Coffins, Please",
  "hint": "Who goes where?",
  "layout": [
   ". . . . . . .",
   "~ . # # . . B",
   ". . . . . . .",
   ". . . . ~ . .",
   ". . # . . # #",
   ". . . # . A .",
   ". . . . # . ."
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
    "count": 6,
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
    "x": 1,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 1
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 1,
    "dir": 0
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
    "dir": 1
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
  "seed": 774002,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 75,
  "name": "Haunted House Party",
  "hint": "Here they come!",
  "layout": [
   ". . . . . . .",
   ". . . . . . ~",
   ". B ~ ~ . . .",
   "# . . . . . .",
   ". . . # . . .",
   ". . . . . . .",
   ". . . # . . .",
   ". . . . A . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 0,
     "y": 5
    },
    "dir": 0,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     },
     {
      "color": "grey",
      "size": "large"
     },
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
      "size": "medium",
      "form": "vampire",
      "count": 1
     },
     {
      "color": "grey",
      "size": "large",
      "form": "vampire",
      "count": 1
     },
     {
      "color": "black",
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
      "form": "vampire",
      "gear": [
       "cloak"
      ],
      "count": 1
     },
     {
      "color": "grey",
      "size": "large",
      "form": "vampire",
      "gear": [
       "cloak"
      ],
      "count": 1
     },
     {
      "color": "black",
      "size": "small",
      "form": "vampire",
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
    "form": "vampire",
    "x": 3,
    "y": 5,
    "dir": 0
   },
   {
    "type": "copycat",
    "x": 4,
    "y": 5,
    "dir": 1
   },
   {
    "type": "cloak",
    "x": 4,
    "y": 3,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 2,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "chaos",
  "seed": 775000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 76,
  "name": "Night Flight",
  "hint": "Start with the fussiest box.",
  "layout": [
   ". . . . . . .",
   "# . . . . . .",
   ". . . . . . .",
   ". . . . # # .",
   ". . . . ~ . B",
   ". . # . . . #",
   ". . . . ~ A ."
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
      "color": "red",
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
    "type": "redirector",
    "x": 2,
    "y": 2,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "white",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 2,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 776003,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 77,
  "name": "Ghostly Giant",
  "hint": "Twins, but make it fashion.",
  "layout": [
   ". . A . . .",
   ". . . ~ B .",
   ". . . # . #",
   ". . . . . .",
   ". . ~ ~ . .",
   ". # ~ ~ . .",
   ". . . . . .",
   ". . . . . ."
  ],
  "doors": [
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
      "color": "white",
      "size": "medium",
      "gear": [
       "wings",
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
    "type": "copycat",
    "x": 4,
    "y": 3,
    "dir": 1
   },
   {
    "type": "cloak",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "wings",
    "x": 4,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 6,
    "dir": 2
   },
   {
    "type": "launcher",
    "x": 2,
    "y": 6,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 777035,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 78,
  "name": "Spirited Away-ish",
  "hint": "Every machine earns its place.",
  "layout": [
   ". . . . . .",
   ". A . . B .",
   "~ . . # . .",
   ". . . . . .",
   ". . ~ . # .",
   ". . . . # .",
   ". . # . . #",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 3,
    "cats": [
     {
      "color": "red",
      "size": "large"
     }
    ]
   },
   {
    "pad": {
     "x": 1,
     "y": 4
    },
    "dir": 1,
    "cats": [
     {
      "color": "red",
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
    "type": "paint",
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
    "x": 3,
    "y": 3,
    "dir": 2
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 6,
    "dir": 0
   },
   {
    "type": "cloak",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 6,
    "dir": 3
   },
   {
    "type": "converter",
    "form": "vampire",
    "x": 4,
    "y": 3,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "black",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 3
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
  "id": 79,
  "name": "Double Toil",
  "hint": "A big one. No rush.",
  "layout": [
   ". . . ~ . . .",
   ". # A . . . .",
   ". . . . . . .",
   ". # . . # # .",
   ". # . . . . .",
   ". . . . . . #",
   ". . . . . . .",
   ". . ~ . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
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
      "color": "grey",
      "size": "small",
      "count": 1
     },
     {
      "color": "white",
      "size": "small",
      "form": "ghost",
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
    "y": 2,
    "dir": 0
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
    "x": 1,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 2,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 1,
    "dir": 2
   },
   {
    "type": "converter",
    "form": "ghost",
    "x": 1,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 6,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 6,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 779000,
  "palette": [
   "black",
   "grey",
   "red",
   "white"
  ]
 },
 {
  "id": 80,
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
  "id": 84,
  "name": "Duplicate File",
  "hint": "One cat in, more cats out.",
  "layout": [
   ". # . # . .",
   ". . . . . A",
   ". . # . . .",
   ". . # . . .",
   ". . . . B .",
   ". . . . . .",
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
    "count": 3,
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
  "difficulty": "medium",
  "template": "duplicate",
  "seed": 784000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 85,
  "name": "Shift Change",
  "hint": "Here they come!",
  "layout": [
   ". A . . .",
   ". . . . .",
   ". . . . .",
   ". . # . .",
   ". . . . .",
   ". . # . .",
   ". . # . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 4,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     },
     {
      "color": "white",
      "size": "small"
     },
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
      "color": "blue",
      "size": "large",
      "form": "robot",
      "count": 1
     },
     {
      "color": "blue",
      "size": "small",
      "form": "robot",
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
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "robot",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "blue",
    "x": 2,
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
  "difficulty": "medium",
  "template": "chaos",
  "seed": 785006,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 86,
  "name": "Zip File",
  "hint": "Check the order twice.",
  "layout": [
   ". . . . . .",
   ". . . . . .",
   ". . ~ . ~ .",
   ". . . . ~ .",
   ". . . . . .",
   ". . . . . #",
   ". . . . A ."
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
    "type": "paint",
    "color": "white",
    "x": 1,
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
    "type": "robot",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "smol",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 4,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "medium",
  "template": "mixed",
  "seed": 786140,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 87,
  "name": "Circuit Maze",
  "hint": "There is a gap. There is always a gap.",
  "layout": [
   ". # . . B .",
   ". # . # . .",
   ". . . . . .",
   "~ . . . . .",
   "A . . # . .",
   "# # . . . ."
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
    "pad": {
     "x": 4,
     "y": 3
    },
    "dir": 2,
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
    "x": 2,
    "y": 4,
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
    "type": "redirector",
    "x": 4,
    "y": 2,
    "dir": 3
   }
  ],
  "difficulty": "medium",
  "template": "obstacle",
  "seed": 787000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 88,
  "name": "Heavy Metal",
  "hint": "Every machine earns its place.",
  "layout": [
   ". . . . .",
   "~ . . . A",
   ". . ~ # .",
   "# . . . .",
   ". . # . ."
  ],
  "doors": [
   {
    "side": "bottom",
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
    "type": "robot",
    "x": 1,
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
   }
  ],
  "difficulty": "medium",
  "template": "mixed",
  "seed": 788000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 89,
  "name": "Colour Printer",
  "hint": "Read every order before you build.",
  "layout": [
   ". . . B . .",
   ". . . . . ~",
   ". . . . . .",
   ". . . . . .",
   ". . # . # .",
   ". . . . . A",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "left",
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
    "color": "grey",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 789012,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 90,
  "name": "System Overlord",
  "hint": "Some cats can share a machine.",
  "layout": [
   ". . # # . ~",
   ". . . . A #",
   "~ . . # . .",
   ". . . . . .",
   ". B . . . ."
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
    "y": 1,
    "dir": 0
   },
   {
    "type": "robot",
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
    "type": "paint",
    "color": "orange",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 790005,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 91,
  "name": "Firmware Update",
  "hint": "Same cat, different orders.",
  "layout": [
   ". B . # . .",
   ". . . . ~ .",
   ". . ~ . . .",
   ". . . . . .",
   ". . ~ # . .",
   ". . . A . .",
   ". . . . . ."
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
    "x": 1,
    "y": 3,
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
    "color": "blue",
    "x": 1,
    "y": 2,
    "dir": 0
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
  "seed": 791002,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 92,
  "name": "Does Not Compute",
  "hint": "Looks first, or route first? You decide.",
  "layout": [
   ". . . . . .",
   ". . ~ . . ~",
   ". . ~ . . .",
   ". . # . . .",
   ". . . . . .",
   ". . # . . .",
   ". A . . B #"
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   },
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
      "color": "orange",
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
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "orange",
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
    "type": "redirector",
    "x": 4,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 792000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 93,
  "name": "Animal Magnetism",
  "hint": "Mind where they land.",
  "layout": [
   ". . . . . .",
   "A . . . . .",
   "B . . # . .",
   "# # . . . .",
   ". . . . ~ .",
   ". . . . . #"
  ],
  "doors": [
   {
    "side": "left",
    "at": 4,
    "cats": [
     {
      "color": "white",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 5,
     "y": 3
    },
    "dir": 2,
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
    "count": 3,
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
    "x": 2,
    "y": 3,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 2,
    "dir": 2
   },
   {
    "type": "robot",
    "x": 1,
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
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 793001,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 94,
  "name": "Backup Copy",
  "hint": "Who goes where?",
  "layout": [
   ". # . . A #",
   ". . . # . ~",
   ". ~ . . . .",
   ". # . . ~ .",
   ". . . . B .",
   ". . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 3,
     "y": 4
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
      "color": "orange",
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
    "count": 3,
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
    "type": "redirector",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 2,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 794000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 95,
  "name": "Mass Production",
  "hint": "Here they come!",
  "layout": [
   ". ~ . . . .",
   ". . . . . .",
   ". # # . # .",
   "B . . . . A",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "blue",
      "size": "medium"
     },
     {
      "color": "blue",
      "size": "medium"
     },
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
      "color": "white",
      "size": "medium",
      "count": 3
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
      "count": 3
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
    "type": "robot",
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
    "type": "copycat",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 2,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "chaos",
  "seed": 795001,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 96,
  "name": "Memory Upgrade",
  "hint": "Everything you know. All at once.",
  "layout": [
   ". . . . . . .",
   ". . . . . . B",
   ". . ~ # . # .",
   ". . . . . . .",
   "~ . . . . . .",
   ". . . . . . .",
   ". . ~ . . . .",
   ". A . . . . ."
  ],
  "doors": [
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
    "type": "robot",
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
    "type": "robot",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 796000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 97,
  "name": "Tin Can Kitty",
  "hint": "In one side, out the other.",
  "layout": [
   ". . . . A .",
   ". . . . . .",
   ". . . . . ~",
   ". . ~ # . .",
   "# . . ~ . #",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 1,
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
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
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
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 2,
    "y": 4,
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
    "x": 4,
    "y": 5,
    "dir": 3
   },
   {
    "type": "robot",
    "x": 4,
    "y": 3,
    "dir": 0
   },
   {
    "type": "smol",
    "x": 4,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "teleport",
  "seed": 797000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 98,
  "name": "Nuts and Bolts",
  "hint": "Change one. Leave the other alone.",
  "layout": [
   ". B ~ . . . .",
   ". . # . . . .",
   ". . # . ~ . .",
   ". . . . . . .",
   ". . . . . . .",
   ". . . . . . .",
   ". . # . . A ."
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
    "y": 3,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 4,
    "y": 3,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 2,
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
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 798000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 99,
  "name": "Error 404: Cat",
  "hint": "Mind the corners.",
  "layout": [
   "# A # . . . .",
   ". . . . . . #",
   ". . # . . . .",
   "# . . . . . .",
   ". . . ~ . B .",
   ". # . . . # .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "top",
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
    "count": 6,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 2,
    "y": 4,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "obstacle",
  "seed": 799000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 100,
  "name": "Factory Reset",
  "hint": "Start with the fussiest box.",
  "layout": [
   ". ~ . . . . .",
   ". . . . . . .",
   "# . . # . . .",
   ". . . # . . .",
   ". B . . . . A",
   ". . . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 2,
     "y": 3
    },
    "dir": 3,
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
    "type": "robot",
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
    "type": "robot",
    "x": 4,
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
    "type": "paint",
    "color": "grey",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 5,
    "y": 1,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 2,
    "y": 4,
    "dir": 0,
    "pair": 0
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
  "id": 101,
  "name": "Robo-Purr",
  "hint": "Check the order twice.",
  "layout": [
   ". . . . . . .",
   ". . . . . . .",
   "~ . . . ~ . .",
   ". . . . . . .",
   "# . . # ~ . .",
   ". . # . . . .",
   ". A . . . . .",
   ". . . # . . ."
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
      "color": "blue",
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
    "type": "paint",
    "color": "blue",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "robot",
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
    "type": "magnet",
    "x": 5,
    "y": 4,
    "dir": 2
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 801008,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 102,
  "name": "Copy and Paste",
  "hint": "Take it one cat at a time.",
  "layout": [
   ". . . B . . .",
   ". . . . . . .",
   ". ~ # . . . #",
   ". . . . . . .",
   ". . . # . . #",
   ". . . . . . A",
   ". . . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 2,
     "y": 3
    },
    "dir": 1,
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
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 4,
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
    "type": "redirector",
    "x": 1,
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
    "type": "robot",
    "x": 3,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 802001,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 103,
  "name": "Ctrl + C",
  "hint": "Change one. Leave the other alone.",
  "layout": [
   ". . # . # . .",
   "~ . . . . A .",
   ". . . . . . .",
   ". . . . . . .",
   ". . . . . . .",
   ". . . . . B .",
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
    "y": 1,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 2,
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
    "type": "redirector",
    "x": 1,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 803000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 104,
  "name": "Pole Position",
  "hint": "Try it, watch it, fix it.",
  "layout": [
   ". . A . . . #",
   ". . . . . . .",
   ". ~ . # . . .",
   "# . . . . . .",
   ". . . . . B .",
   ". # . . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 5,
     "y": 5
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
    "pad": {
     "x": 5,
     "y": 3
    },
    "dir": 2,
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
      "color": "orange",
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
    "x": 3,
    "y": 5,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 2,
    "y": 5,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 2,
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
    "type": "smol",
    "x": 4,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 804001,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 105,
  "name": "Robot Uprising",
  "hint": "Here they come!",
  "layout": [
   ". B . . # .",
   ". . ~ . . .",
   ". . . . . .",
   ". . # . . .",
   ". . . . . .",
   ". . . . . .",
   ". A . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 2,
    "cats": [
     {
      "color": "orange",
      "size": "small"
     },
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
      "color": "blue",
      "size": "medium",
      "form": "robot",
      "count": 2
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
      "count": 2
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
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "copycat",
    "x": 1,
    "y": 2,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "blue",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 1,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "chaos",
  "seed": 805001,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 106,
  "name": "Iron Whiskers",
  "hint": "Up and over!",
  "layout": [
   ". . . . . . .",
   ". B . ~ . . .",
   ". # . . . . .",
   ". . . . . # .",
   ". . # # . . .",
   ". A . . # . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "orange",
      "size": "large"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 5,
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
    "count": 5,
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
    "x": 2,
    "y": 3,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 4,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 3
   },
   {
    "type": "robot",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 4,
    "y": 1,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 806000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 107,
  "name": "Parallel Processing",
  "hint": "Each box has its own favourite.",
  "layout": [
   ". . . . # .",
   ". . . . . A",
   ". . . . # .",
   ". . # . B ~",
   ". . ~ . . .",
   ". . . . . .",
   ". . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 3,
     "y": 5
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
    "x": 1,
    "y": 5,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 6,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 6,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 807000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 108,
  "name": "Attraction Ride",
  "hint": "Start with the fussiest box.",
  "layout": [
   ". . . . . . .",
   ". . # # . . .",
   ". . . . . # .",
   ". . . . . . .",
   "# . . ~ . ~ .",
   "# . ~ . . # .",
   ". . . . . . A",
   ". . . . . . ."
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
      "color": "blue",
      "size": "small",
      "count": 1
     },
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
    "count": 2,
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
    "x": 1,
    "y": 3,
    "dir": 1
   },
   {
    "type": "smol",
    "x": 1,
    "y": 5,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 6,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "blue",
    "x": 4,
    "y": 6,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 6,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 808000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 109,
  "name": "Cloud Storage",
  "hint": "No door? Make one.",
  "layout": [
   ". . A # . .",
   ". . . . . .",
   ". . . . . .",
   ". ~ . . . .",
   ". # . . . .",
   ". . . . . ~",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 2,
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
    "x": 1,
    "y": 2,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 1,
    "y": 5,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "robot",
    "x": 3,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 2
   },
   {
    "type": "smol",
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
    "type": "paint",
    "color": "grey",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "teleport",
  "seed": 809000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 110,
  "name": "Mainframe",
  "hint": "Take it one cat at a time.",
  "layout": [
   ". . . . . . .",
   ". . . B . . .",
   ". . . . . . .",
   ". . # . ~ . #",
   ". . . . . . .",
   ". . . # # . .",
   ". . A . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "right",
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
    "x": 5,
    "y": 4,
    "dir": 1
   },
   {
    "type": "robot",
    "x": 5,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 6,
    "dir": 2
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
    "y": 4,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "smol",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "blue",
    "x": 4,
    "y": 6,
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
  "id": 111,
  "name": "Magnetic Field Trip",
  "hint": "Same cat, different orders.",
  "layout": [
   ". A . . . B .",
   ". . . . . . .",
   ". . . . # . .",
   ". ~ . . . . .",
   ". ~ . # # . .",
   ". . . . . . .",
   "# . . . . . .",
   ". . # . . . #"
  ],
  "doors": [
   {
    "pad": {
     "x": 3,
     "y": 3
    },
    "dir": 0,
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
    "count": 2,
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
    "type": "paint",
    "color": "grey",
    "x": 5,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 5,
    "dir": 2
   },
   {
    "type": "robot",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 1,
    "y": 5,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 811005,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 112,
  "name": "Low Battery",
  "hint": "Looks first, or route first? You decide.",
  "layout": [
   ". . . . . .",
   "A . . . . .",
   ". . . . . .",
   ". ~ . . . .",
   ". . . # . #",
   ". . B . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 0,
     "y": 2
    },
    "dir": 0,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 4,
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
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 4,
    "y": 3,
    "dir": 2
   },
   {
    "type": "paint",
    "color": "blue",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 2,
    "dir": 3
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
    "y": 1,
    "dir": 2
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
  "seed": 812001,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 113,
  "name": "Download Complete",
  "hint": "Read every order before you build.",
  "layout": [
   ". . . . . . .",
   ". . . . . . .",
   "B . . . . . .",
   ". . . ~ . . .",
   ". . . . . . #",
   ". . . . # . .",
   ". . . . . . .",
   ". . . . . A ."
  ],
  "doors": [
   {
    "side": "bottom",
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
    "y": 4,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 2,
    "y": 4,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 3,
    "y": 2,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 4,
    "dir": 1
   },
   {
    "type": "chonk",
    "x": 5,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 813000,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 114,
  "name": "Maximum Voltage",
  "hint": "Where they split is the trick.",
  "layout": [
   ". . . . . . .",
   ". . . . . . B",
   ". . . # . . #",
   ". . . . . . .",
   ". . . . . . .",
   ". # . . . . .",
   ". . . ~ # . A",
   ". . . . . . ."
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
    "count": 1,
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
    "type": "chonk",
    "count": 1
   },
   {
    "type": "smol",
    "count": 1
   },
   {
    "type": "robot",
    "count": 2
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
    "type": "robot",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "smol",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "robot",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 2,
    "y": 6,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 814081,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 115,
  "name": "Assembly Required",
  "hint": "Here they come!",
  "layout": [
   ". . . . A .",
   ". . . # . .",
   ". . . . . .",
   ". . ~ . . .",
   ". . . . . .",
   ". . ~ . . .",
   "B . . . . ~",
   ". . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 3,
     "y": 2
    },
    "dir": 1,
    "cats": [
     {
      "color": "white",
      "size": "small"
     },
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
      "form": "robot",
      "count": 1
     },
     {
      "color": "grey",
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
      "color": "orange",
      "size": "small",
      "count": 1
     },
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
    "type": "copycat",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 2
   },
   {
    "type": "robot",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "paint",
    "color": "grey",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "copycat",
    "x": 3,
    "y": 6,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 2,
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
    "type": "robot",
    "x": 4,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "chaos",
  "seed": 815002,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 116,
  "name": "Turing Test",
  "hint": "Check the order twice.",
  "layout": [
   ". . . ~ A .",
   ". . # # . .",
   ". . . . . .",
   ". . . . ~ #",
   "~ B . . . .",
   ". . . . # .",
   ". . . . . ."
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
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 2,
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
    "type": "robot",
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 4,
    "dir": 2
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 816004,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 117,
  "name": "Beep Boop Meow",
  "hint": "Walking is not an option here.",
  "layout": [
   ". . . # . . .",
   ". . . . . # .",
   "# . . ~ . . .",
   ". . . . . # .",
   ". . . . . ~ .",
   ". . . . . B .",
   ". A . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 6,
     "y": 5
    },
    "dir": 3,
    "cats": [
     {
      "color": "grey",
      "size": "medium"
     }
    ]
   },
   {
    "side": "top",
    "at": 4,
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
    "count": 6,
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
    "y": 4,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 4,
    "dir": 1
   },
   {
    "type": "robot",
    "x": 6,
    "y": 3,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 5,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 6,
    "y": 1,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 1,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 2,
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
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 817001,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 118,
  "name": "Opposites Attract",
  "hint": "After the copy, they go their own ways.",
  "layout": [
   ". . . . . . .",
   ". . ~ # . . B",
   ". . . . . ~ .",
   ". . # . . . .",
   ". . . . ~ . ~",
   ". . . . . . .",
   ". . . . . A ~",
   ". . . . # . ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 4,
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
    "type": "redirector",
    "x": 3,
    "y": 4,
    "dir": 3
   },
   {
    "type": "copycat",
    "x": 3,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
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
    "type": "robot",
    "x": 2,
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
    "type": "magnet",
    "x": 1,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 818001,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 119,
  "name": "Wireless Transfer",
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
  "id": 120,
  "name": "The Singularikitty",
  "hint": "Everything you know. All at once.",
  "layout": [
   ". . . . . . .",
   ". . . # ~ . .",
   ". . . . . ~ .",
   ". . . . ~ # .",
   ". # . . . . .",
   ". ~ . . . . .",
   "A . . . . . .",
   ". . . . . B ."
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
    "count": 2,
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
    "type": "paint",
    "count": 1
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
    "color": "blue",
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
    "type": "magnet",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "magnet",
    "x": 5,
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
    "type": "chonk",
    "x": 5,
    "y": 4,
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
  "seed": 820024,
  "palette": [
   "grey",
   "blue",
   "orange",
   "white"
  ]
 },
 {
  "id": 123,
  "name": "Suit Yourself",
  "hint": "Change one. Leave the other alone.",
  "layout": [
   "~ . . . B #",
   ". . . . . .",
   ". . . # . .",
   ". . . . . .",
   ". . . ~ . .",
   ". . . . A .",
   ". . . . . ."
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
    "x": 4,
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
    "type": "armour",
    "x": 4,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "specialize",
  "seed": 823002,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 124,
  "name": "Dungeon Crawl",
  "hint": "Mind the corners.",
  "layout": [
   ". . # . .",
   ". B . . .",
   "# . . . #",
   ". . . . A",
   "# . # . .",
   ". . . . .",
   ". . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 3,
     "y": 2
    },
    "dir": 2,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     }
    ]
   },
   {
    "side": "top",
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
    "count": 3,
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
    "x": 1,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "obstacle",
  "seed": 824000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 125,
  "name": "Market Day",
  "hint": "Here they come!",
  "layout": [
   ". . . . .",
   ". . . . .",
   ". . . . .",
   ". . # . .",
   ". A . . .",
   ". . # . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 4,
    "cats": [
     {
      "color": "grey",
      "size": "large"
     },
     {
      "color": "black",
      "size": "small"
     },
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
      "size": "large",
      "gear": [
       "crown"
      ],
      "count": 1
     },
     {
      "color": "black",
      "size": "small",
      "gear": [
       "crown"
      ],
      "count": 1
     },
     {
      "color": "black",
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
    "type": "crown",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "black",
    "x": 2,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "chaos",
  "seed": 825000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 126,
  "name": "Incoming!",
  "hint": "Check the order twice.",
  "layout": [
   ". . . . . .",
   ". . . . . .",
   ". . # ~ . .",
   ". . # . # ~",
   ". . . . . A",
   ". . . . # ."
  ],
  "doors": [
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
      "color": "orange",
      "size": "large",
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
    "type": "launcher",
    "x": 4,
    "y": 2,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 1
   },
   {
    "type": "armour",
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
    "type": "crown",
    "x": 2,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "mixed",
  "seed": 826000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 127,
  "name": "Twin Princes",
  "hint": "A big one. No rush.",
  "layout": [
   ". . . . .",
   ". . . # .",
   "B . . . ~",
   ". . . . .",
   ". . # . .",
   ". . . . .",
   ". . . A ."
  ],
  "doors": [
   {
    "side": "left",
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
    "y": 3,
    "dir": 1
   },
   {
    "type": "smol",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 2,
    "dir": 2
   },
   {
    "type": "crown",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 827017,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 128,
  "name": "Once Upon a Time",
  "hint": "Every machine earns its place.",
  "layout": [
   ". A . . B",
   ". . . . .",
   ". ~ . ~ .",
   ". ~ . . .",
   ". ~ . # .",
   ". . . . .",
   "# . # . ."
  ],
  "doors": [
   {
    "side": "bottom",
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
     "y": 6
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
    "type": "smol",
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
    "type": "smol",
    "x": 4,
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
    "type": "fan",
    "x": 1,
    "y": 5,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 828121,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 129,
  "name": "Hear Ye, Hear Ye",
  "hint": "Try it, watch it, fix it.",
  "layout": [
   ". . . . .",
   ". . ~ A .",
   ". . . . ~",
   ". . . B .",
   ". . # . #"
  ],
  "doors": [
   {
    "side": "left",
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
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "white",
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
    "type": "armour",
    "x": 2,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 829000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 130,
  "name": "Castle Siege",
  "hint": "Some cats can share a machine.",
  "layout": [
   ". . # . . .",
   ". . . . . A",
   ". . . ~ ~ #",
   ". . . . . B",
   ". . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 2,
     "y": 3
    },
    "dir": 3,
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
    "type": "copycat",
    "count": 1,
    "dir": 1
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
    "y": 1,
    "dir": 0
   },
   {
    "type": "chonk",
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
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 3,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 830019,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 131,
  "name": "By Royal Decree",
  "hint": "Up and over!",
  "layout": [
   ". . # B . .",
   ". . A . . .",
   ". . ~ # . .",
   ". . ~ # # .",
   "# . . . # ~",
   ". . . . . .",
   ". ~ . . . ."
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
    "side": "left",
    "at": 5,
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
    "type": "fan",
    "x": 2,
    "y": 5,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 3,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 831005,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 132,
  "name": "Two Kingdoms",
  "hint": "Each box has its own favourite.",
  "layout": [
   ". . . . . .",
   "# . . . . .",
   ". . . . . .",
   ". ~ . # . .",
   ". . . ~ . .",
   "A . . . . .",
   ". # ~ B # ."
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
    "type": "copycat",
    "count": 1,
    "dir": 1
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
    "type": "redirector",
    "x": 2,
    "y": 5,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 3,
    "y": 2,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 832001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 133,
  "name": "Body Doubles",
  "hint": "One copy can save you a lot of work.",
  "layout": [
   ". . . . . .",
   ". . . . . .",
   "B . . . . ~",
   "# . . . . .",
   ". . . . . ~",
   "A . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "right",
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
    "x": 4,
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
    "type": "redirector",
    "x": 4,
    "y": 2,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 2
   },
   {
    "type": "smol",
    "x": 2,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 833039,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 134,
  "name": "Mirror Mischief",
  "hint": "No door? Make one.",
  "layout": [
   ". . . . .",
   ". . # # #",
   ". . ~ . .",
   ". . . . .",
   ". . . . .",
   "~ A . . ."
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
    "y": 2,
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
    "type": "armour",
    "x": 3,
    "y": 0,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 0,
    "dir": 1
   },
   {
    "type": "crown",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 1,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "teleport",
  "seed": 834002,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 135,
  "name": "Banquet for Many",
  "hint": "Here they come!",
  "layout": [
   ". . . . . .",
   ". . . . . .",
   "~ . . . . .",
   ". . . . # .",
   "B . . . A .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 3,
    "cats": [
     {
      "color": "black",
      "size": "large"
     },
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
      "color": "black",
      "size": "medium",
      "count": 1
     },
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
      "color": "black",
      "size": "medium",
      "gear": [
       "armour"
      ],
      "count": 1
     },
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
   }
  ],
  "solution": [
   {
    "type": "smol",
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
    "type": "armour",
    "x": 2,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "medium",
  "template": "chaos",
  "seed": 835001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 136,
  "name": "Quest Accepted",
  "hint": "Same cat, different orders.",
  "layout": [
   ". . # . ~ . .",
   "B . . . . . #",
   "# . # . . # .",
   ". . . . . # .",
   ". . . . # . .",
   "~ . . . . . .",
   ". . . . . A ."
  ],
  "doors": [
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
      "color": "black",
      "size": "large",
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
    "type": "paint",
    "count": 2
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
    "type": "paint",
    "color": "black",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 2,
    "y": 1,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 836005,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 137,
  "name": "Labyrinth",
  "hint": "There is a gap. There is always a gap.",
  "layout": [
   ". . . . ~ .",
   "A . . ~ . #",
   "# ~ . . . .",
   ". . . ~ . .",
   ". # . . . .",
   "# . . . . .",
   ". . B # . ."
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
   },
   {
    "pad": {
     "x": 2,
     "y": 5
    },
    "dir": 0,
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
      "color": "orange",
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
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 6,
    "dir": 1
   }
  ],
  "solution": [
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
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
    "x": 4,
    "y": 5,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 4,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "obstacle",
  "seed": 837000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 138,
  "name": "Heir Mail",
  "hint": "Every machine earns its place.",
  "layout": [
   ". . # . . .",
   ". . . . . #",
   ". . # . . .",
   ". . . . . .",
   ". . ~ . . .",
   ". . . . . .",
   ". . . . A .",
   ". . . . . ."
  ],
  "doors": [
   {
    "side": "top",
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
    "type": "paint",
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
    "type": "redirector",
    "x": 3,
    "y": 3,
    "dir": 2
   },
   {
    "type": "smol",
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
    "type": "crown",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 6,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 3,
    "y": 6,
    "dir": 0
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
  "id": 139,
  "name": "Coat of Arms",
  "hint": "Plan the whole route first.",
  "layout": [
   ". . . . . . .",
   ". . . . . A .",
   ". . . . # . .",
   ". . . . # ~ .",
   ". . # . . ~ .",
   ". . . . . . .",
   ". . ~ . # . #",
   ". B # . . . ."
  ],
  "doors": [
   {
    "side": "bottom",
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
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "copycat",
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
    "type": "paint",
    "color": "grey",
    "x": 2,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 5,
    "dir": 1
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 5,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 839001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 140,
  "name": "King's Gambit",
  "hint": "Start with the fussiest box.",
  "layout": [
   ". . . . . .",
   ". . . . . .",
   ". . . . . .",
   ". . # # ~ ~",
   ". . ~ ~ . A",
   ". . . # . #",
   "# . . . . .",
   ". . . . B ."
  ],
  "doors": [
   {
    "pad": {
     "x": 5,
     "y": 2
    },
    "dir": 2,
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
    "type": "armour",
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
    "type": "paint",
    "color": "orange",
    "x": 1,
    "y": 3,
    "dir": 0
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
    "type": "fan",
    "x": 4,
    "y": 1,
    "dir": 1
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 4,
    "dir": 0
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
  "id": 141,
  "name": "Knight Shift",
  "hint": "Same cat, different orders.",
  "layout": [
   ". . . . . A .",
   ". B . . . . .",
   ". . . . . . .",
   ". . . . . . .",
   ". . . . # . .",
   "# . . . . . .",
   ". . # . . # ."
  ],
  "doors": [
   {
    "side": "bottom",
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
    "type": "redirector",
    "x": 5,
    "y": 5,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 841000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 142,
  "name": "Forged in Fur",
  "hint": "Looks first, or route first? You decide.",
  "layout": [
   ". . . . . . .",
   ". . . . . . .",
   ". . # ~ . ~ .",
   ". . . . . . .",
   ". . . . . . .",
   ". . . . . A .",
   ". . . . . . .",
   ". . # . . . ."
  ],
  "doors": [
   {
    "side": "right",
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
      "color": "orange",
      "size": "large",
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
    "x": 5,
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
    "type": "paint",
    "color": "orange",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 5,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 842000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 143,
  "name": "Siege Engine",
  "hint": "Mind where they land.",
  "layout": [
   ". A # . . . .",
   ". . . . . B .",
   "# . . # . # .",
   ". . # . . . .",
   ". . # . . ~ .",
   ". . . # ~ . .",
   ". . . . . . .",
   "# . . . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 3,
    "cats": [
     {
      "color": "orange",
      "size": "large"
     }
    ]
   },
   {
    "side": "bottom",
    "at": 5,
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
    "count": 3,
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
    "type": "launcher",
    "x": 5,
    "y": 5,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 3,
    "dir": 3
   },
   {
    "type": "launcher",
    "x": 4,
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
    "type": "launcher",
    "x": 2,
    "y": 5,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 843001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 144,
  "name": "Over the Moat",
  "hint": "Who goes where?",
  "layout": [
   ". . . . B .",
   "A . . # . .",
   ". # . . # .",
   ". . . . ~ .",
   ". . . . . .",
   "# . # . . .",
   "# C . . . ."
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
   },
   {
    "side": "bottom",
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
    "type": "launcher",
    "x": 4,
    "y": 4,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 3,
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
  "template": "branching",
  "seed": 844000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 145,
  "name": "The Whole Army",
  "hint": "Here they come!",
  "layout": [
   ". . . . .",
   "B . . . .",
   ". . # . .",
   ". . . . .",
   ". . . . .",
   ". . # . #",
   ". . . A ."
  ],
  "doors": [
   {
    "side": "left",
    "at": 4,
    "cats": [
     {
      "color": "black",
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
      "color": "black",
      "size": "medium",
      "gear": [
       "armour"
      ],
      "count": 1
     },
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
      "color": "orange",
      "size": "medium",
      "gear": [
       "armour"
      ],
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
    "type": "armour",
    "x": 2,
    "y": 4,
    "dir": 0
   },
   {
    "type": "copycat",
    "x": 3,
    "y": 4,
    "dir": 1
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
    "y": 1,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "chaos",
  "seed": 845002,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 146,
  "name": "Through the Looking Glass",
  "hint": "Some cats can share a machine.",
  "layout": [
   ". . # . . .",
   ". . . . . .",
   ". B . . . .",
   "# . . . . .",
   ". . . . . #",
   ". . . # . .",
   ". . . . . .",
   ". . . . A ."
  ],
  "doors": [
   {
    "side": "left",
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
      "color": "black",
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
    "x": 4,
    "y": 4,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "white",
    "x": 4,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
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
    "y": 2,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "crown",
    "x": 3,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 846000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 147,
  "name": "Chainmail Delivery",
  "hint": "In one side, out the other.",
  "layout": [
   ". . . A . .",
   ". . . . . .",
   ". . ~ . . .",
   "~ . . ~ . .",
   ". . . ~ . .",
   ". . # ~ . .",
   ". . . . . .",
   ". . . . . ."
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
    "dir": 1
   },
   {
    "type": "fan",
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
   },
   {
    "type": "crown",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 6,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "white",
    "x": 2,
    "y": 6,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 3,
    "y": 6,
    "dir": 3
   },
   {
    "type": "armour",
    "x": 3,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "teleport",
  "seed": 847001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 148,
  "name": "Storm the Castle",
  "hint": "Change one. Leave the other alone.",
  "layout": [
   ". ~ . . . . .",
   ". C ~ ~ ~ . .",
   ". A ~ # . . #",
   ". . . . . . .",
   ". # . . . . #",
   ". . . . . . #",
   ". . . . . B ."
  ],
  "doors": [
   {
    "side": "bottom",
    "at": 4,
    "cats": [
     {
      "color": "white",
      "size": "small"
     }
    ]
   },
   {
    "side": "right",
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
    "type": "chonk",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 5,
    "y": 4,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 2,
    "dir": 2
   },
   {
    "type": "fan",
    "x": 5,
    "y": 1,
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 848001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 149,
  "name": "Trebu-cat",
  "hint": "Try it, watch it, fix it.",
  "layout": [
   ". # . . . . .",
   ". . . . . . .",
   "# . # # # . .",
   "A . . . . . .",
   "# ~ . . . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "left",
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
   },
   {
    "type": "crown",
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
    "type": "launcher",
    "x": 4,
    "y": 1,
    "dir": 1
   },
   {
    "type": "redirector",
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
    "type": "redirector",
    "x": 5,
    "y": 3,
    "dir": 2
   },
   {
    "type": "crown",
    "x": 4,
    "y": 3,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 2,
    "y": 3,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 849000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 150,
  "name": "Round Table",
  "hint": "Take it one cat at a time.",
  "layout": [
   ". . . . . . .",
   ". B . . . . .",
   ". . ~ . . ~ .",
   ". . . . . . .",
   ". . . . . ~ .",
   ". A ~ . . . .",
   ". # . . . . .",
   ". # # . . . ."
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
    "x": 4,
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
    "type": "launcher",
    "x": 4,
    "y": 5,
    "dir": 2
   },
   {
    "type": "teleporter",
    "x": 4,
    "y": 1,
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
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 2
   },
   {
    "type": "paint",
    "color": "black",
    "x": 2,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 850001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 151,
  "name": "Royal Decoy",
  "hint": "Same cat, different orders.",
  "layout": [
   ". . . . . . .",
   ". C . . . B .",
   ". . . . . . .",
   "# . # . . ~ .",
   ". . . . . . A",
   ". . # ~ . ~ .",
   ". . . . . . ."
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
   },
   {
    "pad": {
     "x": 2,
     "y": 6
    },
    "dir": 0,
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
    "type": "paint",
    "color": "white",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 4,
    "y": 6,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 5,
    "y": 6,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 4,
    "dir": 3
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 851003,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 152,
  "name": "Good Knight",
  "hint": "Looks first, or route first? You decide.",
  "layout": [
   ". A . . B . .",
   ". . . . . . .",
   ". . . . . # .",
   ". . # . # . .",
   ". . . . ~ . .",
   ". . . # . . .",
   ". . . ~ . . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 3,
     "y": 4
    },
    "dir": 2,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 0,
     "y": 7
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
      "color": "orange",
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
    "y": 4,
    "dir": 3
   },
   {
    "type": "crown",
    "x": 1,
    "y": 2,
    "dir": 0
   },
   {
    "type": "armour",
    "x": 3,
    "y": 7,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 7,
    "dir": 3
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 5,
    "dir": 3
   },
   {
    "type": "smol",
    "x": 4,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 852001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 153,
  "name": "A Noble Cause",
  "hint": "Mind where they land.",
  "layout": [
   ". . # . . A .",
   "# . . . # . .",
   ". . ~ . . . .",
   ". . ~ ~ . . #",
   ". . . . . . B",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "left",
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
      "size": "medium",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 7,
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
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 1
   },
   {
    "type": "fan",
    "x": 1,
    "y": 3,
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
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 4,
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
  "template": "airborne",
  "seed": 853012,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 154,
  "name": "Ye Olde Post Office",
  "hint": "Who goes where?",
  "layout": [
   ". . . . . . .",
   "~ . . . . . .",
   ". . . ~ ~ C .",
   ". . . . . . .",
   ". . ~ . ~ . .",
   ". . . . . . B",
   "A . ~ ~ ~ . .",
   "# . . . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 6,
    "cats": [
     {
      "color": "orange",
      "size": "large"
     }
    ]
   },
   {
    "side": "top",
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
    "x": 2,
    "y": 3,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 5,
    "y": 6,
    "dir": 2
   },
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
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 3
   },
   {
    "type": "fan",
    "x": 1,
    "y": 2,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 854002,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 155,
  "name": "Peasant Revolt",
  "hint": "Here they come!",
  "layout": [
   ". B . . . . .",
   ". . # . . . .",
   ". . . . . . .",
   ". . ~ . . . .",
   ". . . . . . .",
   ". . # ~ . . A",
   ". . # # . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 5,
     "y": 2
    },
    "dir": 2,
    "cats": [
     {
      "color": "white",
      "size": "small"
     },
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
      "gear": [
       "armour"
      ],
      "count": 1
     },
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
      "size": "small",
      "count": 1
     },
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
    "type": "chonk",
    "count": 1
   },
   {
    "type": "armour",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "paint",
    "color": "grey",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "copycat",
    "x": 1,
    "y": 2,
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
    "type": "armour",
    "x": 4,
    "y": 5,
    "dir": 0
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
  "id": 156,
  "name": "Knight School",
  "hint": "Start with the fussiest box.",
  "layout": [
   ". . . . . .",
   ". . . . . .",
   ". . . ~ ~ .",
   ". . . . ~ .",
   ". . . ~ . .",
   ". . . . A .",
   ". . . . . B"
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
    "type": "armour",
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
    "type": "armour",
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
    "x": 5,
    "y": 4,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "launcher",
    "x": 4,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 856000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 157,
  "name": "Squire Size",
  "hint": "In one side, out the other.",
  "layout": [
   ". . . . . . .",
   ". . . . . . .",
   ". . . ~ . . .",
   ". . # . . # .",
   ". . ~ . . # .",
   ". A . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 1,
     "y": 4
    },
    "dir": 3,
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
    "count": 2,
    "dir": 1
   },
   {
    "type": "teleporter",
    "count": 2,
    "pair": 0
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
    "type": "redirector",
    "x": 1,
    "y": 2,
    "dir": 0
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
    "x": 2,
    "y": 5,
    "dir": 0,
    "pair": 0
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
    "type": "smol",
    "x": 5,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 1,
    "dir": 2
   },
   {
    "type": "armour",
    "x": 4,
    "y": 1,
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
  "template": "teleport",
  "seed": 857003,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 158,
  "name": "King Size",
  "hint": "Change one. Leave the other alone.",
  "layout": [
   ". . . . . C .",
   ". . . . . . .",
   ". . . . . . .",
   ". # . . . . #",
   "B . . . . . .",
   ". . . . . . .",
   ". . . . . A .",
   "# . . . . . ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 4,
    "cats": [
     {
      "color": "grey",
      "size": "small"
     }
    ]
   },
   {
    "pad": {
     "x": 5,
     "y": 3
    },
    "dir": 2,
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
    "type": "chonk",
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
    "y": 4,
    "dir": 1
   },
   {
    "type": "armour",
    "x": 5,
    "y": 5,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "orange",
    "x": 3,
    "y": 3,
    "dir": 0
   },
   {
    "type": "chonk",
    "x": 5,
    "y": 2,
    "dir": 0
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
    "dir": 2
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 858002,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 159,
  "name": "Tin Tabby",
  "hint": "Try it, watch it, fix it.",
  "layout": [
   ". . . . . . .",
   ". . . . . . .",
   ". . . . . # .",
   ". . . . . . .",
   ". . . . ~ # #",
   ". . . . . . A",
   ". . ~ ~ ~ B .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 4,
    "cats": [
     {
      "color": "black",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 5,
     "y": 3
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
    "type": "launcher",
    "x": 4,
    "y": 2,
    "dir": 1
   },
   {
    "type": "crown",
    "x": 3,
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
    "type": "smol",
    "x": 1,
    "y": 4,
    "dir": 0
   },
   {
    "type": "armour",
    "x": 1,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 1,
    "y": 6,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 859001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 160,
  "name": "The Dragon Is Out",
  "hint": "Everything you know. All at once.",
  "layout": [
   ". . . . . B .",
   ". . . . . . .",
   ". ~ . # . . .",
   ". ~ ~ . # . .",
   ". . . . . . .",
   ". . ~ . # . .",
   ". A . # # . .",
   ". . . . . . ."
  ],
  "doors": [
   {
    "side": "left",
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
      "color": "white",
      "size": "small",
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
    "type": "fan",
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
    "count": 2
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
    "y": 4,
    "dir": 1
   },
   {
    "type": "armour",
    "x": 5,
    "y": 5,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 5,
    "y": 3,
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
    "x": 2,
    "y": 6,
    "dir": 3
   },
   {
    "type": "paint",
    "color": "white",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 1,
    "dir": 2
   },
   {
    "type": "fan",
    "x": 1,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 860001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 161,
  "name": "Throne Away",
  "hint": "Same cat, different orders.",
  "layout": [
   ". . . . . .",
   ". . . . C .",
   ". . . . # .",
   ". . . . . .",
   "~ . . . . .",
   ". . . B ~ .",
   ". . A # # .",
   ". . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 5,
     "y": 1
    },
    "dir": 1,
    "cats": [
     {
      "color": "orange",
      "size": "small"
     }
    ]
   },
   {
    "pad": {
     "x": 0,
     "y": 3
    },
    "dir": 0,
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
      "size": "small",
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
    "x": 5,
    "y": 5,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "crown",
    "x": 3,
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
    "type": "redirector",
    "x": 3,
    "y": 1,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 861001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 162,
  "name": "Bellows and Whistles",
  "hint": "Looks first, or route first? You decide.",
  "layout": [
   ". . # . # .",
   "# . . . . .",
   ". . . . . .",
   ". . ~ . ~ .",
   ". . ~ . # .",
   ". . ~ . # .",
   ". . . . . .",
   ". A . . . B"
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
   },
   {
    "pad": {
     "x": 5,
     "y": 3
    },
    "dir": 1,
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
    "type": "fan",
    "count": 1,
    "dir": 1
   },
   {
    "type": "paint",
    "count": 2
   },
   {
    "type": "crown",
    "count": 1
   }
  ],
  "solution": [
   {
    "type": "paint",
    "color": "grey",
    "x": 3,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 3,
    "y": 6,
    "dir": 2
   },
   {
    "type": "fan",
    "x": 2,
    "y": 6,
    "dir": 3
   },
   {
    "type": "crown",
    "x": 2,
    "y": 2,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 1,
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
    "type": "redirector",
    "x": 1,
    "y": 1,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 862013,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 163,
  "name": "Wind in the Whiskers",
  "hint": "Mind where they land.",
  "layout": [
   ". ~ . ~ . . .",
   ". . . . . . .",
   ". # . ~ . . #",
   ". . . . . . .",
   ". . ~ . . . .",
   ". . . . ~ . .",
   "A . . # . . .",
   ". . . # . B ."
  ],
  "doors": [
   {
    "side": "top",
    "at": 2,
    "cats": [
     {
      "color": "orange",
      "size": "medium"
     }
    ]
   },
   {
    "pad": {
     "x": 5,
     "y": 1
    },
    "dir": 2,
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
      "size": "large",
      "count": 1
     }
    ]
   }
  ],
  "tray": [
   {
    "type": "redirector",
    "count": 7,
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
   }
  ],
  "solution": [
   {
    "type": "launcher",
    "x": 3,
    "y": 1,
    "dir": 1
   },
   {
    "type": "fan",
    "x": 2,
    "y": 2,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 6,
    "dir": 2
   },
   {
    "type": "redirector",
    "x": 3,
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
    "type": "redirector",
    "x": 1,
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
    "type": "redirector",
    "x": 4,
    "y": 4,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 5,
    "y": 4,
    "dir": 1
   }
  ],
  "difficulty": "challenging",
  "template": "airborne",
  "seed": 863025,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 164,
  "name": "Hot Air",
  "hint": "Who goes where?",
  "layout": [
   ". . . . . . .",
   ". . . # . . A",
   ". . . . . # .",
   ". . . . . . .",
   ". . # . . . .",
   ". . . . . . C",
   ". . ~ ~ ~ . B",
   ". . . . . . ."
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
      "color": "black",
      "size": "large",
      "count": 1
     }
    ]
   },
   {
    "id": "C",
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
    "count": 6,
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
    "y": 2,
    "dir": 0
   },
   {
    "type": "copycat",
    "x": 1,
    "y": 5,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 2,
    "dir": 3
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 1,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 1,
    "y": 6,
    "dir": 0
   },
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
   }
  ],
  "difficulty": "challenging",
  "template": "branching",
  "seed": 864001,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 165,
  "name": "Royal Parade",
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
  "id": 166,
  "name": "Shining Armour",
  "hint": "Take it one cat at a time.",
  "layout": [
   ". . A . . . #",
   ". . . . . . .",
   ". ~ ~ . . . .",
   ". # ~ . # # .",
   ". . . . . . B",
   "~ . . . . . .",
   ". . ~ ~ ~ . C",
   ". . . . . . ."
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
   },
   {
    "pad": {
     "x": 3,
     "y": 0
    },
    "dir": 1,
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
      "size": "large",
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
    "type": "fan",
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
    "type": "crown",
    "x": 3,
    "y": 5,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 2,
    "y": 5,
    "dir": 3
   },
   {
    "type": "chonk",
    "x": 4,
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
    "type": "armour",
    "x": 1,
    "y": 5,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 1,
    "y": 6,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 866000,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 167,
  "name": "Wizard's Shortcut",
  "hint": "In one side, out the other.",
  "layout": [
   ". A . . . .",
   ". . # # . .",
   ". . . . . ~",
   ". . . # . .",
   ". . . # . .",
   ". . ~ . . .",
   "~ . . . . .",
   ". . . . . ."
  ],
  "doors": [
   {
    "pad": {
     "x": 0,
     "y": 2
    },
    "dir": 1,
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
      "color": "grey",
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
    "count": 3,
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
    "type": "paint",
    "count": 1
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
    "type": "launcher",
    "x": 0,
    "y": 5,
    "dir": 0
   },
   {
    "type": "teleporter",
    "x": 3,
    "y": 5,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "teleporter",
    "x": 2,
    "y": 0,
    "dir": 0,
    "pair": 0
   },
   {
    "type": "crown",
    "x": 3,
    "y": 0,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 0,
    "dir": 1
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 4,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 4,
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
    "type": "redirector",
    "x": 1,
    "y": 6,
    "dir": 3
   },
   {
    "type": "chonk",
    "x": 1,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "teleport",
  "seed": 867040,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 168,
  "name": "Drawbridge Down",
  "hint": "Change one. Leave the other alone.",
  "layout": [
   ". . . # B . .",
   ". . # C . . .",
   ". . . . . . .",
   ". . . . . . .",
   ". . # . . . A",
   "~ . . . ~ . .",
   ". . . . . . .",
   ". . . . . . ."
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
    "type": "smol",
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
    "type": "chonk",
    "x": 1,
    "y": 3,
    "dir": 0
   },
   {
    "type": "smol",
    "x": 3,
    "y": 5,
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
    "y": 6,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 4,
    "y": 6,
    "dir": 3
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 4,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "specialize",
  "seed": 868003,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 169,
  "name": "Heavy Is the Head",
  "hint": "Try it, watch it, fix it.",
  "layout": [
   ". . # . . .",
   "# . . . . .",
   ". . . . . ~",
   ". . . . # .",
   ". . # ~ . A",
   ". # . . . ~",
   ". . . . B .",
   ". . . . ~ ."
  ],
  "doors": [
   {
    "side": "right",
    "at": 1,
    "cats": [
     {
      "color": "orange",
      "size": "small"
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
      "color": "orange",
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
      "size": "large",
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
    "y": 1,
    "dir": 1
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 4,
    "dir": 0
   },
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
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 4,
    "y": 5,
    "dir": 2
   },
   {
    "type": "armour",
    "x": 3,
    "y": 5,
    "dir": 0
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 5,
    "dir": 1
   },
   {
    "type": "redirector",
    "x": 2,
    "y": 6,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 3,
    "y": 6,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "mixed",
  "seed": 869009,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 },
 {
  "id": 170,
  "name": "Long Live the Kitty",
  "hint": "Some cats can share a machine.",
  "layout": [
   ". . . . . . .",
   ". . . . . . .",
   ". . ~ # . . #",
   ". . . . . . .",
   ". . # . . ~ .",
   ". . ~ ~ . . A",
   ". . . . . . ~",
   "B . . . . . ."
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
      "size": "small",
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
    "type": "fan",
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
    "type": "chonk",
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
    "x": 1,
    "y": 3,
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
    "y": 2,
    "dir": 0
   },
   {
    "type": "launcher",
    "x": 1,
    "y": 5,
    "dir": 0
   },
   {
    "type": "paint",
    "color": "grey",
    "x": 4,
    "y": 2,
    "dir": 0
   },
   {
    "type": "fan",
    "x": 5,
    "y": 2,
    "dir": 1
   },
   {
    "type": "teleporter",
    "x": 5,
    "y": 6,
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
    "type": "armour",
    "x": 4,
    "y": 5,
    "dir": 0
   }
  ],
  "difficulty": "challenging",
  "template": "combo",
  "seed": 870006,
  "palette": [
   "orange",
   "white",
   "grey",
   "black"
  ]
 }
];
