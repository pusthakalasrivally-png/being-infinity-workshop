const users = [
    {
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "name": "Jane Smith",
        "gender": "Female",
        "image": "jane.png"
    }
]
var curId=0;
function toggleUser() {
    if(curId==0){
        curId=1;
    }
   else {curId=0;}
const userImage = document.getElementById("user-Image");
userImage.src=users[curId].image;
const userName = document.getElementById("user-Name");
userName.innerText = users[curId].name;
const userGender = document.getElementById("user-Gender");
userGender.innerText = users[curId].gender;

}
    
function randomUser() {
    fetch("https://randomuser.me/api/")
     .then(function(res){
        return res.json();
     })
     .then(function(data){
        const userImage = document.getElementById("user-Image");
        userImage.src=data.results[0].picture.medium;
        const userName = document.getElementById("user-Name");
        userName.innerText = data.results[0].name.first + " " + data.results[0].name.last;
        const userGender = document.getElementById("user-Gender");
        userGender.innerText = data.results[0].gender;
     })
     
    }