
window.onload = () => {
    
    const AdditemBtn = document.querySelector("#additembtn");
    const wrapper = document.querySelector(".wrapper");
    const form = document.querySelector("#addcontentform");
    const cancelAddBtn = document.querySelector("#canceladdbtn");
    const items = document.querySelectorAll(".item");
    const closeItemBtn = document.querySelectorAll(".closeitembtn");
    //initializeListeners();
    function AddItem() {
        const item = document.createElement('div');
        item.classList.add('item');
        wrapper.insertBefore(item, AdditemBtn)
    }

    const Me = {
        firstname: "Amanuel",
        lastname: "Demissie",
        nickname: "Aman",
        age: 24,
        skills: [
            {
                name: "HTML and css",
                description: "just some example descrition"
            }
        ],
        experience: [
            {
                title: "HTML and css",
                description: "just some example descrition"
            }
        ],
        Projects: [
            {
                title: "HTML and css",
                description: "just some example descrition",
                url: "omstudio.me"
            }
        ],
        aboutMe: "blah blah blah",
        contactInformation: {
            phone: "1234",
            email: "amantes30@yahoo.com",
            facebook: "",
            twitter: "",
            youtube: ""
        }
    }
    //#region 
function initializeListeners() {
  
    AdditemBtn.addEventListener('click', () => {
        form.classList.add("on")
    });
    cancelAddBtn.addEventListener("click", (e) => {
        e.preventDefault()
        form.classList.remove("on")
        AdditemBtn.classList.remove('opened')
    })
}

const bkgVideo = document.querySelector("#bg-video");
const url = "logo.mp4"
const setVideo = async (url) => {
    await bkgVideo.setAttribute("src", url)
}
setVideo(url)

function detectBad(){
    const threshold = 160;

    let widthThreshold = window.outerWidth - window.innerWidth >threshold;
    let heightThreshold = window.outerHeight - window.innerHeight > threshold;
    if (widthThreshold || heightThreshold){
        window.location.href = "https://www.google.com"
        alert("Stop it!")
    }
}
//#endregion
}







