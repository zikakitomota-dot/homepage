// A name under a small picture. Long words may break with a hyphen, but only where the tile is too narrow.
const breaks: Record<string, string> = { cabbage: 'cab\u00adbage', grasshopper: 'grass\u00adhopper', caterpillar: 'cater\u00adpillar', magnifying: 'magni\u00adfying', notebook: 'note\u00adbook', swimsuit: 'swim\u00adsuit', umbrella: 'umb\u00adrella', watermelon: 'water\u00admelon' };

export function TileName({ children }: { children: string }) {
  return <span>{children.split(' ').map((word) => breaks[word] ?? word).join(' ')}</span>;
}
