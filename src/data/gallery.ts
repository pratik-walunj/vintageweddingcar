import { photos, type Photo } from "./photos";

export const galleryCategories = ["Vintage cars", "Entries", "Décor", "Celebrations", "Family travel"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];
export type GalleryItem = Photo & { category: GalleryCategory };

const item = (photo: Photo, category: GalleryCategory): GalleryItem => ({ ...photo, category });

/** Order matters: the homepage shows the first nine. */
export const gallery: GalleryItem[] = [
  item(photos.coupleClassicCarArchedWindows, "Vintage cars"),
  item(photos.marigoldGarlandClassic, "Décor"),
  item(photos.familyCelebratingCouple, "Celebrations"),
  item(photos.creamVintageEveningPortico, "Vintage cars"),
  item(photos.brideGroomGarlandsCarWindow, "Family travel"),
  item(photos.coupleThreeDecoratedCars, "Family travel"),
  item(photos.groomCarriageFireworks, "Entries"),
  item(photos.newlywedsBouquetConvertible, "Entries"),
  item(photos.whiteClassicBougainvillea, "Vintage cars"),
  item(photos.redVintageGardenPavilion, "Vintage cars"),
  item(photos.brideEntryFloralCanopy, "Entries"),
  item(photos.mandapFloralAisle, "Celebrations"),
  item(photos.decoratedVintageOrangeWheels, "Décor"),
  item(photos.creamClassicFloralBonnet, "Décor"),
  item(photos.whiteNeoclassicFloralBonnet, "Vintage cars"),
  item(photos.haldiPetalsFamily, "Celebrations"),
  item(photos.groomDecoratedCarNight, "Entries"),
  item(photos.marigoldWireWheel, "Décor"),
  item(photos.coupleMandapCeremony, "Celebrations"),
  item(photos.groomOnHorseNight, "Entries"),
  item(photos.whiteVintageBrassHeadlamps, "Vintage cars"),
  item(photos.coachGuestsSeated, "Family travel"),
  item(photos.coupleChandelierReflection, "Celebrations"),
  item(photos.newlywedsGreenConvertible, "Entries"),
  item(photos.mehndiHands, "Celebrations"),
  item(photos.whiteLuxuryRibbon, "Family travel"),
];
