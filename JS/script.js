/*
function checkValidation(br, co) {
    if (br == null || br == "") {
        console.log(br)
        console.log("Invalid break number")
        return false
    }
    if (co == null || co == "") {
        console.log(co)
        console.log("Invalid continue number")
        return false
    } else { return true }
}

function looping(startNum, endNum, breakNum, contNum) {
    if (breakNum <= endNum && contNum <= endNum) {
        for (var i = startNum; i <= endNum; i++) {
            if (i == contNum) continue
            if (i == breakNum) break
            console.log(i)
        }
    }
    if (contNum > endNum) {
        console.log("Invalid continue number is greater than end number")
    }
    if (breakNum > endNum) {
        console.log("Invalid break number is greater than end number")
    }

}
var start = prompt("enter the start number of loop")
var end = prompt("enter the start number of loop")
var bre = prompt("enter the start number of loop")
var cont = prompt("enter the start number of loop")
var ch = checkValidation(bre, cont)
console.log(ch)
if (ch == true) {
    looping(parseInt(start), parseInt(end), parseInt(bre), parseInt(cont))
}
*/
/*
var List =["Java Script", "HTML", "Bootstrap"]
List.forEach(
    (item , i , arr)=>{
       console.log(item)
    }
)

var course = prompt("enter the course you want:")
var check= List.includes(course)
if (check==true)
   { console.log("yes we have it")}
else 
{
    List.push(course)
}
List.forEach(
    (item , i , arr)=>{
       console.log(item)
    }
)
*/
var List = []

// enter the information of user
function numberOfUsers(number) {
    for (var i = 0; i < number; i++) {
        var namePr = prompt("enter the name of user " + `${i + 1}`)
        var IDPr = prompt("enter the ID of user " + `${i + 1}`)
        var balancePr = prompt(`enter the balance of user ${i + 1}`)
        addUser(namePr, IDPr, balancePr)
    }
}
// add user function
function addUser(nameOb, IDOb, balanceOb) {
    newUser = {
        name: nameOb,
        ID: IDOb,
        balance: balanceOb
    }
    List.push(newUser)
}
//Edit User Balance by Id
function editUSer(idob, balanceob) {
    var x = List.findIndex(item => item.ID === idob)
    console.log(x)
    List[x].balance = balanceob
}

//delete USer
function deleteUser(IDOB)
{
        var x = List.findIndex(item => item.ID === IDOB)
         console.log(x)
         List.splice(x,1)
}
//print function
function print() {
    console.table(List)

}

var x = prompt("Enter number of Users you want to add:")
numberOfUsers(x)
print()

for (;;){
    var check = prompt("choose 1-Edit USer 2- Delete 3-Nothing")

if (check == 1){
    var idp = prompt("Enter the ID you want to change: ")
    var balanceP = prompt("Enter the new balance:")
    editUSer(idp, balanceP)
    print()
}
else if (check == 2)  
{   
var x= prompt("Enter the ID of user you want to delete: ")
  deleteUser(x)
  print()
}
else {
    break
}
}

















































