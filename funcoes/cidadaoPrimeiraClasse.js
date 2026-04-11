// Função em JS é Frist-Class Object (Citizens)
// Higter-order function

// Criar uma função literal
function fun1() {}

// armazenar uma função em uma variável
const fun2 = function () {}

// Armazenar função dentro de um array
const array = [function (a , b) { return a + b}, fun1, fun2]
console.log(array[0](3,5))

// Armazenar em um atributo de um objeto
const obj = {}
obj.falar = function() { return 'Opa!' }
console.log(obj.falar())

// Passar função como parametro
function run(fun) {
    fun()
}
run(function() { console.log('Executando...') })

// Uma função pode retornar/conter uma função
function somar(a, b) {
    return function(c) {
        console.log(a + b + c)
    }
}
somar(2,3)(4)
const cincoMais = somar(2,3)
cincoMais(4)