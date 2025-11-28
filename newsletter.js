document.addEventListener("DOMContentLoaded", () => {
    const benefitsItems = document.querySelectorAll(".benefits ul li");
    const previewCard = document.querySelector(".preview-card");

    benefitsItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
        }, index * 150);
    });

    if(previewCard){
        setTimeout(() => {
            previewCard.style.opacity = "1";
            previewCard.style.transform = "translateY(0)";
        }, 300);
    }
});

document.getElementById("subscribeForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you for subscribing! 🎉");
    this.reset();
});
