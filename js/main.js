var NameWeb = document.getElementById("website-name")
var url= document.getElementById("website-url")



var allweb 
if(localStorage.getItem("container")=== null){
    allweb=[]
}
else{
    allweb = JSON.parse(localStorage.getItem("container"))
    display()
}
function addWebsite(){

    if(validatName() == true && validaturl() == true){


           var website={
        name : NameWeb.value ,
        linkurl : url.value 

    }
     allweb.push(website)
    console.log (allweb) ;
    localStorage.setItem("container" , JSON.stringify(allweb))
   DeletInput()
    display()
    }

 
  
}
function DeletInput(){
    NameWeb.value = null
    url.value = null
}

function display(){
    var cartona = ''
    for (var i = 0 ; i<allweb.length ; i++ ){
        cartona+= `  <tr>
      <th>${i+1}</th>
      <td>${allweb[i].name}</td>
      <td><a href="${allweb[i].linkurl}" target="_blank" class="btn btn-primary">Visit</a></td>
      <td><button onclick="DeleteTheWeb()" class="btn btn-danger">Delete</button></td>
    </tr>`

    }
    document.getElementById("data").innerHTML = cartona
}

function DeleteTheWeb(index){
    allweb.splice(index,1)
        localStorage.setItem("container" , JSON.stringify(allweb))
 display()
    
}

function validatName(){
    var regex = /^[a-z]{4,8}$/
    var username = NameWeb.value
    if(regex.test(username)==true){
        console.log('match');
        NameWeb.classList.add("is-valid")
        NameWeb.classList.remove("is-invalid")

        return true
        
    }
    else{
        console.log('no match');
        NameWeb.classList.add("is-invalid")
        NameWeb.classList.remove("is-valid")

        return false
    }
}

function validaturl(){
    var redex = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/
    var userurl = url.value
    if(redex.test(userurl)==true){
        console.log("match");
        url.classList.add("is-valid")
        url.classList.remove("is-invalid")


        return true
    }
    else{
        console.log("no match");
        url.classList.add("is-invalid")
        url.classList.remove("is-valid")

        return false
    }
}
