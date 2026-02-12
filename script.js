
let CityName = document.querySelector('.city')
let Day = document.querySelector('.date')
let Temprature = document.querySelector('.temp')
let Condition = document.querySelector('.condition')
let img = document.querySelector('.imgg')
let card1 = document.querySelector('.card1')
let card2 = document.querySelector('.card2')
let card3 = document.querySelector('.card3')
let card4 = document.querySelector('.card4')
let search = document.querySelector('.search')
let form = document.querySelector('.form')
let video = document.querySelector('#bgVideo')
let InCode
let Incity;
let InTemp;
let InHumidity;
let InwindSpeed;
let InPressure;
let InVisibilityKM;
let Incondition;
let InconditionIcon;

async function API(city) {
    let url = `https://api.weatherapi.com/v1/current.json?key=80c97abc94f34e3481a64208262901&q=${city},india&aqi=no`
    try {
        let Data = await fetch(url)
        let JsonData = await Data.json();
        return JsonData;
    } catch (error) {
        console.log(`bhai Network Error hai ${error}`);
    }
}

async function DATA() {
    let Obj = await API(city)

    Incity = Obj.location.name;
    InTemp = Obj.current.temp_c;
    InHumidity = Obj.current.humidity;
    InwindSpeed = Obj.current.wind_kph
    InPressure = Obj.current.pressure_mb;
    InVisibilityKM = Obj.current.vis_km;
    Incondition = Obj.current.condition.text;
    InconditionIcon = Obj.current.condition.icon;
    InCode = Obj.current.condition.code;
    
    return {
        Incity, InTemp, InHumidity, InwindSpeed, InPressure, InVisibilityKM
        , Incondition, InconditionIcon,InCode
    }

}
function Time() {
    let date = new Date()
    LocalDate = date.toDateString()
    return LocalDate;

}
/// DOM Part Start Here;;;;
Day.innerText = Time()

form.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (search.value !== '') {
        city = search.value.trim();
        if (!/^[a-zA-Z\s]+$/.test(city)) {
            alert("Only letters allowed");
            search.value = null;
            return
        }
        console.log(city);
        let link = await API(city)
        console.log(link);
        
        let CurrentData = await DATA()

        CityName.innerText = CurrentData.Incity;
        Temprature.innerText = CurrentData.InTemp +'°C';
        Condition.innerText = CurrentData.Incondition;
        img.src = CurrentData.InconditionIcon;
        card1.innerText = CurrentData.InHumidity +"%";
        card2.innerText = CurrentData.InwindSpeed +" km/h";
        card3.innerText = CurrentData.InPressure +" hPa";
        card4.innerText = CurrentData.InVisibilityKM;
        BackgroundThem()
    } else {
        search.placeholder = 'Enter Value'
        alert('Empty Value')
    }

})

async function BackgroundThem() {
    let Content = await DATA()
    console.log(Content);
    
   let code =  Content.InCode;   
   

// ☀️ Clear
if (code === 1000) {
    video.src = "content/clearSky.mp4";
}

// ⛅ Partly Cloudy
else if (code === 1003 || code === 1006 || code === 1009) {
    video.src = "content/cloudy.mp4";
}
//  Mist / Fog
else if (code === 1030 || code === 1135 || code === 1147) {
    video.src = "content/mist.mp4";
}
//  Moderate / Heavy Rain
else if (
    code === 1186 || code === 1189 ||
    code === 1192 || code === 1195 ||
    code === 1240 || code === 1243 ||
    code === 1246
) {
    video.src = "content/rain.mp4";
}

//  Thunderstorm
else if (
    code === 1087 || code === 1273 ||
    code === 1276 || code === 1279 ||
    code === 1282
) {
    video.src = "content/thunderStorm.mp4";
}

//  Snow
else if (
    code === 1066 || code === 1114 || code === 1117 ||
    code === 1210 || code === 1213 || code === 1216 ||
    code === 1219 || code === 1222 || code === 1225 ||
    code === 1255 || code === 1258
) {
    video.src = "content/snow.mp4";
}

//  Sleet / Ice Pellets
else if (
    code === 1069 || code === 1072 ||
    code === 1168 || code === 1171 ||
    code === 1198 || code === 1201 ||
    code === 1204 || code === 1207 ||
    code === 1237 || code === 1249 ||
    code === 1252 || code === 1261 ||
    code === 1264
) {
    video.src = "content/snow.mp4";
}

// 🌩 Default fallback
else {
    video.src = "content/default.mp4";
}

}

