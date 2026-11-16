import data from "@/data/characters.json";
import duke from "@/assets/portraits/duke-troy.jpg";
import countess from "@/assets/portraits/countess-fluffington.jpg";
import squeaks from "@/assets/portraits/squeaks.jpg";
import archibald from "@/assets/portraits/archibald.jpg";
import hopps from "@/assets/portraits/madame-hopps.jpg";
import sly from "@/assets/portraits/sly.jpg";
import hoot from "@/assets/portraits/dr-hoot.jpg";
import crackers from "@/assets/portraits/capt-crackers.jpg";
import camille from "@/assets/portraits/camille.jpg";
import frankie from "@/assets/portraits/trashcan-frankie.jpg";
import flutters from "@/assets/portraits/baron-von-flutters.jpg";

export type Character = {
  code: string;
  player: string;
  name: string;
  species: string;
  intro: string;
  goal: string;
  secrets: string[];
  relationships: { character: string; relation: string }[];
};

export const characters = data as Character[];

export const portraits: Record<string, string> = {
  "Duke Troy": duke,
  "Countess Fluffington": countess,
  Squeaks: squeaks,
  Archibald: archibald,
  "Madame Hopps": hopps,
  Sly: sly,
  "Dr. Hoot": hoot,
  "Capt. Crackers": crackers,
  "Chama Leon": camille,
  "Trashcan Frankie": frankie,
  "Baron Von Flutters": flutters,
};

export function findByCode(code: string): Character | undefined {
  return characters.find((c) => c.code === code.trim());
}
