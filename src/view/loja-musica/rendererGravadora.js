const formCreate = document.getElementById('form-create')
const formUpdate = document.getElementById('form-update')
const divGravadoras = document.getElementById('div-gravadoras')
const listar = document.getElementById('listar')
const formDelete = document.getElementById('form-delete')


if (formCreate) {
    formCreate.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputNome = formCreate.querySelector('[name="nome"]')
        await window.lojaMusica.gravadora.criar(inputNome.value)
        
        divGravadoras.innerHTML = ''

        let gravadoras  = await window.lojaMusica.gravadora.listar()
        
        for (let i = 0; i < gravadoras.length; i++) {divGravadoras.innerHTML = 'Id: '+ gravadoras[i].gravadora_id + ' Nome: ' + gravadoras[i].nome + '<br>' + divGravadoras.innerHTML}

        }
    )
}

if (formUpdate) {
    formUpdate.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputId = formUpdate.querySelector('[name="id"]')
        inputNovoNome = formUpdate.querySelector('[name="novoNome"]')

        await window.lojaMusica.gravadora.editar(inputId.value, inputNovoNome.value)

        divGravadoras.innerHTML = ''
        
        let gravadoras  = await window.lojaMusica.gravadora.listar()
        
        for (let i = 0; i < gravadoras.length; i++) {divGravadoras.innerHTML = 'Id: '+ gravadoras[i].gravadora_id + ' Nome: ' + gravadoras[i].nome + '<br>' + divGravadoras.innerHTML}

        }
    )
}

if (formDelete) {
    formDelete.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputId = formDelete.querySelector('[name="id"]')

        await window.lojaMusica.gravadora.excluir(inputId.value)
        
        divGravadoras.innerHTML = ''

        let gravadoras  = await window.lojaMusica.gravadora.listar()
        
        for (let i = 0; i < gravadoras.length; i++) {divGravadoras.innerHTML = 'Id: '+ gravadoras[i].gravadora_id + ' Nome: ' + gravadoras[i].nome + '<br>' + divGravadoras.innerHTML}

        }
    )
}

listar.addEventListener('click', async () => {
    
    divGravadoras.innerHTML = ''

    let gravadoras = await window.lojaMusica.gravadora.listar()

    console.log(gravadoras)
   
    for (let i = 0; i < gravadoras.length; i++) {divGravadoras.innerHTML = 'Id: '+ gravadoras[i].gravadora_id + ' Nome: ' + gravadoras[i].nome + '<br>' + divGravadoras.innerHTML}
    
    }
)
