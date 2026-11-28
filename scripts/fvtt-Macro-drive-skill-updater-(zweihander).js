//
// Drive skill updater (zweihander) v1.1
// By Rex
//

const macroName = "Drive skill updater";
const macroVersion = "1.1";
const macroImage = "icons/sundries/books/book-purple-gem.webp";

for (const a of game.actors) {
  if (a.type === "vehicle"){
  console.log("Actor: " + a.name + ", type: " + a.type + " - skipped")
  }else{
  console.log("Actor: " + a.name + ", type: " + a.type + " - processed")
  const skills = a.itemTypes.skill;
  const driveskill = skills.filter((s) => s.name === 'Conducción')[0];
  await driveskill.update({ 'system.requiresTraining': false });
  }
}