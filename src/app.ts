import { findHeroById} from "./services/hero.sertice";


const hero = findHeroById(1);


console.log(hero?.nombre)