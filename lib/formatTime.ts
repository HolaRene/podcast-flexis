export const formatTime = (segundos:number)=>{
    const minutos = Math.floor(segundos/ 60)
    const remainindSegundos = Math.floor(segundos %60)
    return `${minutos}:${remainindSegundos <10 ? "0" : ""}${remainindSegundos}`
}