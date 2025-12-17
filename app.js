console.log("everything is loaded");

const inventors = [
    { first: 'Albert', last: 'Einstein', year: 1879, passed: 1955 },
    { first: 'Isaac', last: 'Newton', year: 1643, passed: 1727 },
    { first: 'Galileo', last: 'Galilei', year: 1564, passed: 1642 },
    { first: 'Marie', last: 'Curie', year: 1867, passed: 1934 },
    { first: 'Johannes', last: 'Kepler', year: 1571, passed: 1630 },
    { first: 'Nicolaus', last: 'Copernicus', year: 1473, passed: 1543 },
    { first: 'Max', last: 'Planck', year: 1858, passed: 1947 },
    { first: 'Katherine', last: 'Blodgett', year: 1898, passed: 1979 },
    { first: 'Ada', last: 'Lovelace', year: 1815, passed: 1852 },
    { first: 'Sarah E.', last: 'Goode', year: 1855, passed: 1905 },
    { first: 'Lise', last: 'Meitner', year: 1878, passed: 1968 },
    { first: 'Hanna', last: 'Hammarström', year: 1829, passed: 1909 },
]; // serving as "database" of inventors

const people = [
    'Becker, Carl',
    'Beckett, Samuel',
    'Beddoes, Mick',
    'Beecher, Henry',
    'Beethoven, Ludwig',
    'Begin, Menachem',
    'Belloc, Hilaire',
    'Bellow, Saul',
    'Benchley, Robert',
    'Benenson, Peter',
    'Ben-Gurion, David',
    'Benjamin, Walter',
    'Benn, Tony',
    'Bennington, Chester',
    'Benson, Leana',
    'Bent, Silas',
    'Bentsen, Lloyd',
    'Berger, Ric',
    'Bergman, Ingmar',
    'Berio, Luciano',
    'Berle, Milton',
    'Berlin, Irving',
    'Berne, Eric',
    'Bernhard, Sandra',
    'Berra, Yogi',
    'Berry, Halle',
    'Berry, Wendell',
    'Bethea, Erin',
    'Bevan, Aneurin',
    'Bevel, Ken',
    'Biden, Joseph',
    'Bierce, Ambrose',
    'Biko, Steve',
    'Billings, Josh',
    'Biondo, Frank',
    'Birrell, Augustine',
    'Black, Elk',
    'Blair, Robert',
    'Blair, Tony',
    'Blake, William',
]; // serving as "database" of people

const travelMethods = [
    'car',
    'car',
    'truck',
    'truck',
    'bike',
    'walk',
    'car',
    'van',
    'bike',
    'walk',
    'car',
    'van',
    'car',
    'truck',
]; // serving as "database" of travel methods

const devs = [
    { name: 'Alex', year: 1988 },
    { name: 'Dani', year: 1986 },
    { name: 'Matt', year: 1970 },
    { name: 'Wes', year: 2015 },
]; // serving as "database" of developers

const comments = [
    { text: 'Love this!', id: 523423 },
    { text: 'Super good', id: 823423 },
    { text: 'You are the best', id: 2039842 },
    { text: 'Ramen is my fav food ever', id: 123523 },
    { text: 'Nice Nice Nice!', id: 542328 },
]; // serving as "database" of comments

/*
Exercise 1: Array.prototype.filter()

Filter the array of inventors into a new array containing only the inventors 
born in the 1500's.

- You have an array of inventors, each with a birth year listed by the property 
  'year'.
- Use the Array.prototype.filter() method to create a new array.
- The new array, 'veryOldInventors', should only include inventors born between 
  the years 1500 and 1599.
*/

let veryOldInventors = [];

// Complete the exercise in the space below:
veryOldInventors = inventors.filter(inventor => inventor.year >= 1500 && inventor.year < 1600); 
// want to include inventors born in the 1500s hence >= 1500 only all the way up to 1599 hence < 1600
// .filter() method creates a new array with all elements that pass the test implemented by the provided function

// Check your work:
console.log('Exercise 1 my result: ', veryOldInventors);

console.log('Exercise 1 correct result: ', [
    { first: 'Galileo', last: 'Galilei', year: 1564, passed: 1642 },
    { first: 'Johannes', last: 'Kepler', year: 1571, passed: 1630 },
]);

/*
Exercise 2: Array.prototype.map()

Map the array of inventors into a new array. This new array should only contain
objects with the inventors' first and last names.

- For each inventor, return an object in this format: 
  { first: "First Name", last: "Last Name" }.
- The new array should be a collection of these objects, each representing an 
  inventor with only their first and last names.

Hint: Return a new object literal from the callback that looks like:
      { first: "First Name", last: "Last Name" }
*/

let inventorNames = [];

