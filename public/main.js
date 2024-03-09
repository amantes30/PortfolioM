
document.addEventListener("DOMContentLoaded", ()=>{
    console.log("yo")
    // const observer = new IntersectionObserver((entries) =>{
    //     entries.forEach(entry =>{
    //         console.log(entry)
    //         if(entry.isIntersecting){
    //             entry.target.classList.remove("hidden")
    //         }
    //         else{
    //             entry.target.classList.add("hidden")
    //         }
    //     })
    // })
    // const hiddenElements = document.querySelectorAll('.hidden');
    // hiddenElements.forEach((el)=>observer.observe(el));

    const config = {
        root: null, // Sets the framing element to the viewport
        rootMargin: "0px",
        threshold: 0.5
      },
      
      observer = new IntersectionObserver((entries) => entries
        .forEach(({ target: { classList },intersectionRatio }) => {
            console.log("ehy")
            if(intersectionRatio >= 0.5){
                classList.remove("hidden")
            }
        }), config);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el)=>{observer.observe(el)})
    
    
})
