const fruits = ['apple', 'mango', 'banana', 'orange', 'jack-fruit'];
// console.log(fruits[3])
fruits[2] = 'jambura';
// console.log(fruits)

const touristSpot = [];
touristSpot.push('bandorbon');
touristSpot.push ('rangamati', 'kuakata');
// console.log (touristSpot)
console.log(touristSpot.length)
touristSpot.pop();
// console.log(touristSpot)
touristSpot.unshift('kuakata')
// console.log(touristSpot)
touristSpot.shift()
// console.log(touristSpot)
const cow = touristSpot.shift()
// console.log(cow)

const books = ['java-script', 'java', 'c++', 'c', 'phython'];
console.log(books.includes('mango'))
console.log(books.indexOf('java'))
console.log(Array.isArray(books))

const name = ['rajib', 'soyed', 'oris-mama', 'mehedi'];
console.log(name)
name.shift()
console.log(name)