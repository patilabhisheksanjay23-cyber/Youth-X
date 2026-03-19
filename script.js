function generate(){

let hours=document.getElementById("hours").value
let subjects=document.getElementById("subjects").value.split(",")
let focus=document.getElementById("capacity").value

let result=document.getElementById("result")

let table="<table><tr><th>Subject</th><th>Study Time</th></tr>"

subjects.forEach(s=>{

table+=`<tr>
<td>${s}</td>
<td>${focus} minutes</td>
</tr>`

})

table+="</table>"

result.innerHTML=table

}

document.getElementById("mode").addEventListener("change",function(){

document.body.classList.toggle("light")

})