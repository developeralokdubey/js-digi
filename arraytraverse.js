const num =[3,4,56,,12];

for(let n of num){
    console.log(n); // ye sabhi number ko ek ek karke print kar dega traverse karke 
    console.log(n*2); // multiply kar ke dega 

    
    
}

// for each fuction sirf use array ke liye hota hai js me isme call back function use hota hai
num.forEach((a,i,arr) => {
    
    console.log(a,i,arr); // a element ko paas karega aur i jo hai vo index ko paas karega teesra paerameter jo hai vo pura arry dega 
    
    
    
    
});


// map function yah new array de deta hai purani array ko modify kar ke dega aur agar hame dekhana hai too use kisi variable me store karke print kar ke de denge





