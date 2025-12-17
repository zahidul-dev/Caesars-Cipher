function rot13(str) {
  return str
    .split("")
    .map(char => {
      const code = char.charCodeAt(0);

      if (code >= 65 && code <= 90) {
    
        let shifted = code + 13;

        if (shifted > 90) {
          shifted = shifted - 26;
        }

        return String.fromCharCode(shifted);
      } else {
      
        return char;
      }
    })
    .join("");
}

console.log(rot13("SERR PBQR PNZC"));
console.log(rot13("SERR CVMMN!")); 
console.log(rot13("SERR YBIR?"));  
console.log(rot13("GUR DHVPX OEBJA SBK WHZCF BIRE GUR YNML QBT."));