const memoize = (fn)=>{
    let cache = {}
    return function (arg){
        console.log(cache[arg])
        if (cache[arg]!==undefined){
            console.log("cache")
            return cache[arg]
        }
        const result = fn(arg)
        cache[arg]=result
        console.log(result)
        console.log(cache,"khgjk")
        return result
    }
}

function x2(arg){
    return arg*2
}

const f1= memoize(x2)
f1(2)
f1(2)
f1(2)
f1(2)
f1(2)
console.log("asfdf")

