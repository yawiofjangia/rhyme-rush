// The rhyme families. Every word in a family rhymes with every other word
// in it (same ending sound, checked by ear in American English), so the
// game can validate a guess by a plain list lookup and stay fully offline.
// `seed` is the word shown big on the family card; `golden` is the one rare
// word in the family, worth 5x when a player finds it; `tier` 1 families are
// short, common words, tier 2 families are longer and trickier.

export const FAMILIES = [
  { tag: '-AT', seed: 'CAT', tier: 1, golden: 'GNAT', words: ['BAT', 'CAT', 'FAT', 'FLAT', 'HAT', 'MAT', 'PAT', 'RAT', 'SAT', 'CHAT', 'SPAT', 'BRAT', 'GNAT', 'SCAT', 'SPLAT'] },
  { tag: '-AN', seed: 'MAN', tier: 1, golden: 'FLAN', words: ['BAN', 'CAN', 'FAN', 'MAN', 'PAN', 'RAN', 'TAN', 'VAN', 'PLAN', 'SCAN', 'SPAN', 'CLAN', 'BRAN', 'FLAN'] },
  { tag: '-AP', seed: 'MAP', tier: 1, golden: 'WRAP', words: ['CAP', 'GAP', 'LAP', 'MAP', 'NAP', 'RAP', 'SAP', 'TAP', 'CLAP', 'FLAP', 'SLAP', 'SNAP', 'TRAP', 'WRAP'] },
  { tag: '-AR', seed: 'STAR', tier: 1, golden: 'GUITAR', words: ['BAR', 'CAR', 'FAR', 'JAR', 'STAR', 'TAR', 'SCAR', 'SPAR', 'CHAR', 'MAR', 'PAR', 'CIGAR', 'GUITAR'] },
  { tag: '-AM', seed: 'JAM', tier: 1, golden: 'EXAM', words: ['BAM', 'CAM', 'DAM', 'HAM', 'JAM', 'RAM', 'SAM', 'SLAM', 'CLAM', 'CRAM', 'EXAM', 'GRAM', 'TRAM', 'SWAM'] },
  { tag: '-ALL', seed: 'BALL', tier: 1, golden: 'SCRAWL', words: ['BALL', 'CALL', 'FALL', 'HALL', 'MALL', 'TALL', 'WALL', 'SMALL', 'STALL', 'CRAWL', 'BRAWL', 'SHAWL', 'SCRAWL'] },
  { tag: '-ELL', seed: 'BELL', tier: 1, golden: 'DWELL', words: ['BELL', 'CELL', 'DELL', 'FELL', 'HELL', 'SELL', 'TELL', 'WELL', 'YELL', 'SHELL', 'SMELL', 'SPELL', 'SWELL', 'DWELL'] },
  { tag: '-EST', seed: 'BEST', tier: 1, golden: 'FEST', words: ['BEST', 'CHEST', 'CREST', 'GUEST', 'JEST', 'NEST', 'PEST', 'REST', 'TEST', 'VEST', 'WEST', 'QUEST', 'ZEST', 'FEST'] },
  { tag: '-ICK', seed: 'KICK', tier: 1, golden: 'WICK', words: ['BRICK', 'CHICK', 'CLICK', 'KICK', 'LICK', 'PICK', 'SICK', 'STICK', 'THICK', 'TRICK', 'QUICK', 'FLICK', 'SLICK', 'WICK'] },
  { tag: '-IN', seed: 'WIN', tier: 1, golden: 'SHIN', words: ['BIN', 'CHIN', 'DIN', 'FIN', 'GIN', 'PIN', 'SIN', 'TIN', 'WIN', 'GRIN', 'SKIN', 'SPIN', 'TWIN', 'THIN', 'SHIN'] },
  { tag: '-IP', seed: 'SHIP', tier: 1, golden: 'WHIP', words: ['CHIP', 'CLIP', 'DIP', 'HIP', 'LIP', 'RIP', 'SHIP', 'SIP', 'TIP', 'FLIP', 'GRIP', 'SLIP', 'TRIP', 'WHIP'] },
  { tag: '-IT', seed: 'HIT', tier: 1, golden: 'SKIT', words: ['BIT', 'FIT', 'HIT', 'KIT', 'LIT', 'PIT', 'SIT', 'WIT', 'KNIT', 'QUIT', 'SPLIT', 'GRIT', 'SKIT'] },
  { tag: '-OG', seed: 'DOG', tier: 1, golden: 'FLOG', words: ['BOG', 'COG', 'DOG', 'FOG', 'HOG', 'JOG', 'LOG', 'FROG', 'CLOG', 'SMOG', 'BLOG', 'FLOG'] },
  { tag: '-OP', seed: 'TOP', tier: 1, golden: 'PROP', words: ['COP', 'HOP', 'MOP', 'POP', 'TOP', 'CHOP', 'DROP', 'FLOP', 'SHOP', 'STOP', 'CROP', 'PROP'] },
  { tag: '-OT', seed: 'HOT', tier: 1, golden: 'PLOT', words: ['COT', 'DOT', 'GOT', 'HOT', 'JOT', 'LOT', 'NOT', 'POT', 'ROT', 'SHOT', 'SLOT', 'SPOT', 'TROT', 'PLOT'] },
  { tag: '-UCK', seed: 'LUCK', tier: 1, golden: 'STRUCK', words: ['BUCK', 'DUCK', 'LUCK', 'MUCK', 'PUCK', 'SUCK', 'TUCK', 'TRUCK', 'STUCK', 'CHUCK', 'PLUCK', 'STRUCK'] },
  { tag: '-UG', seed: 'BUG', tier: 1, golden: 'SHRUG', words: ['BUG', 'DUG', 'HUG', 'JUG', 'MUG', 'PUG', 'RUG', 'TUG', 'SNUG', 'PLUG', 'SLUG', 'SHRUG'] },
  { tag: '-UN', seed: 'SUN', tier: 1, golden: 'WON', words: ['BUN', 'FUN', 'GUN', 'NUN', 'PUN', 'RUN', 'SUN', 'STUN', 'SPUN', 'SHUN', 'TON', 'WON'] },
  { tag: '-AKE', seed: 'CAKE', tier: 2, golden: 'STAKE', words: ['BAKE', 'CAKE', 'FAKE', 'LAKE', 'MAKE', 'RAKE', 'SAKE', 'TAKE', 'WAKE', 'SNAKE', 'SHAKE', 'FLAKE', 'BRAKE', 'STAKE'] },
  { tag: '-AIL', seed: 'SAIL', tier: 2, golden: 'QUAIL', words: ['BAIL', 'FAIL', 'HAIL', 'MAIL', 'NAIL', 'PAIL', 'RAIL', 'SAIL', 'TAIL', 'WAIL', 'SNAIL', 'TRAIL', 'FRAIL', 'QUAIL'] },
  { tag: '-AIN', seed: 'RAIN', tier: 2, golden: 'MANE', words: ['BRAIN', 'CHAIN', 'DRAIN', 'GAIN', 'MAIN', 'PAIN', 'RAIN', 'TRAIN', 'STAIN', 'STRAIN', 'PLAIN', 'GRAIN', 'VAIN', 'LANE', 'CANE', 'SANE', 'PLANE', 'MANE'] },
  { tag: '-EAT', seed: 'SWEET', tier: 2, golden: 'SLEET', words: ['BEAT', 'CHEAT', 'EAT', 'FEAT', 'HEAT', 'MEAT', 'NEAT', 'SEAT', 'WHEAT', 'TREAT', 'SWEET', 'FLEET', 'GREET', 'SHEET', 'SLEET'] },
  { tag: '-EAM', seed: 'DREAM', tier: 2, golden: 'SCHEME', words: ['BEAM', 'CREAM', 'DREAM', 'GLEAM', 'SEAM', 'STEAM', 'TEAM', 'SCREAM', 'STREAM', 'REAM', 'SCHEME', 'DEEM'] },
  { tag: '-IDE', seed: 'RIDE', tier: 2, golden: 'STRIDE', words: ['BIDE', 'HIDE', 'RIDE', 'SIDE', 'SLIDE', 'TIDE', 'WIDE', 'BRIDE', 'GLIDE', 'PRIDE', 'STRIDE'] },
  { tag: '-IGHT', seed: 'NIGHT', tier: 2, golden: 'BLIGHT', words: ['BRIGHT', 'FIGHT', 'FLIGHT', 'LIGHT', 'MIGHT', 'NIGHT', 'RIGHT', 'SIGHT', 'TIGHT', 'WHITE', 'FRIGHT', 'SLIGHT', 'BLIGHT', 'HEIGHT'] },
  { tag: '-ILL', seed: 'HILL', tier: 2, golden: 'THRILL', words: ['BILL', 'DILL', 'FILL', 'HILL', 'KILL', 'MILL', 'PILL', 'SILL', 'WILL', 'CHILL', 'DRILL', 'GRILL', 'SKILL', 'SPILL', 'STILL', 'THRILL'] },
  { tag: '-ING', seed: 'KING', tier: 2, golden: 'FLING', words: ['BRING', 'DING', 'KING', 'RING', 'SING', 'STING', 'STRING', 'SWING', 'THING', 'WING', 'SPRING', 'CLING', 'FLING'] },
  { tag: '-INK', seed: 'PINK', tier: 2, golden: 'BRINK', words: ['BLINK', 'DRINK', 'INK', 'LINK', 'PINK', 'SINK', 'THINK', 'WINK', 'SHRINK', 'STINK', 'BRINK'] },
  { tag: '-OCK', seed: 'CLOCK', tier: 2, golden: 'FROCK', words: ['BLOCK', 'CLOCK', 'DOCK', 'FLOCK', 'LOCK', 'ROCK', 'SOCK', 'SHOCK', 'STOCK', 'KNOCK', 'MOCK', 'FROCK'] },
  { tag: '-ONE', seed: 'STONE', tier: 2, golden: 'THRONE', words: ['BONE', 'CONE', 'LONE', 'STONE', 'TONE', 'PHONE', 'ZONE', 'THRONE', 'PRONE', 'CLONE', 'DRONE', 'GROAN', 'MOAN', 'LOAN'] },
  { tag: '-OOK', seed: 'BOOK', tier: 2, golden: 'ROOK', words: ['BOOK', 'COOK', 'HOOK', 'LOOK', 'TOOK', 'SHOOK', 'BROOK', 'CROOK', 'NOOK', 'ROOK'] },
  { tag: '-OOL', seed: 'COOL', tier: 2, golden: 'SPOOL', words: ['COOL', 'FOOL', 'POOL', 'SCHOOL', 'STOOL', 'TOOL', 'DROOL', 'SPOOL'] },
  { tag: '-OON', seed: 'MOON', tier: 2, golden: 'SWOON', words: ['BOON', 'SOON', 'MOON', 'NOON', 'SPOON', 'SWOON', 'CROON', 'TUNE', 'PRUNE', 'DUNE', 'JUNE', 'BALLOON'] },
  { tag: '-ORE', seed: 'MORE', tier: 2, golden: 'POUR', words: ['BORE', 'CORE', 'FORE', 'MORE', 'PORE', 'SORE', 'STORE', 'SHORE', 'SNORE', 'SCORE', 'TORE', 'WORE', 'ROAR', 'POUR'] },
  { tag: '-UMP', seed: 'JUMP', tier: 2, golden: 'PLUMP', words: ['BUMP', 'DUMP', 'HUMP', 'JUMP', 'LUMP', 'PUMP', 'STUMP', 'THUMP', 'CLUMP', 'PLUMP'] },
  { tag: '-USH', seed: 'RUSH', tier: 2, golden: 'SLUSH', words: ['RUSH', 'HUSH', 'MUSH', 'GUSH', 'BLUSH', 'CRUSH', 'FLUSH', 'BRUSH', 'SLUSH', 'PLUSH'] },
  { tag: '-UT', seed: 'CUT', tier: 2, golden: 'SMUT', words: ['BUT', 'CUT', 'GUT', 'HUT', 'NUT', 'RUT', 'SHUT', 'STRUT', 'GLUT', 'SMUT'] },
];

/** Families of a tier, in declaration order. */
export function familiesOfTier(tier) {
  return FAMILIES.filter((family) => family.tier === tier);
}

/** The word list of a family as a Set, for O(1) guess checks. */
export function wordSet(family) {
  return new Set(family.words);
}
