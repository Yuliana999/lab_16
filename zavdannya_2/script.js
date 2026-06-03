document.getElementById('btn').addEventListener('click', function() {
    let newText = prompt('Введіть новий текст:');

    if (newText != null && newText != '') {
        document.getElementById('textBlock').textContent = newText;
    }
});
