let count = 0;

document.getElementById('btn').addEventListener('click', function() {
    count++;

    let newDiv = document.createElement('div');
    newDiv.classList.add('new-div');
    newDiv.textContent = count;

    // змінюємо 3 css властивості
    newDiv.style.backgroundColor = 'lightblue';
    newDiv.style.border = '2px solid steelblue';
    newDiv.style.borderRadius = '8px';

    document.querySelector('.container').appendChild(newDiv);
});
