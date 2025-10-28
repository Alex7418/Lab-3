interface GruposMusica {
    nombreDelGrupo: string;
    añoDeFundacion: number;
    activoActualmente: boolean;
    generoMusical: string;

}

const popRock: string = "🎵 Pop Rock";
const rock: string = "🎸 Rock";
const hardRock: string = "🤘 Hard Rock";
const clasica: string = "🎼 Clásica"

const grupo1: GruposMusica = {
    nombreDelGrupo: "The Beatles",
    añoDeFundacion: 1960,
    activoActualmente: true,
    generoMusical: popRock
};

const grupo2: GruposMusica = {
    nombreDelGrupo: "Queen",
    añoDeFundacion: 1970,
    activoActualmente: false,
    generoMusical: rock
};

const grupo3: GruposMusica = {
    nombreDelGrupo: "AC/DC",
    añoDeFundacion: 1973,
    activoActualmente: true,
    generoMusical: hardRock
};

const grupo4: GruposMusica = {
    nombreDelGrupo: "Ludwig Van Beethoven",
    añoDeFundacion: 1770,
    activoActualmente: false,
    generoMusical: clasica
};  

const grupo5: GruposMusica = {
    nombreDelGrupo: "The Rolling Stones",
    añoDeFundacion: 1962,
    activoActualmente: true,
    generoMusical: rock
};

const estiloNombre = "background-color: green; color: white; font-weight: bold; font-size: 16px; border-radius: 4px;";

const grupos = [grupo1, grupo2, grupo3, grupo4, grupo5];



grupos.forEach(grupo => {
  console.log(`%c${grupo.nombreDelGrupo}`, estiloNombre);
  console.log(`Año de fundación: ${grupo.añoDeFundacion}`);
  console.log(`Activo: ${grupo.activoActualmente ? "Sí" : "No"}`);
  console.log(`Género: ${grupo.generoMusical}`);
 
});