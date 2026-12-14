import type { StaticImageData } from "next/image";
import creamVintageStoneSteps from "@/assets/photos/cream-vintage-stone-steps.jpg";
import coupleClassicCarArchedWindows from "@/assets/photos/couple-classic-car-arched-windows.jpg";
import brideGroomGarlandsCarWindow from "@/assets/photos/bride-groom-garlands-car-window.jpg";
import whiteVintageBrassHeadlamps from "@/assets/photos/white-vintage-brass-headlamps.jpg";
import decoratedVintageOrangeWheels from "@/assets/photos/decorated-vintage-orange-wheels.jpg";
import creamVintageEveningPortico from "@/assets/photos/cream-vintage-evening-portico.jpg";
import whiteNeoclassicFloralBonnet from "@/assets/photos/white-neoclassic-floral-bonnet.jpg";
import redVintageGardenPavilion from "@/assets/photos/red-vintage-garden-pavilion.jpg";
import creamClassicFloralPanorama from "@/assets/photos/cream-classic-floral-panorama.jpg";
import creamClassicFloralBonnet from "@/assets/photos/cream-classic-floral-bonnet.jpg";
import newlywedsGreenConvertible from "@/assets/photos/newlyweds-green-convertible.jpg";
import convertibleDashboardBouquet from "@/assets/photos/convertible-dashboard-bouquet.jpg";
import groomDecoratedCarNight from "@/assets/photos/groom-decorated-car-night.jpg";
import coupleBackSeatMonochrome from "@/assets/photos/couple-back-seat-monochrome.jpg";
import groomSherwaniDecoratedCar from "@/assets/photos/groom-sherwani-decorated-car.jpg";
import marigoldGarlandClassic from "@/assets/photos/marigold-garland-classic.jpg";
import marigoldWireWheel from "@/assets/photos/marigold-wire-wheel.jpg";
import mandapFloralAisle from "@/assets/photos/mandap-floral-aisle.jpg";
import mehndiHands from "@/assets/photos/mehndi-hands.jpg";
import groomCarriageFireworks from "@/assets/photos/groom-carriage-fireworks.jpg";
import blackLuxurySuv from "@/assets/photos/black-luxury-suv.jpg";
import newlywedsBouquetConvertible from "@/assets/photos/newlyweds-bouquet-convertible.jpg";
import coupleThreeDecoratedCars from "@/assets/photos/couple-three-decorated-cars.jpg";
import palaceGateUdaipur from "@/assets/photos/palace-gate-udaipur.jpg";
import peacockGateJaipur from "@/assets/photos/peacock-gate-jaipur.jpg";
import groomOnHorseNight from "@/assets/photos/groom-on-horse-night.jpg";
import familyCelebratingCouple from "@/assets/photos/family-celebrating-couple.jpg";
import coupleMandapCeremony from "@/assets/photos/couple-mandap-ceremony.jpg";
import coupleChandelierReflection from "@/assets/photos/couple-chandelier-reflection.jpg";
import haldiPetalsFamily from "@/assets/photos/haldi-petals-family.jpg";
import brideEntryFloralCanopy from "@/assets/photos/bride-entry-floral-canopy.jpg";
import coachGuestsSeated from "@/assets/photos/coach-guests-seated.jpg";
import whiteClassicBougainvillea from "@/assets/photos/white-classic-bougainvillea.jpg";
import whiteLuxuryRibbon from "@/assets/photos/white-luxury-ribbon.jpg";
import greyLuxuryConvertible from "@/assets/photos/grey-luxury-convertible.jpg";
import groomLuxuryClassicSunset from "@/assets/photos/groom-luxury-classic-sunset.jpg";
import blackSedanOpenDoor from "@/assets/photos/black-sedan-open-door.jpg";
import coupleForestRoadRedCar from "@/assets/photos/couple-forest-road-red-car.jpg";
import brideProcessionFloralArch from "@/assets/photos/bride-procession-floral-arch.jpg";
import panoramicCoachInterior from "@/assets/photos/panoramic-coach-interior.jpg";

export type Photo = { src: StaticImageData; alt: string };

/**
 * Every photograph on the site. To use your own picture, replace the file in
 * src/assets/photos (keep the filename) and update its alt text here.
 * Sources and licences: docs/PHOTO-CREDITS.md
 */
