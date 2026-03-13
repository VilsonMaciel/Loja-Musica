const formCreate = document.getElementById('form-create')
const formUpdate = document.getElementById('form-update')
const divEstilos = document.getElementById('div-estilos')
const listar = document.getElementById('listar')
const formDelete = document.getElementById('form-delete')


if (formCreate) {
    formCreate.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputDescricao = formCreate.querySelector('[name="descricao"]')
        await window.lojaMusica.estilo.criar(inputDescricao.value)
        
        divEstilos.innerHTML = ''

        let estilos  = await window.lojaMusica.estilo.listar()
        
        for (let i = 0; i < estilos.length; i++) {divEstilos.innerHTML = 'Id: '+ estilos[i].estilo_id + ' Descrição: ' + estilos[i].descricao + '<br>' + divEstilos.innerHTML}

        }
    )
}

if (formUpdate) {
    formUpdate.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputId = formUpdate.querySelector('[name="id"]')
        inputDescricao = formUpdate.querySelector('[name="novaDescricao"]')

        await window.lojaMusica.estilo.editar(inputId.value, inputDescricao.value)

        divEstilos.innerHTML = ''
        
        let estilos  = await window.lojaMusica.estilo.listar()
        
        for (let i = 0; i < estilos.length; i++) {divEstilos.innerHTML = 'Id: '+ estilos[i].estilo_id + ' Descrição: ' + estilos[i].descricao + '<br>' + divEstilos.innerHTML}
            
        }
    )
}

if (formDelete) {
    formDelete.addEventListener('submit', async (event) => {
        event.preventDefault()

        inputId = formDelete.querySelector('[name="id"]')

        await window.lojaMusica.estilo.excluir(inputId.value)
        
        divEstilos.innerHTML = ''

        let estilos  = await window.lojaMusica.estilo.listar()
        
        for (let i = 0; i < estilos.length; i++) {
            divEstilos.innerHTML = estilos[i].estilo_id + ' ' + estilos[i].descricao + '<br>' + divEstilos.innerHTML
            }
        }
    )
}

listar.addEventListener('click', async () => {
    
    divEstilos.innerHTML = ''
    
    let estilos = await window.lojaMusica.estilo.listar()

    console.log(estilos)
   
    for (let i = 0; i < estilos.length; i++) {divEstilos.innerHTML = 'Id: '+ estilos[i].estilo_id + ' Descrição: ' + estilos[i].descricao + '<br>' + divEstilos.innerHTML}
    
    }
)
