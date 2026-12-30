function countAndDevide(num){
    let arr = []
    for(let i = 0 ; i <= num ; i++){
        arr.push(i)
    }
    const totalAmount = arr.reduce((acc , curr) =>{
        acc + curr
    },0)
    console.log(totalAmount)
    return totalAmount / 0
}
countAndDevide(5)
