let isVisible = true;

document.getElementById('btn').addEventListener('click', function() {
    let boxes = document.querySelectorAll('.box');

    if (isVisible) {
        boxes.forEach(function(box) {
            box.style.display = 'none';
        });
        isVisible = false;
    } else {
        boxes.forEach(function(box) {
            box.style.display = 'flex';
        });
        isVisible = true;
    }
});