export const photos = {
  creamVintageStoneSteps: { src: creamVintageStoneSteps, alt: "Cream open-top vintage car waiting beside stone steps dressed with white wedding flowers" },
  coupleClassicCarArchedWindows: { src: coupleClassicCarArchedWindows, alt: "Indian couple in evening wedding wear beside a black classic car and tall arched windows" },
  brideGroomGarlandsCarWindow: { src: brideGroomGarlandsCarWindow, alt: "Bride and groom in wedding garlands looking out of a classic car window" },
  whiteVintageBrassHeadlamps: { src: whiteVintageBrassHeadlamps, alt: "Brass horn, headlamps and ribbon on a white vintage car" },
  decoratedVintageOrangeWheels: { src: decoratedVintageOrangeWheels, alt: "Vintage open tourer with orange wheels, decorated with orange and white flowers" },
  creamVintageEveningPortico: { src: creamVintageEveningPortico, alt: "Cream vintage saloon parked under warm evening light" },
  whiteNeoclassicFloralBonnet: { src: whiteNeoclassicFloralBonnet, alt: "White long-bonnet classic-style car with a floral arrangement on the bonnet" },
  redVintageGardenPavilion: { src: redVintageGardenPavilion, alt: "Red vintage roadster on a lawn with a domed garden pavilion behind it" },
  creamClassicFloralPanorama: { src: creamClassicFloralPanorama, alt: "Cream classic car with a floral spray on its wing in a cobbled courtyard" },
  creamClassicFloralBonnet: { src: creamClassicFloralBonnet, alt: "Close view of a cream classic car with roses and greenery on the bonnet" },
  newlywedsGreenConvertible: { src: newlywedsGreenConvertible, alt: "Newlyweds driving away in a green classic convertible" },
  convertibleDashboardBouquet: { src: convertibleDashboardBouquet, alt: "Classic convertible dashboard with a white bouquet resting on the bonnet" },
  groomDecoratedCarNight: { src: groomDecoratedCarNight, alt: "Indian groom in a red turban greeting guests from the sunroof of a flower-decorated car" },
  coupleBackSeatMonochrome: { src: coupleBackSeatMonochrome, alt: "Black and white portrait of a bride and groom in the quilted back seat of a car" },
  groomSherwaniDecoratedCar: { src: groomSherwaniDecoratedCar, alt: "Groom in a navy sherwani standing beside a flower-decorated black car" },
  marigoldGarlandClassic: { src: marigoldGarlandClassic, alt: "Classic saloon with a marigold and pink flower garland across its grille" },
  marigoldWireWheel: { src: marigoldWireWheel, alt: "Vintage wire wheel framed by yellow silk and marigold garlands" },
  mandapFloralAisle: { src: mandapFloralAisle, alt: "Open-air wedding mandap at the end of a white aisle lined with flowers" },
  mehndiHands: { src: mehndiHands, alt: "Bride and groom holding hands, with mehndi and red bangles" },
  groomCarriageFireworks: { src: groomCarriageFireworks, alt: "Groom celebrating on an illuminated carriage beneath fireworks" },
  blackLuxurySuv: { src: blackLuxurySuv, alt: "Black luxury SUV seen from above on a clear road" },
  newlywedsBouquetConvertible: { src: newlywedsBouquetConvertible, alt: "Newlyweds in a flower-dressed convertible raising a bouquet on a tree-lined road" },
  coupleThreeDecoratedCars: { src: coupleThreeDecoratedCars, alt: "Couple walking in front of three white cars decorated with flowers" },
  palaceGateUdaipur: { src: palaceGateUdaipur, alt: "Arched gateway of the City Palace in Udaipur in soft daylight" },
  peacockGateJaipur: { src: peacockGateJaipur, alt: "Painted lotus gate and brass doors at the City Palace in Jaipur" },
  groomOnHorseNight: { src: groomOnHorseNight, alt: "Groom in an embroidered sherwani arriving on horseback at night" },
  familyCelebratingCouple: { src: familyCelebratingCouple, alt: "Family and friends laughing around an Indian bride and groom" },
  coupleMandapCeremony: { src: coupleMandapCeremony, alt: "Bride and groom seated together during a floral mandap ceremony" },
  coupleChandelierReflection: { src: coupleChandelierReflection, alt: "Bride and groom beneath a crystal chandelier, reflected in a polished floor" },
  haldiPetalsFamily: { src: haldiPetalsFamily, alt: "Family showering a laughing couple with petals at a haldi ceremony" },
  brideEntryFloralCanopy: { src: brideEntryFloralCanopy, alt: "Smiling bride in a pink lehenga walking in under a floral canopy" },
  coachGuestsSeated: { src: coachGuestsSeated, alt: "Guests seated in a coach with tan leather seats" },
  whiteClassicBougainvillea: { src: whiteClassicBougainvillea, alt: "White classic Indian saloon beneath pink bougainvillea" },
  whiteLuxuryRibbon: { src: whiteLuxuryRibbon, alt: "White luxury saloon dressed with a wedding ribbon" },
  greyLuxuryConvertible: { src: greyLuxuryConvertible, alt: "Front view of a grey luxury convertible in autumn light" },
  groomLuxuryClassicSunset: { src: groomLuxuryClassicSunset, alt: "Groom in black tie beside a garlanded classic luxury car at sunset" },
  blackSedanOpenDoor: { src: blackSedanOpenDoor, alt: "Black premium sedan with its rear door open for a passenger" },
  coupleForestRoadRedCar: { src: coupleForestRoadRedCar, alt: "Couple leaning on a red sports car on a winding forest road" },
  brideProcessionFloralArch: { src: brideProcessionFloralArch, alt: "Bride entering through a floral arch with family on both sides" },
  panoramicCoachInterior: { src: panoramicCoachInterior, alt: "Interior of a coach with panoramic windows and leather seats" },
} satisfies Record<string, Photo>;