// Complete the exercise in the space below:
inventorNames = inventors.map(inventor => ({ first: inventor.first, last: inventor.last }));
// .map() method creates a new array populated with the results of calling a provided function on every element in the calling array
// using shorter syntax without the return keyword and curly braces would also work here.
// reason for using shorter syntax is mainly because it is a simple operation

// Check your work:
console.log('Exercise 2 my result: ', inventorNames);
console.log('Exercise 2 correct result: ', [
    { first: 'Albert', last: 'Einstein' },
    { first: 'Isaac', last: 'Newton' },
    { first: 'Galileo', last: 'Galilei' },
    { first: 'Marie', last: 'Curie' },
    { first: 'Johannes', last: 'Kepler' },
    { first: 'Nicolaus', last: 'Copernicus' },
    { first: 'Max', last: 'Planck' },
    { first: 'Katherine', last: 'Blodgett' },
    { first: 'Ada', last: 'Lovelace' },
    { first: 'Sarah E.', last: 'Goode' },
    { first: 'Lise', last: 'Meitner' },
    { first: 'Hanna', last: 'Hammarström' },
]);

/*
Exercise 3: Array.prototype.sort()

Sort the inventors by birth date in ascending order (from those born furthest in
the past to those born most recently).
*/

let sortedByBirthYear = [];

// Complete the exercise in the space below:
sortedByBirthYear = inventors.sort((inventorA, inventorB) => inventorA.year - inventorB.year);
// .sort() method sorts the elements of an array in place and returns the sorted array
// we need to use a "compare function" to sort objects based on a specific property
// here we are sorting based on the 'year' property of each inventor object
// by subtracting the year of inventorB from inventorA, we ensure that the array is sorted in ascending order
// if the result is negative, inventorA comes before inventorB
// if the result is positive, inventorB comes before inventorA
// if the result is zero, their order remains unchanged
// and that's how we achieve sorting by birth year in ascending order, iterating through all inventor objects in the array
// .sort() does allow to iterate through the array multiple times if necessary to ensure the correct order
// this is functionality built-in into the .sort() method itself

// Check your work:
console.log('Exercise 3 my result: ', sortedByBirthYear);
console.log('Exercise 3 correct result: ', [
    { first: 'Nicolaus', last: 'Copernicus', year: 1473, passed: 1543 },
    { first: 'Galileo', last: 'Galilei', year: 1564, passed: 1642 },
    { first: 'Johannes', last: 'Kepler', year: 1571, passed: 1630 },
    { first: 'Isaac', last: 'Newton', year: 1643, passed: 1727 },
    { first: 'Ada', last: 'Lovelace', year: 1815, passed: 1852 },
    { first: 'Hanna', last: 'Hammarström', year: 1829, passed: 1909 },
    { first: 'Sarah E.', last: 'Goode', year: 1855, passed: 1905 },
    { first: 'Max', last: 'Planck', year: 1858, passed: 1947 },
    { first: 'Marie', last: 'Curie', year: 1867, passed: 1934 },
    { first: 'Lise', last: 'Meitner', year: 1878, passed: 1968 },
    { first: 'Albert', last: 'Einstein', year: 1879, passed: 1955 },
    { first: 'Katherine', last: 'Blodgett', year: 1898, passed: 1979 },
]);

/* 
Exercise 4: Array.prototype.find()

Use Array.prototype.find() to identify the inventor with the first name 'Ada' 
from an array of inventor objects

- You have an array of objects, each representing an inventor with various 
  properties including their first name.
- Utilize the Array.prototype.find() method to locate the object for the 
  inventor with the first name 'Ada'.
- Assign the found inventor object to the variable inventorNamedAda
*/

let inventorNamedAda = {};

// Complete the exercise in the space below:
inventorNamedAda = inventors.find(inventor => inventor.first === 'Ada');
// .find() method returns the value of the first element in the provided array that satisfies the provided testing function
// here we are checking each inventor object to see if the 'first' property matches the string 'Ada'
// once it finds a match, it returns that inventor object and assigns it to the variable inventorNamedAda
// what .find() does is iterate through the array until it finds the first match, then stops further iteration
// it returns the first matching element it encounters, in this case the element is a complete inventor object
// so the first match for the key 'first' with value 'Ada' is found and returned

// Check your work:
console.log('Exercise 4 my result: ', inventorNamedAda);
console.log('Exercise 4 correct result: ', {
    first: 'Ada',
    last: 'Lovelace',
    year: 1815,
    passed: 1852,
});

/*
Exercise 5: Array.prototype.map()

Use the Array.prototype.map() method to reformat each name in the 'people' 
array. The goal is to convert names from "Last, First" format to "First Last" 
format.

Hint: Use the String.prototype.split() method to separate the first and last 
      names. You can split the string using ', ' as the separator.
      After splitting the names, rearrange them to the "First Last" format.
*/

let firstLast = [];

