const atlasTables = [
 [
  [
   "",
   "R U R'"
  ],
  [
   "",
   "R U' R'"
  ],
  [
   "",
   "F' U F"
  ],
  [
   "",
   "F' U' F"
  ],
  [
   "",
   "F' U F R U R'"
  ],
  [
   "",
   "F' U' F R U R'"
  ],
  [
   "",
   "F' U2 F R U R'"
  ],
  [
   "",
   "F' U2 F R U2 R'"
  ],
  [
   "",
   "R U R' F' U' F"
  ],
  [
   "",
   "R U' R' F' U' F"
  ],
  [
   "",
   "R U2 R' F' U2 F"
  ],
  [
   "",
   "F' U2 F2 R' F' R"
  ],
  [
   "",
   "R U2 R' U R U' R'"
  ],
  [
   "",
   "R U R' U R U R'"
  ],
  [
   "",
   "R U' R' U R U R'"
  ],
  [
   "",
   "R U2 R' U R U R'"
  ],
  [
   "",
   "R U2 R' U' R U R'"
  ],
  [
   "",
   "R U R' U2 R U' R'"
  ],
  [
   "",
   "R U' R' U2 R U' R'"
  ],
  [
   "",
   "R U2 R' U2 R U' R'"
  ],
  [
   "",
   "R' F R F' R U R'"
  ],
  [
   "",
   "R U' R' F R' F' R"
  ],
  [
   "",
   "F' U' F U R U' R'"
  ],
  [
   "",
   "F' U2 F U' R U R'"
  ],
  [
   "",
   "F' U F U2 R U R'"
  ],
  [
   "",
   "R U R' F R' F' R"
  ],
  [
   "",
   "R U' R' U F' U' F"
  ],
  [
   "",
   "R U2 R' U F' U' F"
  ],
  [
   "",
   "R U' R' U2 F' U' F"
  ],
  [
   "",
   "F' U' F U2 F' U F"
  ],
  [
   "",
   "F' U2 F U2 F' U F"
  ],
  [
   "",
   "F' U2 F U F' U' F"
  ],
  [
   "",
   "F' U F U' F' U' F"
  ],
  [
   "",
   "F R' F' R U R U R'"
  ],
  [
   "",
   "F R' F' R U' R U R'"
  ],
  [
   "",
   "R' F R F' U' F' U' F"
  ],
  [
   "",
   "F R' F' R2 U2 R' U' R U R'"
  ],
  [
   "",
   "F' U F R U' R' U2 R U R'"
  ],
  [
   "",
   "R U' R' U2 R U R' F' U' F"
  ],
  [
   "",
   "R' F R F2 U2 F U F' U' F"
  ],
  [
   "",
   "F' U F U' R U2 R' U2 R U' R'"
  ]
 ],
 [
  [
   "",
   "F R U R' U' F'"
  ],
  [
   "",
   "F U R U' R' F'"
  ],
  [
   "",
   "R' U' F' U F R"
  ],
  [
   "",
   "R U R' U R U2 R'"
  ],
  [
   "",
   "R U2 R' U' R U' R'"
  ],
  [
   "",
   "F R' F' R U R U' R'"
  ],
  [
   "",
   "R U R' U' R' F R F'"
  ],
  [
   "",
   "F R' F' R U2 R U2 R'"
  ],
  [
   "",
   "R U2 R' U2 R' F R F'"
  ],
  [
   "",
   "R' F R B' R' F' R B"
  ],
  [
   "",
   "B' R' F R B R' F' R"
  ],
  [
   "",
   "R U2 R2 U' R2 U' R2 U2 R"
  ],
  [
   "",
   "R' U' F U R U' R' F' R"
  ],
  [
   "",
   "R' F R U R' U' F' U R"
  ],
  [
   "",
   "R U2 R2 F R F' R U2 R'"
  ],
  [
   "",
   "R' F' U' F R U' R' U2 R"
  ],
  [
   "",
   "R2 D R' U2 R D' R' U2 R'"
  ],
  [
   "",
   "F R U R' U' R U R' U' F'"
  ],
  [
   "",
   "F U R U' R' U R U' R' F'"
  ],
  [
   "",
   "F R U' R' U R U2 R' U' F'"
  ],
  [
   "",
   "R' U' R U' R' U F' U F R"
  ],
  [
   "",
   "R' F' U' F2 U R U' R' F' R"
  ],
  [
   "",
   "R' F' U' F U F' U' F U R"
  ],
  [
   "",
   "F R' F' R U R B U' B' R'"
  ],
  [
   "",
   "L' B' R B L R' U' R' U R"
  ],
  [
   "",
   "R U2 R' U' R U R' U' R U' R'"
  ],
  [
   "",
   "R' U' F' U F U2 R U R' U R"
  ],
  [
   "",
   "R U R' U' R' F R2 U R' U' F'"
  ],
  [
   "",
   "F U R U' R2 F' R U R U' R'"
  ],
  [
   "",
   "R U R' U R' F R F' R U2 R'"
  ],
  [
   "",
   "R U2 R2 F R F' U2 R' F R F'"
  ],
  [
   "",
   "F R' F' R U2 F R' F' R2 U2 R'"
  ],
  [
   "",
   "B' U' R' U R2 B R' U' R' U R"
  ],
  [
   "",
   "R B U B' U R' U2 R' F R F'"
  ],
  [
   "",
   "F R' F' R U2 R U' B U' B' R'"
  ],
  [
   "",
   "R B U B' U' R2 U' F' U F R"
  ],
  [
   "",
   "R' F' U' F U R2 U B U' B' R'"
  ],
  [
   "",
   "R U2 R' U' R U' R2 F' U' F U R"
  ],
  [
   "",
   "R' F' U' F U R2 U R' U R U2 R'"
  ],
  [
   "",
   "R' F' U' F U R2 U2 R' U' R U' R'"
  ],
  [
   "",
   "R' U2 R2 U R2 U R U2 R' F R F'"
  ],
  [
   "",
   "R' F R U R' U' F' R U' R' U2 R"
  ],
  [
   "",
   "R' U' F' U F2 R U R' U' F' U R"
  ],
  [
   "",
   "R' U' F' U F R F R U R' U' F'"
  ],
  [
   "",
   "F R U R' U' F' R' F' U' F U R"
  ],
  [
   "",
   "F U R U' R' F' R' F' U' F U R"
  ],
  [
   "",
   "F' U2 F U F' U F2 R U R' U' F'"
  ],
  [
   "",
   "B' R' U' R U B R' F' U' F U R"
  ],
  [
   "",
   "F R U R' U' F' R B U B' U' R'"
  ],
  [
   "",
   "L' U' B' U B L R' U' F' U F R"
  ],
  [
   "",
   "R U B U' B' U2 R2 F R F' R U2 R'"
  ],
  [
   "",
   "R' U2 R2 U R2 U R2 U' R' U' R' F R F'"
  ],
  [
   "",
   "F R U' R' U' R U R' U F' U F U2 F'"
  ],
  [
   "",
   "F' U2 F U F' U F2 R' F' R U2 R U2 R'"
  ],
  [
   "",
   "F U F' U F U' F' U F U' R U' R' F'"
  ],
  [
   "",
   "R' F' U' F U R B' R' F R B R' F' R"
  ],
  [
   "",
   "F' U' L' U L F R' F' U' F R U' R' U2 R"
  ]
 ],
 [
  [
   "Aa",
   "R' F R' B2 R F' R' B2 R2"
  ],
  [
   "Ab",
   "R2 B2 R F R' B2 R F' R"
  ],
  [
   "Ua",
   "R U' R U R U R U' R' U' R2"
  ],
  [
   "Ub",
   "R2 U R U R' U' R' U' R' U R'"
  ],
  [
   "H",
   "R2 U2 R U2 R2 U2 R2 U2 R U2 R2"
  ],
  [
   "Rb",
   "R2 F R U R U' R' F' R U2 R' U2 R"
  ],
  [
   "Jb",
   "R U R' F' R U R' U' R' F R2 U' R' U'"
  ],
  [
   "Ja",
   "L' U' L F L' U' L U L F' L2 U L U"
  ],
  [
   "T",
   "R U R' U' R' F R2 U' R' U' R U R' F'"
  ],
  [
   "Z",
   "R' U' R2 U R U R' U' R U R U' R U' R'"
  ],
  [
   "Ga",
   "R2 U R' U R' U' R U' R2 D U' R' U R D'"
  ],
  [
   "Gb",
   "D R' U' R U D' R2 U R' U R U' R U' R2"
  ],
  [
   "Gc",
   "R2 U' R U' R U R' U R2 D' U R U' R' D"
  ],
  [
   "Gd",
   "D' R U R' U' D R2 U' R U' R' U R' U R2"
  ],
  [
   "Ra",
   "R U' R' U' R U R D R' U' R D' R' U2 R' U'"
  ],
  [
   "V",
   "R' U R' U' R D' R' D R' U D' R2 U' R2 D R2"
  ],
  [
   "Y",
   "F R U' R' U' R U R' F' R U R' U' R' F R F'"
  ],
  [
   "Nb",
   "R' U R U' R' F' U' F R U R' F R' F' R U' R"
  ],
  [
   "F",
   "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R"
  ],
  [
   "E",
   "F' L F' R2 F L' F' R2 F2 R' F R' B2 R F' R' B2 R2"
  ],
  [
   "Na",
   "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'"
  ]
 ]
];
