class Exam {
    constructor( weights,answers){
        this.weights = weights
        this.answers = answers
        this.stdexams = []
        this.results = []
    }

    add(awr){
        this.stdexams.push(awr)
        let nota = 0
        for(let i = 0; i < this.answers.length; i++) {
            if(this.answers[i] === awr[i]){
                nota += this.weights[i]
            }
        }
        this.results.push(nota)
    }

    avg(){
        let soma = this.results.reduce((acumulator, currentvalue) => acumulator + currentvalue,0)
        return soma/this.results.length
    }

    min(qtd){
       const sorted_list =  this.results.sort(function(a,b){
          return  a - b;
        })
        return sorted_list.slice(0,qtd)
    }

    max(qtd){
       const sorted_list =  this.results.sort(function(a,b){
          return  b - a;
        })
        return sorted_list.slice(0,qtd)
    }

    lt(num){
        let lesser_list = []
        this.results.forEach((result) => {
            if(result < num){
                lesser_list.push(result)
            }
        })
        return lesser_list
    }

    
    gt(num){
        let greater_list = []
        this.results.forEach((result) => {
            if(result > num){
                greater_list.push(result)
            }
        })
        return greater_list
}}

const pw2 = new Exam([2,4,4],['a','d','b']);
pw2.add(['b','b','b'])
pw2.add(['a','d','b'])
pw2.add(['c','b','a'])
pw2.add(['a','a','a'])
console.log(pw2.avg())
console.log(pw2.min(2))
console.log(pw2.max(2))
console.log(pw2.lt(5))
console.log(pw2.gt(5))