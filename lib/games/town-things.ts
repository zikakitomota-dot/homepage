/** Every drawn picture shared by the Life Skills games (see components/games/town-pictures.tsx). */
export const pictureIds = [
  'apple', 'bag', 'ball', 'balloon', 'bath', 'bed', 'blanket', 'blocks', 'book', 'bowl', 'boxshut', 'bus', 'cake', 'catfood', 'cereal', 'comic', 'cup',
  'door', 'duck', 'eggs', 'hand', 'hat', 'icecream', 'lamp', 'list', 'lunch', 'magnifier', 'moon', 'notebook', 'paper', 'paste', 'pencil', 'plant', 'plate',
  'pyjamas', 'rain', 'ribbon', 'rice', 'robot', 'shelf', 'shirt', 'shoes', 'soap', 'socks', 'soup', 'sponge', 'spoon', 'stickers', 'sun', 'sweets', 'swimsuit',
  'tap', 'teddy', 'tissues', 'toothbrush', 'torch', 'towel', 'toybox', 'toycar', 'umbrella', 'vegetables', 'water',
] as const;
export type PictureId = (typeof pictureIds)[number];
