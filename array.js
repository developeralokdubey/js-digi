const movie=['dj','puspa','toxic'];


console.log(movie.length);


console.log(movie[3]); // ye properties hai indexing se check karne ke liye 
cconsol.log[movie.indexOf('dj')];

console.log(movie.at(-2)); // isme koi bhi indexing kar sakte hai ye function hai at ka for indexing ke liye 

movie[2]='odyssey' // change ho gya index 2 pe movie name ye updation hai 

console.log(movie.slice(1,4)); // ye hai ki aap aga more than element print karana chante hai dekhna chahte hai arry me too index bdha ke dena padta hai 

console.log(movie.slice(1)); // isme pure array ka element print ho jayega isliye hame jaha tak print karna hai uske ek element ke bdha ke indexing dete hai 

console.log(movie.slice(-1,-3));  

// adding and removing elements in the array

movie.push('rrr'); // addition in the last index
console.log(movie);

movie.unshift('kgf');// addition in the first index

console.log(movie);

// for removing
movie.pop('rrr'); // deliition in the last index
console.log(movie);

movie.shift('kgf');// deliition in the first index

console.log(movie);


// for mid or anywhere add remove sb kuchh ye hota hai ..  splice function se 

// splice funtion
 
movie.splice(3,2); // ye remove kar dega index 3 se 2 element ko matald 3 index vale ko bhi karega aur uske aage 1 aur total 2 element ko remove karega
console.log(movie);


movie.splice(3,2,'rt','gt') // ye remove karega but uske baad add bhi kar dega ye elements jo hai 3 index se 

console.log(movie);

movie.splice(3,0 ,'superman') //inserting bas karega not remove kyuki 0 likha hai bss ye karega ki 3 index se ye add kar doo bss baki koi chnges nahi 

console.log(movie);








