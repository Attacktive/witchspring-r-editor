export const petIds = Object.freeze(['', 'Aslan', 'BackPackKid', 'BadRabbit', 'BallBat', 'Beshutain', 'Brilion', 'Caric', 'Carico', 'CurdaGuardian', 'Izon', 'Justice', 'LightingBell', 'LightningDragonJunior', 'Necomis', 'PigJunior', 'Ruka', 'SeedFairy', 'SmallThor', 'SteamGolem3', 'Tialion', 'Tialis', 'Tialit', 'WhiteFox', 'WildWolfKing', 'ZirconiaJunior'] as const);

export type PetId = (typeof petIds)[number];

export interface Pet {
	petID: PetId;
	petNameID: PetId;
	love: number;
	isGuest: boolean;
}
