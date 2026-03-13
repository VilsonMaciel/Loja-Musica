const formCreate = document.getElementById('form-create')
const formUpdate = document.getElementById('form-update')
const divDiscos = document.getElementById('div-discos')
const listar = document.getElementById('listar')
const formDelete = document.getElementById('form-delete')


if (formCreate) {
    formCreate.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputId = formCreate.querySelector('[name="id"]')
        inputNome = formCreate.querySelector('[name="nome"]')
        inputDataLancamento = formCreate.querySelector('[name="dataLancamento"]')
        inputGravadora = formCreate.querySelector('[name="gravadora"]')

        await window.lojaMusica.disco.criar(inputNome.value, inputDataLancamento.value, inputGravadora.value)
        
        divDiscos.innerHTML = ''

        let discos  = await window.lojaMusica.disco.listar()
        
        for (let i = 0; i < discos.length; i++) {
            divDiscos.innerHTML = 'Id: '+ discos[i].disco_id + ' Nome: ' + discos[i].nome + ' Data de Lançamento: ' + discos[i].data_lancamento + ' Gravadora: ' + discos[i].gravadora + '<br>' + divDiscos.innerHTML}

        }
    )
}

if (formUpdate) {
    formUpdate.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputId = formUpdate.querySelector('[name="id"]')
        inputNovoNome = formUpdate.querySelector('[name="novoNome"]')
        inputNovaDataLancamento = formUpdate.querySelector('[name="novaDataLancamento"]')
        inputNovaGravadora = formUpdate.querySelector('[name="novaGravadora"]')

        await window.lojaMusica.disco.editar(inputId.value, inputNovoNome.value, inputNovaDataLancamento.value, inputNovaGravadora.value)

        divDiscos.innerHTML = ''
        
        let discos  = await window.lojaMusica.disco.listar()
        
        for (let i = 0; i < discos.length; i++) {
            divDiscos.innerHTML = 'Id: '+ discos[i].disco_id + ' Nome: ' + discos[i].nome + ' Data de Lançamento: ' + discos[i].data_lancamento + ' Gravadora: ' + discos[i].gravadora + '<br>' + divDiscos.innerHTML
        }
        }
    )
}

if (formDelete) {
    formDelete.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputId = formDelete.querySelector('[name="id"]')

        await window.lojaMusica.disco.excluir(inputId.value)
        
        divDiscos.innerHTML = ''

        let discos  = await window.lojaMusica.disco.listar()
        
        for (let i = 0; i < discos.length; i++) {
            divDiscos.innerHTML = 'Id: '+ discos[i].disco_id + ' Nome: ' + discos[i].nome_disco + ' Data de Lançamento: ' + discos[i].data_lancamento + ' Gravadora: ' + discos[i].nome_gravadora + '<br>' + divDiscos.innerHTML
            }
        }
    )
}

listar.addEventListener('click', async () => {
    
    divDiscos.innerHTML = ''
    
    let discos = await window.lojaMusica.disco.listar()
   
    console.log(discos)

    for (let i = 0; i < discos.length; i++) {
        divDiscos.innerHTML = 'Id: '+ discos[i].disco_id + ' Nome: ' + discos[i].nome_disco + ' Data de Lançamento: ' + discos[i].data_lancamento + ' Gravadora: ' + discos[i].nome_gravadora + '<br>' + divDiscos.innerHTML
    }

    }
)