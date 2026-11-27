listarCategorias() 
BuscarCategoriaPorId(req.params.id) 
validarCategoria(req.body)
criarCategoria(req.body)
deletarCategoria(req.params.id)

module.exports = {
  listar,
  buscarPorId,
  criar,
  deletar,
};