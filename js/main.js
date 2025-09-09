
function dolleg (){
var dollar = document.getElementById('dollar').value ; 
var result = document.getElementById('result'); 


if(dollar==""){
    result.innerHTML = "يجب ان يكون هناك قيمة";
    return false ;
}else if(isNaN(dollar)){
    result.innerHTML= 'يجب ان تكون القيمة المدخلة من نوع رقم' ; 
    return false ;
}else if(dollar==0){
    result.innerHTML= 'يجب ان تكون القيمة المدخلة اكبر من صفر' ;
    return false ;
}else if(dollar<0){
    result.innerHTML= 'يجب أن تكون القيمة المدخلة موجبة'  ; 
    return false ;
}else{
    result.innerHTML= ' قيمة المبلغ المدخل بالجنيه المصري :' + ' ' + dollar * 48 ; 
    return false;
}



}