let salary: number = 15000;
let yr_income: number = salary * 12;
    console.log("เงินเดือน: %d บาท รายได้ต่อปี %d",salary,yr_income)
let rate: number = 0;
if(yr_income <100000){ 
    console.log("ได้รับการยกเว้นภาษี");
}else if(yr_income <200000){
    rate = 5;
}else if(yr_income <500000){ 
    rate = 7;
}else if(yr_income <1000000){ 
    rate = 10;
}else{
    rate = 15;
}
console.log("อัตราภาษี ร้อยละ",rate);
let tax: number = yr_income * rate/100;
console.log("ภาษีที่ต้องชำระ %d",tax);

