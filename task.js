var a = 2;
console.log(a+3);
console.log(5-a);
console.log(2*a);
console.log(2/a);
console.log(2%a);
console.log(++a + a++);
console.log(--a + a--);
var age = 18;
console.log(age==18);
console.log(age<=18);
console.log(age>=18);
console.log(age!=18);
var num = "10";
console.log(num==10);
console.log(num===10);
var res = +prompt("enter a number");
var number = (res%2==0)? "even" : "odd";
console.log(number);

var Age =+prompt("enter your Age");
var num = (Age>=18)? "adult": "not an adult";
console.log(num);

var score = +prompt("enter your score number");
 var grade = (score>=90)? "A grade":
 (score>=75)? "B grade":
 (score>=60)? "C grade":
 (score>=45)? "D grade": "F grade";
 console.log(grade);

 var temp = +prompt("enter temparature")
 var wheather = (temp>30)?"hot":
                (temp>=20 && temp<=30)?"warm":
                (temp>=10 && temp<=19)?"Cool": "cold";
                 console.log(wheather);
//  var temp = +prompt("enter temparature")
//  var wheather = (temp>30)?"hot":
//                 (temp>=20)?"warm":
//                 (temp>=10)?"Cool": "cold";
//                  console.log(wheather);

var age1 = +prompt("Enter your age");
var result = (age1>0 && age1<=12)? "Child":
            (age1<=19)? "Teen":
            (age1<=64)? "Adult": "Senior";
            console.log(result);
            
                
 








