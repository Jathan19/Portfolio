var form = document.getElementById("contactForm");

form.addEventListener("submit", function(event){
  event.preventDefault();

  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var phone = document.getElementById("phone").value;
  var subject = document.getElementById("subject").value;
  var message = document.getElementById("message").value;

  // clear previous errors
  document.getElementById("errorName").innerHTML = "";
  document.getElementById("errorEmail").innerHTML = "";
  document.getElementById("errorPhone").innerHTML = "";
  document.getElementById("errorSubject").innerHTML = "";
  document.getElementById("errorMessage").innerHTML = "";

  var valid = true;

  // NAME
  if(name == ""){
    document.getElementById("errorName").innerHTML = "Name is required";
    valid = false;
  }

  // EMAIL
  if(email == ""){
    document.getElementById("errorEmail").innerHTML = "Email is required";
    valid = false;
  } else if(email.indexOf("@") === -1){
    document.getElementById("errorEmail").innerHTML = "Email must contain @";
    valid = false;
  }

  // PHONE
  if(isNaN(phone)){
document.getElementById("errorPhone").innerHTML = "Phone must contain numbers only";
valid = false;
}
else if(phone.length != 11 && phone.length != 13){
document.getElementById("errorPhone").innerHTML = "Phone must be 11 or 13 digits";
valid = false;
}
  


  // SUBJECT
  if(subject == ""){
    document.getElementById("errorSubject").innerHTML = "Subject is required";
    valid = false;
  } else if(subject.length > 100){
    document.getElementById("errorSubject").innerHTML = "Subject must not exceed 100 characters";
    valid = false;
  }

  // MESSAGE
  if(message == ""){
    document.getElementById("errorMessage").innerHTML = "Message is required";
    valid = false;
  } else if(message.length > 1024){
    document.getElementById("errorMessage").innerHTML = "Message must not exceed 1024 characters";
    valid = false;
  }

  if(valid){
    alert("Form Submitted Successfully!");
    form.reset();
  }
});
