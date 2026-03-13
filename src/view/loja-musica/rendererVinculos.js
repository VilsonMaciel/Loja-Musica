const formCreate = document.getElementById('form-create')

const divDiscos = document.getElementById('div-discos')
const divArtistas = document.getElementById('div-artistas')
const listarDiscos = document.getElementById('listarDisco')
const listarArtistas = document.getElementById('listarArtista')

if (formCreate) {formCreate.addEventListener('submit', async (event) => {
    event.preventDefault()

        inputDisco = formCreate.querySelector('[name="disco-id"]')
        inputInterprete = formCreate.querySelector('[name="interprete-id"]')
        inputCompositor = formCreate.querySelector('[name="compositor-id"]')

        await window.lojaMusica.vinculos.criar(inputDisco.value, inputInterprete.value, inputCompositor.value)

        location.assign('musica.html')

    })
}

listarDiscos.addEventListener('click', async () => {
    
    divDiscos.innerHTML = ''
    
    let discos = await window.lojaMusica.disco.listar()
   
    console.log(discos)

    for (let i = 0; i < discos.length; i++) {divDiscos.innerHTML = 'Id: '+ discos[i].musica_id + ' Nome: ' + discos[i].nome_musica + ' Duração: ' + discos[i].duracao + ' Data de Lançamento: ' + discos[i].data_lancamento + ' Estilo: ' + discos[i].nome_estilo + '<br>' + divDiscos.innerHTML}
    }
)

listarArtistas.addEventListener('click', async () => {
    
    divArtistas.innerHTML = ''
    
    let artistas = await window.lojaMusica.artista.listar()
   
    console.log(artistas)

    for (let i = 0; i < artistas.length; i++) {divArtistas.innerHTML = 'Id: '+ artistas[i].musica_id + ' Nome: ' + artistas[i].nome_musica + ' Duração: ' + artistas[i].duracao + ' Data de Lançamento: ' + artistas[i].data_lancamento + ' Estilo: ' + artistas[i].nome_estilo + '<br>' + divArtistas.innerHTML}
    }
)