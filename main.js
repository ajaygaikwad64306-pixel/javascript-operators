
/*      1 arithmetic operators        */


let h = 2;
let j = 3;
console.log("h =", h, "& j=", j);

console.log("h + j =", h + j); /*add*/
console.log("j - h =", j - h); /*sub*/
console.log("h * j =", h * j); /*mul*/
console.log("j / h =", j / h); /*div*/
console.log("h % j =", h % j); /*mod*/
console.log("h ** j =", h ** j); /*exp*/

/* unary Oprater*/

let a = 5;
let b = 7;
console.log("a =", a, "& b =", b);
/*post increment*/
c = a++;
console.log("a =", c);

/*post decrement*/
d = b--;
console.log("b =", d);

let w = 9;
let m = 4;
console.log("w =", w, "& m =", m);

/*pre increment*/
x = ++w;
console.log("w =", x);

/*post decrement*/
g = --m;
console.log("m =", g);


/*    2 Assignment Operators          */


/* Simple assignment */
let p = 5; 
console.log("p =", p);

/* Add and assign += */
k = 5;
k += 3;
console.log("k =", k); /* k = k + 3*/

/* Subtract and assign -= */
q = 4;
q -= 2;
console.log("q =", q); /* q = q - 2*/

/* Multiply and assign *= */
u = 5;
u *= 3;
console.log("u =", u); /* u = u * 3*/

/* Divide and assign /= */
t = 4;
t /= 2;
console.log("t =", t); /* t = t / 2*/

/* Modulus and assign %= */
s = 5;
s %= 3;
console.log("s =", s); /* s = s % 3*/

/* Exponentiation and assign **= */
v = 4;
v **= 2;
console.log("v =", v); /* v = v ** 2*/


/*    3 Comparison Operators         */


/* Equal to  == */
let age = 25;
let mark = 24;
/* output return boolean value*/
console.log("age & mark =", age == mark);

/* Strict equal to === */
let rollNo = 35;
let size = 35;
/* output return boolean value*/
console.log(" rollNo & size =", rollNo === size);

/* Not equal to  != */
let hour = 8;
let minute= "8";
/* output return boolean value*/
console.log("hour & minute =", hour != minute);

/* Strict not equal to  !== */
let second = 60;
let speed = "60";
/* output return boolean value*/
console.log("second & speed =", second !== speed)

/* Greater than > */
let schoolTime = 9;
let breakTime = 12;
console.log("schoolTime > breakTime =", schoolTime > breakTime);

/* Less than < */
let overTime = 10;
let intervalTime = "11";
console.log("overTime < intervalTime =", overTime < intervalTime);

/* Greater than or equal to >= */
let cycleSpeed = 80;
let bikeSpeed = 120;
console.log("cycleSpeed >= bikeSpeed =", cycleSpeed >= bikeSpeed);

/* Less than or equal to <= */
let runspeed = 90;
let Walkspeed = 94;
console.log("runspeed <= Walkspeed =", runspeed <= Walkspeed);


/*        4  Logical Operators        */


/* Logical AND (&&) */

let cond1 = 35;
let cond2 = 24;
/* tow condition value true then final answer is true*/
console.log("cond1 && cond2 =", cond1 > cond2 && cond2 == 24);

/* Logical OR (||) */

let cond3 = 29;
let cond4 = "38";
/* if One condition are true then answer is true*/
console.log("cond3 || cond4 =", cond3 > cond4 || cond4 === 38);

/* Logical NOT (!) */

let cond5 = 29;
/* ifCondition is true then logical ! give against value (false)*/
console.log(" !cond5 =", !cond5 > 10);