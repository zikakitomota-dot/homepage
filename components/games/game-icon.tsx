import {
  Apple, ArrowLeftRight, Award, Backpack, Bell, Bird, BookOpen, Boxes, CalendarDays, CarFront, Carrot, Cat, Clock3, CloudSun, Coins, Compass, Cookie, Dumbbell, Ear, Eye,
  Flag, Gift, Globe2, Hash, HelpCircle, House, Landmark, LayoutGrid, Layers, Leaf, Library, Link2, ListChecks, MessageCircle, Minus, Package, Palette,
  PawPrint, Pencil, Plus, Pointer, Puzzle, Scale, Search, Shapes, Shirt, Sparkles, Spline, Star, Target, Trophy, User, Users, Utensils, Waves, Ban, Hand,
  BellRing, Bot, CopyMinus, CopyPlus, Drum, FlipHorizontal2, HandHeart, Link, Sailboat, TrafficCone, Flashlight, Footprints, Grid3x3, HandCoins, KeyRound, Map, PaintBucket, Pizza, WholeWord, type LucideIcon,
} from 'lucide-react';

/**
 * Drawn icons for games and Learning Journey badges, in place of emoji. Keyed by game slug / id
 * (English games and the registry) and by achievement id.
 */
const gameIcons: Record<string, LucideIcon> = {
  // English Grammar Level 1
  'a-or-an': Apple, 'one-or-many': Cat, 'he-she-it': User, 'is-am-are': MessageCircle, 'can-or-cant': Bird,
  'who-is-it': Users, 'whose-is-it': Backpack, 'word-bakery': Cookie, 'where-is-it': Package, 'this-that-these-those': Pointer, 'has-or-have': Pencil,
  // More English games: grammar, then vocabulary
  'was-or-were': Clock3, 'do-or-does': HelpCircle, 'dont-or-doesnt': Ban, 'add-s-or-not': Plus, 'yesterday-actions': CalendarDays,
  'sams-bag': Backpack, 'question-words': Search, 'and-but-because': Link2, 'in-on-at': Clock3, 'build-the-sentence': Puzzle,
  'colour-quest': Palette, 'animal-friends': PawPrint, 'food-fun': Utensils, 'my-body': Hand, 'in-my-school-bag': Pencil,
  'my-family': Users, 'what-are-we-wearing': Shirt, 'at-home': House, 'action-time': Footprints, 'opposite-match': ArrowLeftRight,
  // Other subjects
  'addition-level-1': Plus, 'subtraction-level-1': Minus, 'shapes-and-geometry': Shapes, 'number-sense': Hash,
  'animal-habitats': PawPrint, 'living-or-non-living': Leaf, 'five-senses-explorer': Ear, 'weather-explorer': CloudSun,
  'continent-explorer': Globe2, 'ocean-explorer': Waves, 'flag-detective': Flag, 'landmark-explorer': Landmark,
  'pattern-detective': Puzzle, 'memory-match': Layers, 'car-park-escape': CarFront, 'horse-hop': Carrot, 'tangle-free': Spline, 'what-changed': Eye, 'time-detective': Clock3, 'money-match': Coins,
  'daily-routine-builder': ListChecks, 'needs-vs-wants': Scale,
  'hidden-blocks': Boxes, 'make-the-number': Target, 'weigh-it-up': Gift, 'ten-second-bell': Bell, 'flag-flash': LayoutGrid,
  'letter-ladder': WholeWord, 'pizza-party': Pizza, 'mirror-maze': Flashlight, 'treasure-steps': Map, 'secret-rule': KeyRound,
  'paint-pot': PaintBucket, 'mirror-picture': FlipHorizontal2, 'copy-the-beat': Drum, 'bell-ladder': BellRing,
  'share-it-out': HandHeart, 'times-table-parade': Bot, 'pack-the-school-bag': Backpack, 'cross-the-road': TrafficCone, 'float-or-sink': Sailboat, 'food-chains': Link,
  'addition-level-2': CopyPlus, 'subtraction-level-2': CopyMinus, 'money-match-level-2': HandCoins, 'pattern-detective-level-2': Grid3x3,
};

const achievementIcons: Record<string, LucideIcon> = {
  'first-adventure': Star, 'curious-explorer': Search, 'subject-explorer': Library, 'perfect-round': Trophy,
  'keep-practising': Dumbbell, 'world-explorer': Compass,
};

export function GameIcon({ id, className = 'h-6 w-6' }: { id: string; className?: string }) {
  const Icon = gameIcons[id] ?? BookOpen;
  return <Icon className={className} aria-hidden="true" />;
}

export function AchievementIcon({ id, className = 'h-6 w-6' }: { id: string; className?: string }) {
  const Icon = achievementIcons[id] ?? (id.includes('explorer') ? Compass : id.includes('master') ? Award : Sparkles);
  return <Icon className={className} aria-hidden="true" />;
}
