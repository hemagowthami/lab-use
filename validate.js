$(function(){
  $("#regForm").submit(function(e){
    e.preventDefault();
    let valid=true, f=$(this).find("input");
    $(".err").text("");

    if(!f.filter("[name=name]").val().trim()) {f.eq(0).next().text("Name required"); valid=false;}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.eq(1).val())) {f.eq(1).next().text("Invalid email"); valid=false;}
    if(!/^\d{10}$/.test(f.eq(2).val())) {f.eq(2).next().text("Phone must be 10 digits"); valid=false;}
    if(f.eq(3).val().length<6) {f.eq(3).next().text("Password must be ≥ 6 chars"); valid=false;}

    if(valid) alert("Form submitted successfully!");
  });
});