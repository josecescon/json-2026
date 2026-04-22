function fatos(){
    fetch('dados.json')
    .then(response => response.json())
    .then(dadinhos =>{
        document.getElementById('aura').innerText =
        dadinhos.nome + dadinhos.idade + dadinhos.cidade;
    })
}