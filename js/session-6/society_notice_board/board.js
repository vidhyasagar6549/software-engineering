

let str = `<span> Green Valley Society. </span>`
let sta = `Updated: 12 Nov`
let heading = document.getElementById("boardTitle")
heading.innerHTML = str
document.getElementById("boardDate").innerHTML = sta

let element = document.querySelector("li.urgent")

element.style.color = "red" 
element.style.fontWeight = "bold"
element.style.backgroundColor = "lightyellow"

let text = document.getElementById("newNotice").value
noticeList.innerHTML+="<li>"+ text + "</li>"


let count = 3
    count = count + 1;
    let inner = `Total notice : ${count}`;
let notices = document.getElementById("noticeCount")
notices.innerHTML = inner
if(count > 3){
    heading.style.color="red"
}