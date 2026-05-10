function generatePass(len, includeLowCase, includeUpCase, includeNum, includeSym) {
    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = lowercaseChars.toUpperCase();
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+~";

    let allowedChars = "";
    let password = "";

    allowedChars += includeLowCase ? lowercaseChars : "";
    allowedChars += includeUpCase ? uppercaseChars : "";
    allowedChars += includeNum ? numberChars : "";
    allowedChars += includeSym ? symbolChars : "";


    if(length <= 0) {
        return `(password length must be at least 1)`;
    }
    if(allowedChars.length === 0) {
        return `(At least one set of characters needs to be selected)`;
    }

    for(let i = 0; i < length; i++) {
        //if password len = 12, loop will be generated 12 times
        const randomIndex = Math.floor(Math.random() * 26 + 1); //plus 1 to ensure range is from 1 - 26

        password += allowedChars[randomIndex];
    }

    return password;
}




const pass_len = 12;
const includeLowCase = true;
const includeUpCase = true;
const includeNum = true;
const includeSym = true;

const password = generatePass(pass_len, includeLowCase, includeUpCase, includeNum, includeSym);
console.log("Generated Password: ${password}");