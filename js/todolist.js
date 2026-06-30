function agregarTarea() {
    const input = document.getElementById('tarea');
    const texto = input.value.trim();
    if (texto === '') return;

    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.innerHTML = `
    <span onclick="this.classList.toggle('text-decoration-line-through')" style="cursor:pointer;">${texto}</span>
    <button class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">X</button>
  `;

    document.getElementById('lista').appendChild(li);
    input.value = '';
    input.focus();
}

document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('tarea').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') agregarTarea();
    });
});