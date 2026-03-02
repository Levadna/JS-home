//1
function toCamel(str)
{
    let arr = str.split("-");
    let result = "";
    for(let i = 0; i < arr.length; i++) {
        if(i == 0)
        {
            result += arr[i];
        }
        else
        {
            result += arr[i][0].toUpperCase() + arr[i].substring(1);
        }
    }
    return result;
}
console.log(toCamel("font-size"));
//2
function changeReg(str)
{
    let result = "";
    for(let char of str) {
        if(char >= "0" && char <= "9")
        {
            result += "_";
        }
        else if(char === char.toUpperCase())
        {
            result += char.toLowerCase();
        }
        else
        {
            result += char.toUpperCase();
        }
    }
    return result;
}
console.log(changeReg("Hello1 WoRld12"));
console.log(changeReg("Ін3Га"));
//3
function toCamel(str)
{
    let result = "";
    for(let i = 0; i < str.length; i++) {
        if(str[i] === "-")
        {
            i++; 
            result += str[i].toUpperCase();
        }
        else
        {
            result += str[i];
        }
    }
    return result;
}
console.log(toCamel("text-align"));
console.log(toCamel("font-size-20px"));
//4
function print(tmp)
{
    for(let i = 1; i < arguments.length; i++)
    {
        tmp = tmp.replace("%" + i, arguments[i]);
    }
    return tmp;
}

console.log(print("Today is %1 %2.%3.%4", "Monday", 10, 8, 2020));
//5
function parseUrl(url)
{
    let protocol = "";
    let domain = "";
    let path = "";
    let arr = url.split("://");
    protocol = arr[0];
    let arr2 = arr[1].split("/");
    domain = arr2[0];
    for(let i = 1; i < arr2.length; i++) {
        path += "/" + arr2[i];
    }
    console.log("Протокол:", protocol);
    console.log("Домен:", domain);
    console.log("Шлях:", path);
}
parseUrl("https://itstep.org/ua/about");

//----------------------
function caesar(text, k)
{
    let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let result = "";
    for(let char of text)
    {
        let index = alphabet.indexOf(char);
        let newIndex = index - k;
        if(newIndex < 0)
        {
            newIndex = 26 + newIndex;
        }
        result += alphabet[newIndex];
    }
    return result;
}
console.log(caesar("XPSE", 1));
console.log(caesar("ZABC", 3));
//----------------------



//RegExp
//1
let text = /#\w+/g;
console.log("Сьогодні #happy #sunshine #2024".match(text));
//2
let url = "http://example.org/page/about";
let text3 = /https?:\/\/(www\.)?([^\/]+)/;
let match = url.match(text3);
console.log(match[2]);
//3
let ip = /^(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])(\.(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])){3}$/;
console.log(ip.test("255.255.255.0"));
console.log(ip.test("256.100.100.100"));
//4
const login = /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/;
console.log(login.test("IngaLev_2010"));
//5
let text1 = /<\/?[a-z]+>/g;
console.log("Текст <b>жирний</b> і <i>курсив</i>".match(text1))
//6
const hex = /^#([a-fA-F0-9]{3}|[a-fA-F0-9]{6})$/;
console.log(hex.test("#ff5733"))
//7
const arrUser = /@\w+/g;
let text2 = "Привіт, @user1 і @admin! Як справи, @super_user?";
console.log(text2.match(arrUser));
//8
let kcard = /^\d{4}\s\d{4}\s\d{4}\s\d{4}$/;
console.log(kcard.test("1234 5678 9012 3456"))