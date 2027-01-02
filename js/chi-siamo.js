const lineHandPaths = document.querySelectorAll('.line-hand-path');

function clamp01(value) {
    return Math.max(0, Math.min(1, value));
}


function animateLineHandPaths(path) { 
    const vh = window.innerHeight;

    const boundingRect = path.getBoundingClientRect();

    const start = vh * 0.9;
    const height = vh * 0.3;

    const progress = clamp01((start - boundingRect.top) / height);

    path.style.strokeDashoffset = path.getTotalLength() * (1 - progress);



}

lineHandPaths.forEach((path) => {
    const length = path.getTotalLength();
    console.log(typeof(length));
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;
    
    

});

window.addEventListener('scroll', () => {

    lineHandPaths.forEach((path) => {
        animateLineHandPaths(path);
    });

})
