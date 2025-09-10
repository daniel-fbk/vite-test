import { randomSuperhero } from "superheroes";
import { loop } from "./loop.js";

export const superHero = () => {
  loop(() => randomSuperhero(), 10);
};
