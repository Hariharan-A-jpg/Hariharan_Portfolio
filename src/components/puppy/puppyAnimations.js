/**
 * Handcrafted Pixel Art Sprite Matrix for Shiba Inu Puppy
 * Grid size: 16 cols x 16 rows
 * Colors:
 * . : transparent
 * B : brown / tan fur (#d97706)
 * D : dark brown shadow (#b45309)
 * L : light golden highlight (#f59e0b)
 * W : white / cream fur (#fffbeb)
 * K : black / dark eyes & nose (#0f172a)
 * P : pink inner ear / tongue (#fb7185)
 * C : red bandana / collar (#ef4444)
 * G : gold collar tag (#fbbf24)
 */

export const PALETTE = {
  '.': 'transparent',
  'B': '#d97706',
  'D': '#b45309',
  'L': '#f59e0b',
  'W': '#fffbeb',
  'K': '#0f172a',
  'P': '#fb7185',
  'C': '#ef4444',
  'G': '#fbbf24',
};

// 1. IDLE FRAMES (Standing, tail wag)
const IDLE_FRAME_1 = [
  ".....B.....B....",
  "....BPB...BPB...",
  "...BBBBB.BBBBB..",
  "...BLBBBBBLBBB..",
  "..BLKBBLBBLKBB..",
  "..BLKBBLBBLKBB..",
  "..BBWKKWBWWBBB..",
  "...WWWWWWWWBB...",
  "...CCCCCCCCC.B..",
  "....GDDDDDD.BB..",
  "...BBBBBBBBBB...",
  "..BLBBBBBBBB....",
  "..BWWBBBBWWB....",
  "..BWWBBBBWWB....",
  "..WWW....WWW....",
  "................",
];

const IDLE_FRAME_2 = [
  ".....B.....B....",
  "....BPB...BPB...",
  "...BBBBB.BBBBB..",
  "...BLBBBBBLBBB..",
  "..BLKBBLBBLKBB..",
  "..BLKBBLBBLKBB..",
  "..BBWKKWBWWBBB.B",
  "...WWWWWWWWBB.B.",
  "...CCCCCCCCC.B..",
  "....GDDDDDD..B..",
  "...BBBBBBBBBB...",
  "..BLBBBBBBBB....",
  "..BWWBBBBWWB....",
  "..BWWBBBBWWB....",
  "..WWW....WWW....",
  "................",
];

// 2. WALKING FRAMES (4-frame trotting loop)
const WALK_FRAME_1 = [
  ".....B.....B....",
  "....BPB...BPB...",
  "...BBBBB.BBBBB..",
  "...BLBBBBBLBBB..",
  "..BLKBBLBBLKBB..",
  "..BBWKKWBWWBBB..",
  "...WWWWWWWWBB.B.",
  "...CCCCCCCCC.BB.",
  "....GDDDDDD.BB..",
  "...BBBBBBBBBB...",
  "..BLBBBBBBBB....",
  "..BWWBBBBWWB....",
  "..WWW....BWW....",
  "..........WWW...",
  "................",
  "................",
];

const WALK_FRAME_2 = [
  ".....B.....B....",
  "....BPB...BPB...",
  "...BBBBB.BBBBB..",
  "...BLBBBBBLBBB..",
  "..BLKBBLBBLKBB..",
  "..BLKBBLBBLKBB..",
  "..BBWKKWBWWBBB..",
  "...WWWWWWWWBB...",
  "...CCCCCCCCC.B..",
  "....GDDDDDD.BB..",
  "...BBBBBBBBBB...",
  "..BLBBBBBBBB....",
  "..BWWBBBBWWB....",
  "..WWW....WWW....",
  "................",
  "................",
];

const WALK_FRAME_3 = [
  ".....B.....B....",
  "....BPB...BPB...",
  "...BBBBB.BBBBB..",
  "...BLBBBBBLBBB..",
  "..BLKBBLBBLKBB..",
  "..BBWKKWBWWBBB..",
  "...WWWWWWWWBB...",
  "...CCCCCCCCC.B..",
  "....GDDDDDD.BB..",
  "...BBBBBBBBBB...",
  "..BLBBBBBBBB....",
  "..BWWBBBBWWB....",
  "...BWW..WWW.....",
  "...WWW..........",
  "................",
  "................",
];

const WALK_FRAME_4 = [
  ".....B.....B....",
  "....BPB...BPB...",
  "...BBBBB.BBBBB..",
  "...BLBBBBBLBBB..",
  "..BLKBBLBBLKBB..",
  "..BLKBBLBBLKBB..",
  "..BBWKKWBWWBBB.B",
  "...WWWWWWWWBB.B.",
  "...CCCCCCCCC.B..",
  "....GDDDDDD.BB..",
  "...BBBBBBBBBB...",
  "..BLBBBBBBBB....",
  "..BWWBBBBWWB....",
  "..WWW....WWW....",
  "................",
  "................",
];

// 3. RUNNING FRAMES (Forward sprint with ears slightly back)
const RUN_FRAME_1 = [
  "....B.....B.....",
  "...BPB...BPB....",
  "..BBBBB.BBBBB...",
  "..BLBBBBBLBBB...",
  ".BLKBBLBBLKBB...",
  ".BBWKKWBWWBBB.BB",
  "..WWWWWWWWBB.BB.",
  "..CCCCCCCCC.BB..",
  "...GDDDDDD.BB...",
  "..BBBBBBBBBB....",
  ".BLBBBBBBBB.....",
  ".WWW......WWW...",
  "................",
  "................",
  "................",
  "................",
];