// Complete the exercise in the space below:
// lets look at the people array first by console logging it
console.log(people);
// first we need to split each name string into an array of [last, first]
// then we need to rearrange the order to [first, last]
// finally we need to join the array back into a string with a space in between first and last name

firstLast = people.map(fullNameLastCommaFirst => {
    const [last, first] = fullNameLastCommaFirst.split(', '); // splitting each name string into an array of [last, first]
    // why using const [last, first] ?
    // because we are using array destructuring to directly assign the split values to variables last and first
    // so const [last, first] is a variable declaration that assigns the first element of the split array to last and the second element to first
    // const [last, first] is a variable declaration of an "array variable" where the first element is assigment to "last" variable 
    // and the second element is assignment to "first" variable
    // it works because the split method returns an array with two elements: [last, first]
    // split also iterates through the people array to perform the split operation on each name string
    // when it arrives at each name string, it splits it into an array of two elements based on the ', ' separator
    // each element is stored in the respective variable last and first, 
    // and at every iteration of the map method, we get the last and first names separated
    // that's how we "fill up" the last and first variables at each iteration of the map method
    // const [last, first] is a temporary assignment for each iteration of the map method
    // once we have splitted the whole list of fullNameLastCommaFirst strings into last and first variables
    // we can then rearrange them into "First Last" format, this "return" statement is executed at each iteration of the map method
    // so for each fullNameLastCommaFirst string, we get a corresponding "First Last" string returned
    // which matches the dimension of the original people array
    return `${first} ${last}`; // rearranging to "First Last" format using template literals
});

// Check your work:
console.log('Exercise 5 my result: ', firstLast);
console.log('Exercise 5 correct result: ', [
    'Carl Becker',
    'Samuel Beckett',
    'Mick Beddoes',
    'Henry Beecher',
    'Ludwig Beethoven',
    'Menachem Begin',
    'Hilaire Belloc',
    'Saul Bellow',
    'Robert Benchley',
    'Peter Benenson',
    'David Ben-Gurion',
    'Walter Benjamin',
    'Tony Benn',
    'Chester Bennington',
    'Leana Benson',
    'Silas Bent',
    'Lloyd Bentsen',
    'Ric Berger',
    'Ingmar Bergman',
    'Luciano Berio',
    'Milton Berle',
    'Irving Berlin',
    'Eric Berne',
    'Sandra Bernhard',
    'Yogi Berra',
    'Halle Berry',
    'Wendell Berry',
    'Erin Bethea',
    'Aneurin Bevan',
    'Ken Bevel',
    'Joseph Biden',
    'Ambrose Bierce',
    'Steve Biko',
    'Josh Billings',
    'Frank Biondo',
    'Augustine Birrell',
    'Elk Black',
    'Robert Blair',
    'Tony Blair',
    'William Blake',
]);

/*
Exercise 6: Array.prototype.some()

Determine if there is at least one person in the devs array who is 18 years 
old or older.

- You have an array of people with their respective ages.
- Use the Array.prototype.some() method to check if any person in the array is 
  18 years old or older.
- Store the result (true or false) in the variable 'isAdultPresent'. 
*/

let isAdultPresent = null;

// Complete the exercise in the space below:
isAdultPresent = devs.some(dev => {
    const currentYear = new Date().getFullYear(); // getting the current year using the Date object
    // the Date object is a built-in object in JavaScript that provides methods for working with dates and times
    // new Date() creates a new Date object representing the current date and time
    // .getFullYear() method retrieves the four-digit year from the Date object
    const age = currentYear - dev.year; // we need to calculate each developer's age by subtracting their birth year from the current year
    // .some iterates through the devs array and applies the provided function to each element
    // now that we have the age calculated for each developer, we can check if they are 18 or older
    return age >= 18; // and if this condition is true for any developer, .some() will return true
});
// .some() method tests whether at least one element in the array passes the test implemented by the provided function

// Check your work:
console.log('Exercise 6 my result: ', isAdultPresent);
console.log('Exercise 6 correct result: ', true);

/*
Exercise 7: Array.prototype.every()

Use Array.prototype.every() to determine if every person in the devs array is 
19 years old or older.

- You have an array of individuals, each with their year of birth represented
  by the 'year' property.
- Use the Array.prototype.every() method to verify if every individual in the
  array is at least 19 years old.
- Store the result (true or false) in the variable 'isEveryone19OrOlder'.
*/

let isEveryone19OrOlder = null;

