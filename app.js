// task1
 function tekVe5(num) {
  if (num % 2 == 1 && num % 5 == 0){
    alert("This number meets the standarts")
  }else {
    alert("This number does not meet the standarts the standart is the number must be odd and able to divide to 5 without any extra numbers")
  }
 }

tekVe5(+prompt('Enter a number'));

// task2

((a, b) => {
    alert(a === b ? "Equal" : "Not Equal");
})(prompt(), prompt());