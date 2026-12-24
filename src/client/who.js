// Which figure stands for a hero. A redrawn hero is tried out here first and only takes the old one's place once approved.
export const WHO = new Map();
export const figOf = (key) => 'heroes/' + (WHO.get(key) || key);
