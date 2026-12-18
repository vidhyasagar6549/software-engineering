let addbtn = document.getElementById("addBtn")
addbtn.addEventListener("click", function () {
    let notice = document.getElementById("newNotice").value
    let li = document.createElement("li");
    li.innerHTML = notice;
    document.getElementById("noticeList").appendChild(li);
    let count= document.getElementById("noticeList").children.length
    document.getElementById("noticeCount").innerHTML =count;

    document.getElementById("newNotice").value = "";


});