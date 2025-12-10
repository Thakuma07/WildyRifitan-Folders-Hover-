const folders = document.querySelectorAll(".folder");
const folderWrappers = document.querySelectorAll(".folder-wrapper");

let isMobile = window.innerWidth < 1000;

function setInitialPositions() {
    gsap.set(folderWrappers, { y: isMobile ? 0 : 25 });
}

folders.forEach((folder, index) => {
    const previewImages = folder.querySelectorAll(".folder-preview-img");

    folder.addEventListener("mouseenter", () => {
        if (isMobile) return;

        folders.forEach((sibling) => {
            if (sibling !== folder) {
                sibling.classList.add("disabled");
            }
        });

        gsap.to(folderWrappers[index], {
            y: 0,
            duration: 0.25,
            ease: "back.out(1.7)",
        });

        previewImages.forEach((image, imgIndex) => {
            let rotation;

            if (imgIndex === 0) {
                rotation = gsap.utils.random(-20, -10);
            } else if (imgIndex === 1) {
                rotation = gsap.utils.random(-10, 10);
            } else {
                rotation = gsap.utils.random(10, 20);
            }

            gsap.to(image, {
                y: "-100%",
                rotation: rotation,
                duration: 0.25,
                ease: "back.out(1.7)",
                delay: imgIndex * 0.025,
            });
        });
    });

    folder.addEventListener("mouseleave", () => {
        if (isMobile) return;

        folders.forEach((sibling) => {
            sibling.classList.remove("disabled");
        });

        gsap.to(folderWrappers[index], {
            y: 25,
            duration: 0.25,
            ease: "back.out(1.7)",
        });

        previewImages.forEach((image, imgIndex) => {
            gsap.to(image, {
                y: "0%",
                rotation: 0,
                duration: 0.25,
                ease: "back.out(1.7)",
                delay: imgIndex * 0.05,
            });
        });
    });
});

window.addEventListener("resize", () => {
    const currentBreakpoint = window.innerWidth < 1000;

    if (currentBreakpoint !== isMobile) {
        isMobile = currentBreakpoint;
        setInitialPositions();

        folders.forEach((folder) => folder.classList.remove("disabled"));

        gsap.set(".folder-preview-img", { y: "0%", rotation: 0 });
    }
});

setInitialPositions();

(() => {
    const title = document.querySelector(".page-title");
    if (!title) return;

    const text = title.textContent;
    title.textContent = "";

    let index = 0;

    function typeWriter() {
        if (index < text.length) {
            title.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 65);
        }
    }

    window.addEventListener("load", () => {
        setTimeout(typeWriter, 400);
    });
})

();

window.addEventListener("load", () => {
    const folders = document.querySelectorAll(".folder");

    gsap.set(folders, {
        y: 80,
        opacity: 0,
        scale: 0.96,
        filter: "blur(6px)"
    });

    gsap.to(folders, {
        y: 0,
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 1,
        ease: "power3.out",
        stagger: {
            each: 0.1,
            from: "end"
        }
    });
});



