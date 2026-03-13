const formCreate = document.getElementById('form-create')
const formUpdate = document.getElementById('form-update')
const divMusicas = document.getElementById('div-musicas')
const listar = document.getElementById('listar')
const formDelete = document.getElementById('form-delete')


if (formCreate) {
    formCreate.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputNome = formCreate.querySelector('[name="nome"]')
        inputDuracao = formCreate.querySelector('[name="duracao"]')
        inputDataLancamento = formCreate.querySelector('[name="dataLancamento"]')
        inputEstilo = formCreate.querySelector('[name="estilo"]')

        await window.lojaMusica.musica.criar(inputNome.value, inputDuracao.value, inputDataLancamento.value, inputEstilo.value)
        
        location.assign('vinculos.html')

        }
    )
}

if (formUpdate) {
    formUpdate.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputId = formUpdate.querySelector('[name="id"]')
        inputNovoNome = formUpdate.querySelector('[name="novoNome"]')
        inputNovaDuracao = formUpdate.querySelector('[name="novaDuracao"]')
        inputDataLancamento = formUpdate.querySelector('[name="dataLancamento"]')
        inputNovoEstilo = formUpdate.querySelector('[name="novoEstilo"]')

        await window.lojaMusica.musica.editar(inputId.value, inputNovoNome.value, inputNovaDuracao.value, inputDataLancamento.value, inputNovoEstilo.value)

        divMusicas.innerHTML = ''
        
        let musicas  = await window.lojaMusica.musica.listar() 

        for (let i = 0; i < musicas.length; i++) 
            {divMusicas.innerHTML = 'Id: '+ musicas[i].musica_id + ' Nome: ' + musicas[i].nome_musica + ' Duração: ' + musicas[i].duracao + ' Data de Lançamento: ' + musicas[i].data_lancamento + ' Estilo: ' + musicas[i].nome_estilo + '<br>' + divMusicas.innerHTML}
        }
    )
}

if (formDelete) {
    formDelete.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputId = formDelete.querySelector('[name="id"]')

        await window.lojaMusica.musica.excluir(inputId.value)
        
        divMusicas.innerHTML = ''

        let musicas  = await window.lojaMusica.musica.listar()

        for (let i = 0; i < musicas.length; i++) {divMusicas.innerHTML = 'Id: '+ musicas[i].musica_id + ' Nome: ' + musicas[i].nome_musica + ' Duração: ' + musicas[i].duracao + ' Data de Lançamento: ' + musicas[i].data_lancamento + ' Estilo: ' + musicas[i].nome_estilo + '<br>' + divMusicas.innerHTML}

        }
    )
}

listar.addEventListener('click', async () => {
    
    divMusicas.innerHTML = ''
    
    let musicas = await window.lojaMusica.musica.listar()
   
    console.log(musicas)

    for (let i = 0; i < musicas.length; i++) {divMusicas.innerHTML = 'Id: '+ musicas[i].musica_id + ' Nome: ' + musicas[i].nome_musica + ' Duração: ' + musicas[i].duracao + ' Data de Lançamento: ' + musicas[i].data_lancamento + ' Estilo: ' + musicas[i].nome_estilo + '<br>' + divMusicas.innerHTML}
    }
)