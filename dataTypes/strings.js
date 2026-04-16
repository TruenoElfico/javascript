/**
 * Strings
 * A string is a sequence of characters enclosed in quotes.
 * */

/**
 * Quotes
 * Strings can be enclosed in single quotes, double quotes, or backticks.
 * */

let singleQuoteString = 'Hello, world!'; // Hello, world!
let doubleQuoteString = 'Hello, world!'; // Hello, world!
let backtickString = `Hello, world!`; // Hello, world!

/**
 * Single quotes and double quotes are the same
 * but backticks are different, they can contain expressions
 */

function sum(a, b) {
  return a + b;
}

let backtickStringWithExpression = `The sum of 1 and 2 is ${sum(1, 2)}`; // The sum of 1 and 2 is 3

/**
 * Another advantage of backticks is that they can contain multi-line strings
 */

let guestList = `Guests:
    * John
    * Pete
    * Mary
`;
// Guests:
// * John
// * Pete
// * Mary

/**
 * Single and double quotes do not work this way.
 * If we use them and try to use multiple lines, there'll be an error
 */

/**
 * Special characters
 * It is possible to create multiline strings with single and doublequotes
 * by using a so-called "newline character", written as \n.
 */

let guestListSpecialCharacter = 'Guests: \n * John\n * Pete\n * Mary \n';
// Guests:
// * John
// * Pete
// * Mary

/**
 * \n New line
 * \r In Windows text files a combination of two characters \r\n represents a new break.
 * \', \", \` Quotes
 * \\ Backlash
 * \t Tab
 * \b, \f, \v Backspace, Form feed, vertical tab.
 */

/**
 * String length
 * The length property has the string length:
 */

let stringLenght = `My\n`.length; // 3

/**
 * Note that \n is a single "special" character, so the length is indeed 3.
 */

/**
 * Accessing characters
 * To get a character at position pos, use squre brackets [pos] or call
 * the method str.at(pos). The first character starts from the zero position:
 */

let str = 'Hello';

// the first character
str[0]; // H
str.at(0); // H

//the last character
str[str.length - 1]; // o
str.at(-1); // o

// The squre brackets always return undefined for negative indexes.
// .at(pos) method has a benefit of allowing negative position
str[-2]; // undefined
str.at(-2); // 1

// We can also iterate over characters using for..of
for (let char of 'Hello') {
  char; // H,e,l,l,o ( char becomes "h", then, "e", etc)
}

/**
 * Strings are immutable
 * Strings can't be changed in JS.
 */

let strImm = 'Hi';
strImm[0] = 'h'; // error

// The usuaal workaround is to create a whole new string and assign it to strImm
strImm = 'h' + str[1]; // hi

/**
 * Changing the case
 */

'Interface'.toUpperCase(); // INTERFACE
'Interface'.toLowerCase(); // interface
'Interface'[0].toLowerCase(); // i

/**
 * Searching for a substring
 */

// str.indexOf : It looks for the substr in str, starting from the given pos
// and returns the position where the match was found or -1 if nothing can be found
let strSearch = 'Widget with id';
strSearch.indexOf('Widget'); // 0, because "Widget" is found at the beginning
strSearch.indexOf('widget'); // -1, not found, the search is case-sensitive
strSearch.indexOf('id'); // 1, "id" is found at the position 1 (..idget with id)

// The optional second parameter allows us to start searching from a given position.
strSearch.indexOf('id', 2); // 12

// If we're interested in all ocurrences, we can run indexOf in a loop.
let strSearch2 = 'As sly as a fox, as strong as an ox';
let target = 'as';
let pos = 0;
while (true) {
  let foundPos = strSearch2(target, pos);
  if (foundPos == -1) break;
  `Found at ${foundPos}`;
  pos = foundPos + 1;
}

// str.lastIndexOf(substr, position)
// Searches from the end of a string to its beginning
// It would list the ocurrences in the reverse order

// includes, startsWith, endsWith
// str.includes(substr, pos) returns true/false depending on whether str contains
// substr within

'Widget with id'.includes('Widget'); // true
'Hello'.includes('Bye'); // false
'Widget'.includes('id', 3); // false, from position 3 there is no "id"

'Widget'.startsWith('Wid'); // true, "Widget" starts with "wid"
'Widget'.endsWith(get); // true, "Widget" ends with "get"

/**
 * Getting a substring
 * There are 3 methods in JS to get a substring: substring, substr and slice
 */

// str.slice(start [, end])
// Returns the part of the string from start to end
'stringify'.slice(0, 5); // "strin", the substring from 0 to 5 position
'stringify'.slice(0, 1); // "s", the substring from 0 to 1 position
'stringify'.slice(2); // "ringify", from the 2nd position to the end

// Negative values mean position is counted from the string end
'stringify'.slice(-4, -1); // gif

// str.substring(start [, end])
// Returns the part of the string between start and end
// Is almost the same as slice, but it allows start to be greater than end, in that
// case it simply swaps start to end values
'stringify'.substring(2, 6); // "ring"
'stringify'.substring(6, 2); // "ring"
'stringify'.slice(6, 2); // "" empty string

// Negatives arguments are not suppoerte, they are treated as 0

// str.substr(start [, length])
// Returns the part of the string from start, with the given length
'stringify'.substr(2, 4); // ring
// The first argument may be negative, to count from the end.
'stringify'.substr(-4, 2); // gi

// This method resides in the Annex B of the language specification.
// It's not recommended to use it.

// For pratical use it's enough to remember only slice

/**
 * Comparing strings
 * Strings are compared char-by-char in alphabetical order
 * Although, there are some oddities
 */

// A lowercase letter is always greate than the uppercase
'a' > 'Z'; // true

// Letters with diacritical marks are "out of order"
'Österreich' > 'Zealand'; // true

// We should be aware that strings in JS are encoded using UTF-16.
// Each character has a corresponding numeric order

// str.codePointAt(pos)
'Z'.codePointAt(0); // 90
'z'.codePointAt(0); // 122
'z'.codePointAt(0).toString(16); // 7a (if we need a hexadecimal value)

// str.fromCodePoint(code)
String.fromCodePoint(90); // Z
String.fromCodePoint(0x5a); // Z (we can also use a hex value as an argument)

let alphabet = '';

for (let i = 65; i <= 220; i++) {
  alphabet += String.fromCodePoint(i);
}
// ABCDEFGHIJKLMNOPQRSTUVWXYZ[\]^_`abcdefghijklmnopqrstuvwxyz{|}~
// ¡¢£¤¥¦§¨©ª«¬­®¯°±²³´µ¶·¸¹º»¼½¾¿ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖ×ØÙÚÛÜ

/**
 * The "right" algorithm to do string comparisons is more complex than it
 * may seem, because alphabets are different for different languages
 *
 * Luckily, modern browsers support the internationalization standard ECMA-402
 *
 * It provides a specialmethod to compare strings in differente languages following
 * their rules.
 *
 * The call str.localeCompare(str2) returns an integer indicating whether str is less,
 * equal or greater than str2 according to the languagre rules
 *
 *  - Returns a negative number if str is less than str2
 *  - Returns a positive number if str is greater than str2
 *  - Returns 0 if they are equivalent
 */

'Österreich'.localeCompare('Zealand'); // -1