const RUN_FRAME_2 = [
  "....B.....B.....",
  "...BPB...BPB....",
  "..BBBBB.BBBBB...",
  "..BLBBBBBLBBB...",
  ".BLKBBLBBLKBB...",
  ".BBWKKWBWWBBB...",
  "..WWWWWWWWBB.BB.",
  "..CCCCCCCCC.BBB.",
  "...GDDDDDD.BB...",
  "..BBBBBBBBBB....",
  ".BLBBBBBBBB.....",
  "...WWW..WWW.....",
  "................",
  "................",
  "................",
  "................",
];

// 4. SITTING FRAMES (Tucked hind legs, wagging tail)
const SIT_FRAME_1 = [
  ".....B.....B....",
  "....BPB...BPB...",
  "...BBBBB.BBBBB..",
  "...BLBBBBBLBBB..",
  "..BLKBBLBBLKBB..",
  "..BLKBBLBBLKBB..",
  "..BBWKKWBWWBBB..",
  "...WWWWWWWWBB...",
  "...CCCCCCCCC....",
  "....GDDDDDD.....",
  "...BBBBBBBBB....",
  "..BLBBBBBBBBB.B.",
  "..BWWBBBBDDD.B..",
  "..BWWBBBBWWWBB..",
  "..WWW....WWW....",
  "................",
];

const SIT_FRAME_2 = [
  ".....B.....B....",
  "....BPB...BPB...",
  "...BBBBB.BBBBB..",
  "...BLBBBBBLBBB..",
  "..BLKBBLBBLKBB..",
  "..BLKBBLBBLKBB..",
  "..BBWKKWBWWBBB..",
  "...WWWWWWWWBB.B.",
  "...CCCCCCCCC.B..",
  "....GDDDDDD.B...",
  "...BBBBBBBBB....",
  "..BLBBBBBBBBB...",
  "..BWWBBBBDDD....",
  "..BWWBBBBWWWBB..",
  "..WWW....WWW....",
  "................",
];

// 5. SLEEPING FRAMES (Curled up, breathing rise and fall)
const SLEEP_FRAME_1 = [
  "................",
  "................",
  "................",
  "................",
  "................",
  ".....B.....B....",
  "....BPB...BPB...",
  "...BBBBB.BBBBB..",
  "..BLBBBBBLBBBB..",
  "..BLKKBLBLKKB.B.",
  "..BBWWWWWWBBB.B.",
  "..CCCCCCCCC.BB..",
  ".BBBBBBBBBBBBB..",
  ".BWWBBBBBBBBWWB.",
  "..WWWWWWWWWWWW..",
  "................",
];

const SLEEP_FRAME_2 = [
  "................",
  "................",
  "................",
  "................",
  ".....B.....B....",
  "....BPB...BPB...",
  "...BBBBB.BBBBB..",
  "..BLBBBBBLBBBB..",
  "..BLKKBLBLKKB...",
  "..BBWWWWWWBBB.B.",
  "..CCCCCCCCC.BBB.",
  ".BBBBBBBBBBBBB..",
  ".BWWBBBBBBBBWWB.",
  "..WWWWWWWWWWWW..",
  "................",
  "................",
];

// 6. EXCITED FRAMES (Jumping with happy closed eyes ^_^)
const EXCITED_FRAME_1 = [
  ".....B.....B....",
  "....BPB...BPB...",
  "...BBBBB.BBBBB..",
  "...BLBBBBBLBBB..",
  "..BLBBBLBLBBBB..",
  "..BLKKBLBLKKB...",
  "..BBWKKWBWWBBB.B",
  "...WWPWWPWWBB.B.",
  "...CCCCCCCCC.B..",
  "....GDDDDDD.BB..",
  "...BBBBBBBBBB...",
  "..BLBBBBBBBB....",
  "..WWW....WWW....",
  "................",
  "................",
  "................",
];

const EXCITED_FRAME_2 = [
  ".....B.....B....",
  "....BPB...BPB...",
  "...BBBBB.BBBBB..",
  "...BLBBBBBLBBB..",
  "..BLBBBLBLBBBB..",
  "..BLKKBLBLKKB...",
  "..BBWKKWBWWBBB..",
  "...WWPWWPWWBB...",
  "...CCCCCCCCC....",
  "....GDDDDDD.B...",
  "...BBBBBBBBBBB..",
  "..BLBBBBBBBBB.B.",
  "...WWW..WWW.....",
  "................",
  "................",
  "................",
];

export const PUPPY_ANIMATIONS = {
  idle: {
    frames: [IDLE_FRAME_1, IDLE_FRAME_2],
    speed: 400, // ms per frame
  },
  walking: {
    frames: [WALK_FRAME_1, WALK_FRAME_2, WALK_FRAME_3, WALK_FRAME_4],
    speed: 120,
  },
  running: {
    frames: [RUN_FRAME_1, RUN_FRAME_2],
    speed: 90,
  },
  sitting: {
    frames: [SIT_FRAME_1, SIT_FRAME_2],
    speed: 500,
  },
  sleeping: {
    frames: [SLEEP_FRAME_1, SLEEP_FRAME_2],
    speed: 800,
  },
  excited: {
    frames: [EXCITED_FRAME_1, EXCITED_FRAME_2],
    speed: 130,
  },
};
