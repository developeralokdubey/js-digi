
// first way of define function

function addnum(a,b)
{
    c=a+b;
    console.log(c);

}
addnum(2,3);

// ...second way of define function

const calcAvg=function(m1,m2,m3)
{
    const avg = (m1,m2,m3)/3;
    // console.log(avg);
    return avg;


}

// call in a variable

const checkavg=calcAvg(5,4,7);
console.log(checkavg);


// ... third way of define function
// arrow function - add in es6 in 2015

const checkeven= (num)=>{
    if (num%2==0)
    {
        return true;
    }
    else{
        return false;

    }
}

// call in a variable

const evenornot= checkeven(34);

console.log(evenornot) // ye display ke liye 

