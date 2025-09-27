 var navLinks=document.getElementById("navLinks");

        function showMenu()  {
            navLinks.style.right="0";
        }
          function hideMenu()  {
            navLinks.style.right="-200px";
        }

document.getElementById("submit-btn").addEventListener("click",function()  {
    let commentInput = document.getElementById("comment");
    let commentText = commentInput.value.trim();

    if(commentText !=="") {
        let commentSection = document.getElementById("comment-section");

        //create a new comment div 
        let newComment= document.createElement("div");
        newComment.classList.add("comment");
        newComment.textContent = commentText;

        //add comment to section
commentSection.appendChild(newComment);
//clear input box
commentInput.value = "";
}
else {
    alert("Please wrtie something before submitting!!");
}


});