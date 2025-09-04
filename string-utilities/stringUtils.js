
function capitalize(str){
    if(str.length === 0 || typeof str !== "string" ) return "Invalid Input";
  return str[0].toUpperCase() + str.slice(1);
}

function reverse(str){
  if(typeof str !== "string") return "Not a string";
 if(str.length <= 1){
    return str;
 }
  return str[str.length-1]+ reverse(str.slice(0,-1));
}

function contains(str, substr){
if(typeof str !== "string" || typeof substr !== "string " || str.length === 0 || substr.length === 0) return "Invalid Input" 
 return str.includes(substr);
}


module.exports = {
     capitalize : capitalize,
     reverse : reverse,
     contains : contains
}