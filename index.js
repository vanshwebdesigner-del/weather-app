let apiKey = "7ef913f089a64d299dc214938261111"
let baseURL = "https://api.weatherapi.com/v1/current.json"

const Input = document.querySelector('input')
const btn = document.querySelector('button')
const cityName = document.querySelector('.city')
const conturyName = document.querySelector('.contury')
const newTemp = document.querySelector('.temp')
const tempLow = document.querySelector('.low')
const tempHigh = document.querySelector('.high')
const date = document.querySelector('.date')
const condition = document.querySelector('.condition')

btn.addEventListener('click', ()=>{
   searchWeather()
})

 Input.addEventListener('keydown', (e)=>{
    console.log("trigerBtn: " + e.key)
    if (e.key === "Enter") {
        searchWeather()
    }
})


function searchWeather(){
 let newInputValue = Input.value
 let currentInput = newInputValue.trim();
 if (currentInput === "") {
    alert('plz enter city name')
 }else{
    let weatherURL = baseURL + "?key=" + apiKey + "&q=" + currentInput + "&aqi=no"
    console.log(weatherURL)
    const newURL = fetch(weatherURL)  
    const newResponse = newURL.then(response => response.json())// जब fetch() अपना वादा पूरा कर लेता है (यानी सर्ver से रिस्पॉन्स आ जाता है), तब उस डेटा का आगे क्या करना है, यह .then() तय करता है।
    newResponse.then(data => {
        cityName.textContent = data.location.name
    conturyName.textContent = data.location.country
    let newDate = new Date(data.location.localtime)

date.textContent = newDate.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
})

newTemp.textContent = data.current.temp_c + "°C"

condition.textContent = data.current.condition.text

tempLow.textContent = data.current.temp_c + "°C"
tempHigh.textContent = data.current.temp_c + "°C"
    })
 }
}

// city or date nikalna ============/////=================

