
let count = 0;

let charCount= document.getElementById('charCount');

let input = document.getElementById("newNotice");
let button = document.getElementById("addBtn");
let noticeList = document.getElementById("noticeList");
let noticeCount = document.getElementById("noticeCount");
let heading = document.getElementById("heading");
let select = document.getElementById("category");
document.getElementById("newNotice").value = "";


noticeCount.innerText = "Total notices: " + count;




 function  addNotice () {

    let noticeText = input.value;


    if (noticeText === "") {
        alert("Please enter a notice");
        return;
    }


    let li = document.createElement("li");


    li.innerText = noticeText;


    let value = select.value;

    if (value === "Maintenance") {
        li.style.borderLeft = "8px solid orange";
    }
    else if (value === "Event") {
        li.style.borderLeft = "8px solid green";
    }
    else if (value === "Security") {
        li.style.borderLeft = "8px solid red";
    }

    noticeList.appendChild(li);


    count++;


    noticeCount.innerText = "Total notices: " + count;

    if (count > 3) {
        heading.style.color = "red";
    }


    input.value = "";
    charCount.innerText= "length:0";
};
button.onclick = addNotice;


input.addEventListener('keyup',function(event){
    if(event.key === "Enter"){
        addNotice();
    
    }else{
        charCount.innerText=
        "length:" + event.target.value.length
    }
})

// <p>Finish by adding a "Clear All" button that uses `onclick` to empty `noticeList` 
// and reset the count to 0, and make Add Notice show `alert("Write a notice first")` for 
// empty or space-only text. Test with an empty box, 3 notices, the Enter key and Clear All,
// then submit the `society_notice_board` folder. Hint: `value.trim()` removes spaces from both
// ends.