// Complete the exercise in the space below:
// let's start by looking at the devs array
console.log(devs);
// we need to calculate the age of each developer by subtracting their birth year from the current year
// then we need to check if each developer is 19 or older
// if all developers are 19 or older, we return true, otherwise false
// let's reuse the currentYear calculation from the previous exercise
const currentYear = new Date().getFullYear(); // getting the current year using the Date object
isEveryone19OrOlder = devs.every(dev => {
    const age = currentYear - dev.year; // calculating each developer's age
    return age >= 19; // checking if the developer is 19 or older
});
// .every() method tests whether all elements in the array pass the test implemented by the provided function
// it iterates through the devs array and applies the provided function to each element
// if all developers satisfy the condition of being 19 or older, .every() returns true
// if any developer does not satisfy the condition, .every() returns false
// because Wes was born in 2015, he is not 19 or older, hence the result will be false

// Check your work:
console.log('Exercise 7 my result: ', isEveryone19OrOlder);
console.log('Exercise 7 correct result: ', false);

/*
Exercise 8: Array.prototype.find()

Use Array.prototype.find() to identify and retrieve the comment object with 
a specific ID 823423 from an array of comment objects.

- Assign the found comment object to the variable 'commentById'.
*/

let commentById = {};

// Complete the exercise in the space below:
// let's look at the comments array first
console.log('comments array ', comments);
// let's first identify the comment with ID 823423
commentById = comments.find(comment => comment.id === 823423);
// .find() method returns the value of the first element in the provided array that satisfies the provided testing function
// here we are checking each comment object to see if the 'id' property matches the number 823423
// once it finds a match, it returns that comment object and assigns it to the variable commentById
// what .find() does is iterate through the array until it finds the first match, then stops further iteration
// it returns the first matching element it encounters, in this case the element is a complete comment object
// so the first match for the key 'id' with value 823423 is found and returned

// now, commentById should contain the comment object with ID 823423
// so commentById should be { text: 'Super good', id: 823423 }

// Check your work:
console.log('Exercise 8 my result: ', commentById);
console.log('Exercise 8 correct result: ', { text: 'Super good', id: 823423 });

/*
Exercise 9: Array.prototype.findIndex()

Determine the index of the comment that has a specific ID 123523 in an array 
of comment objects.

- Store the index in the variable 'idx'.
*/

let idx = null;

// Complete the exercise in the space below:
// let's look at the comments array first
console.log('comments array ', comments);
// we need to find the index of the comment with ID 123523
idx = comments.findIndex(comment => comment.id === 123523);
console.log('found index: ', idx);
console.log('comment at found index: ', comments[idx]);
// lets console log what's on comment.id at that index to verify
console.log('comment id at found index: ', comments[idx].id);

// .findIndex() method returns the index of the first element in the array that satisfies the provided testing function
// here we are checking each comment object to see if the 'id' property matches the number 123523
// once it finds a match, it returns the index of that comment object in the array and assigns it to the variable idx
// what .findIndex() does is iterate through the array until it finds the first match, then stops further iteration
// it returns the index of the first matching element it encounters
// so the first match for the key 'id' with value 123523 is found and its index is returned

// Check your work:
console.log('Exercise 9 my result: ', idx);
console.log('Exercise 9 correct result: ', 3);

// javascript code to write below the h1 in the index.html file
const h1 = document.querySelector('h1');
const p = document.createElement('p');
p.textContent = 'All exercises completed! Check the console for results.';
h1.insertAdjacentElement('afterend', p);    

// let's "write" into the whole page using javascript
// let's add many other tags and content about javascript array iterator methods lab
const body = document.querySelector('body');

const intro = document.createElement('div');
intro.innerHTML = `
<h2>JavaScript Array Iterator Methods Lab</h2>
<p>This lab demonstrates the use of various JavaScript array iterator methods including filter, map, sort, find, some, every, and findIndex.</p>
`;
body.appendChild(intro);

const methodsList = document.createElement('div');
methodsList.innerHTML = `
<h3>Array Iterator Methods Used:</h3>
<ul>
    <li><strong>filter()</strong>: Creates a new array with all elements that pass the test implemented by the provided function.</li>
    <li><strong>map()</strong>: Creates a new array populated with the results of calling a provided function on every element in the calling array.</li>
    <li><strong>sort()</strong>: Sorts the elements of an array in place and returns the sorted array.</li>
    <li><strong>find()</strong>: Returns the value of the first element in the provided array that satisfies the provided testing function.</li>
    <li><strong>some()</strong>: Tests whether at least one element in the array passes the test implemented by the provided function.</li>
    <li><strong>every()</strong>: Tests whether all elements in the array pass the test implemented by the provided function.</li>
    <li><strong>findIndex()</strong>: Returns the index of the first element in the array that satisfies the provided testing function.</li>
</ul>
`;
body.appendChild(methodsList);

const conclusion = document.createElement('div');
conclusion.innerHTML = `
<h3>Conclusion</h3>
<p>This lab provided hands-on experience with essential JavaScript array iterator methods, enhancing understanding of how to manipulate and analyze arrays effectively.</p>
`;
body.appendChild(conclusion);


