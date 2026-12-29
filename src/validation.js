// src/validation.js

export class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}
// sähköpostin kuvio: merkkejä ilman @:a ja välilyöntiä, @, merkkejä,
// piste ja vähintään 2 kirjainta. EMAIL.test("aino@example.com") → true
const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

// palauttaa true tai heittää ensimmäisestä virheestä ValidationErrorin
export const validateMember = (member) => {
  // etunimi: merkkijono, jossa 2–40 merkkiä ilman reunojen välilyöntejä
  if (typeof member.firstName !== "string" || member.firstName.trim().length < 2 || member.firstName.trim().length > 40) {
    throw new ValidationError("firstName", "Etunimen pitää olla 2–40 merkkiä");
  }
  // lastName: sama sääntö
  // sukunimi: merkkijono, jossa 2–40 merkkiä ilman reunojen välilyöntejä
  if (typeof member.lastName !== "string" || member.lastName.trim().length < 2 || member.lastName.trim().length > 40) {
    throw new ValidationError("lastName", "Sukunimen pitää olla 2–40 merkkiä");
  }

  // email: EMAIL.test(...)
  if (!EMAIL.test(member.email)) {
    throw new ValidationError("email", "Sähköpostiosoite ei ole kelvollinen");
  }

  // birthYear: kokonaisluku 1900 – kuluva vuosi (new Date().getFullYear())
  if (member.birthYear < 1900 || member.birthYear > new Date().getFullYear() || !Number.isInteger(member.birthYear)) {
    throw new ValidationError("birthYear", "Syntymävuoden pitää olla kokonaisluku vuodesta 1900 kuluvaan vuoteen.");
  }

  return true;
};