//arrow fuction


// const arrowFunc = (username) =>{
//     return ` hello ${username}`
    
// }
// console.log(arrowFunc("hamza"));



// const arrow = username => `hello ${username}`

// console.log(arrow("HAMza"));




// for of loop array ka lia
// for in loop object ka lia





// for (const i of fruits) {
    //     console.log(i);
    
    // }
    
    
    // fruits.map((i)=>{
        //     console.log(i);
    
        // })
        

        // fruits.forEach((fruits, i)=>{
//     console.log(fruits[i]);
    
// })


// const fruits = ["apple" , "banana" , "mango"]

//map array ko modufy krta hai or iteration lagata hai

// chaining 

// let newFruits  = fruits.map(item => `Hello ${item}!`)
// console.log(newFruits);


// let fruit = fruits.indexOf('apple')
// fruits[fruit] = 'sdfsd'

// console.log(fruits);



// const number = [2,3,5,10,50]

// let array = number.filter(num => num < 10);
// console.log(array);






// 1. Use map() to double each number in the array: [1, 2, 3, 4, 5].

// let array = [1, 2, 3, 4, 5]

// let double = array.map(num =>{
//     return num * 2
// })

// console.log(double);


// 2. Use map() to convert an array of strings to uppercase: ["apple", "banana", 
// "cherry"].

// let arrayString = ["apple", "banana", 
// "cherry"]

// let uppar = arrayString.map(h => {
//     return h.toUpperCase()
// })

// console.log(uppar);


// Use map() to extract the names from an array of objects: 
// [{name: "Alice"}, {name: "Bob"}, {name: "Charlie"}].


// let arrayObj = [{name: "Alice"}, {name: "Bob"}, {name: "Charlie"}]

// let obj  = arrayObj.map(item =>{
//     return item.name
// })

// console.log(obj);


// Use map() to return the length of each word in the array: ["dog", "elephant", 
// "tiger"]. 

// let array = ["dog", "elephant", "tiger"]

// let H = array.map(item =>{
//     return item.length
// })
// console.log(H);


// Use map() to square each number in an array: [2, 4, 6, 8]. 

// let  array = [2, 4, 6, 8]

// let old = array.map(item =>{
//     return item * item
// })
// console.log(old);


// 7. Use map() to convert an array of prices to strings with a $ sign.

// let num = [10,20,30,40,50];

// let price = num.map((Hamza)=>{
//     return `$${Hamza}`
// })

// console.log(price);


// 8. Use map() to format an array of dates into readable strings. 


// let dates = ["2025-09-26", "2025-10-01"];

// let format = dates.map(date =>{
//     return new Date(date).toDateString()
// })

// console.log(format);


// 9. Use map() to create an array of booleans indicating if each number is even. 

// let arra = [10 , 20, 30 , 40]

// let num = arra.map(item =>{
//     return item % 2 === 0
// })
// console.log(num);


// 10. Use map() to append the index to each string in an array. 

// let arr = ["HAmza" , "bilal"]

// let index = arr.map((item , index) =>{
//     return index + item
// })

// console.log(index);


// 11. Use filter() to keep only the even numbers: [1, 2, 3, 4, 5, 6]. 

// let num = [1, 2, 3, 4, 5, 6]

// let even = num.filter(item => item % 2 === 0)
// console.log(even);


// 12. Use filter() to remove all negative numbers from an array: [-3, 4, -1, 7, -5]. 

// let arr = [-3, 4, -1, 7, -5]

// let neg = arr.filter(item =>{
//     return item > 0
// })
// console.log(neg);


// 13. Use filter() to get names longer than 4 characters: ["Joe", "Elizabeth", 
// "Tom", "Anna"].

// let characters = ["Joe", "Elizabeth", "Tom", "Anna"];

// let names = characters.filter(char =>{
//     return char.length >= 4
// })

// console.log(names);


// 14. Use filter() to find all users who are active: 
// [{name: "Alice", active: true}, {name: "Bob", active: false}].

// let arr = [{name: "Alice", active: true}, {name: "Bob", active: false}]

// let newArr = arr.filter(item =>{
//     return item.active
// })
// console.log(newArr);


// 15. Use filter() to get all words starting with the letter "a". 


// let words = ["apple", "banana", "avocado", "grape", "apricot"];

// let getWords = words.filter(word =>{
//     return word[0] === "a"
// })
// console.log(getWords);


// 16. Use filter() to keep only numbers greater than 10. 

// let arr = [ 5 , 8 ,10 , 20, 30]

// let num = arr.filter(item =>{
//     return item > 10
// })
// console.log(num);


// 17. Use filter() to remove all falsy values from an array. 


// let arr = [0, "hello", false, "", 42, null, undefined, "world"];
// let clen = arr.filter(Boolean)
// console.log(clen);


// 18. Use filter() to get strings that include the word "code". 

// let arr = ["Code" , "java" , "php"]

// let word = arr.filter(item =>{
//     return item.includes("Code")
// })
// console.log(word);


// 20. Use filter() to return products with price less than 100: 
// [{name: "Phone", price: 99}, {name: "Tablet", price: 120}].

// let arrObj = [{name: "Phone", price: 99}, {name: "Tablet", price: 120}]

// let newA = arrObj.filter(item =>{
//     return item.price < 100
// })
// console.log(newA);


// 21. Use reduce() to sum all numbers in an array: [1, 2, 3, 4]. 


// let arr = [1, 2, 3, 4];

// let sum = arr.reduce((acc ,cval)=>{
//     return acc+ cval
// } , 0)
// console.log(sum);


// 22. Use reduce() to find the maximum number in an array. 

let arr = [10, 10 , 30 , 40 , 50]