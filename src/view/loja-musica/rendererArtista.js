const formCreate = document.getElementById('form-create')
const formUpdate = document.getElementById('form-update')
const divArtistas = document.getElementById('div-artistas')
const listar = document.getElementById('listar')
const formDelete = document.getElementById('form-delete')


if (formCreate) {
    formCreate.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputNome = formCreate.querySelector('[name="nome"]')
        await window.lojaMusica.artista.criar(inputNome.value)
        
        divArtistas.innerHTML = ''

        let artistas  = await window.lojaMusica.artista.listar()
        
        for (let i = 0; i < artistas.length; i++) {divArtistas.innerHTML = 'Id: '+ artistas[i].artista_id + ' Nome: ' + artistas[i].nome + '<br>' + divArtistas.innerHTML}

        }
    )
}

if (formUpdate) {
    formUpdate.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputId = formUpdate.querySelector('[name="id"]')
        inputNovoNome = formUpdate.querySelector('[name="novoNome"]')

        await window.lojaMusica.artista.editar(inputId.value, inputNovoNome.value)

        divArtistas.innerHTML = ''
        
        let artistas  = await window.lojaMusica.artista.listar()
        
        for (let i = 0; i < artistas.length; i++) {divArtistas.innerHTML = 'Id: '+ artistas[i].artista_id + ' Nome: ' + artistas[i].nome + '<br>' + divArtistas.innerHTML}

        }
    )
}

if (formDelete) {
    formDelete.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputId = formDelete.querySelector('[name="id"]')

        await window.lojaMusica.artista.excluir(inputId.value)
        
        divArtistas.innerHTML = ''

        let artistas  = await window.lojaMusica.artista.listar()
        
        for (let i = 0; i < artistas.length; i++) {divArtistas.innerHTML = 'Id: '+ artistas[i].artista_id + ' Nome: ' + artistas[i].nome + '<br>' + divArtistas.innerHTML}

        }
    )
}

listar.addEventListener('click', async () => {
    
    divArtistas.innerHTML = ''
    
    let artistas = await window.lojaMusica.artista.listar()
   
    console.log(artistas)

    for (let i = 0; i < artistas.length; i++) {divArtistas.innerHTML = 'Id: '+ artistas[i].artista_id + ' Nome: ' + artistas[i].nome + '<br>' + divArtistas.innerHTML}

    }
)