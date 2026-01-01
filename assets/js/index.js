// WRITE YOUR JS CODE HERE


// aside toggle btn
const toggleBtn = document.getElementById('sidebar-toggle')
const sidebar = document.getElementById('sidebar')
toggleBtn.addEventListener('click' , function(e){
   e.stopPropagation()
  sidebar.classList.toggle('sidebar-mobile')
 
}
)

document.body.addEventListener('click', function(e){
   if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) 
       sidebar.classList.add('sidebar-mobile')
})



// a-side(nav a) attribute: data-section == (section) attribute : data-section == section.id

// opening sections

const links = document.querySelectorAll('nav a')

const sections = document.querySelectorAll('section')

for (const link of links) {
    link.addEventListener('click', function(){

    const targetSectionId = link.getAttribute('data-section')
    const targetSection = document.querySelector(`#${targetSectionId}`)

     for (const section of sections) {
        section.classList.add('hidden')
     }
     for (const otherLinks of links) {
        otherLinks.classList.remove('bg-blue-500/10','text-blue-400')
        otherLinks.classList.add('text-slate-300')
     }
    targetSection.classList.remove('hidden')
    link.classList.remove('text-slate-300')
    link.classList.add('bg-blue-500/10','text-blue-400')

      sidebar.classList.add('sidebar-mobile')
    })
    
    
}


// data for section today-in-space

const apiKey = 'mdKqszjnom7D6SyusTFQTrFBQoyTR1bb4BH2C1dF'
const dateInput = document.getElementById('apod-date-input')
const loadBtn = document.getElementById('load-date-btn')
const todayBtn = document.getElementById('today-apod-btn')
const currentYear = new Date().getFullYear()
const currentMonth = new Date().getMonth() + 1
let currentDay = new Date().getDate()
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const apodDate = document.getElementById('apod-date')

if(currentDay<10){
    currentDay = `0${currentDay}`
}

const currentDate = `${currentYear}-${currentMonth}-${currentDay}`

function displayTheCurrentDate(){
 dateInput.nextElementSibling.textContent =`${months[currentMonth-1]} ${currentDay}, ${currentYear}`

}

displayTheCurrentDate()
// get daily data function (api)

 async function getDailyData(date = currentDate){
  let url = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`);
  let data = await url.json();
  displayTodayInSpace(data, date)
 
  
}


let selectedDate = ``

dateInput.addEventListener('change', function(e){
  var date =e.target.value;
  selectedDate = date

 this.nextElementSibling.textContent= displaySelectedDate(selectedDate)

})



getDailyData()

loadBtn.addEventListener('click', function(){
    getDailyData(selectedDate)
})

todayBtn.addEventListener('click', function(){
    getDailyData(currentDate)
    displayTheCurrentDate()
})

function displaySelectedDate(date){
  return ` ${months[new Date(date).getMonth()]} ${new Date(date).getDate()} ,${new Date(date).getFullYear()}`
}

// today's data section variables
const todayImg = document.getElementById('apod-image')
const todaytitle = document.getElementById('apod-title')
const apodDateDetail= document.getElementById('apod-date-detail')
const apodDesc = document.getElementById('apod-explanation')
const copyRight = document.getElementById('apod-copyright')
const apodDateInfo = document.getElementById('apod-date-info')
const mediaType = document.getElementById('apod-media-type')

function displayTodayInSpace(data,date){
    
    todayImg.src = data.hdurl
    todaytitle.textContent= data.title
    apodDate.textContent = `Astronomy Picture of the Day - ${displaySelectedDate(date)}`
    apodDateDetail.nextSibling.textContent =displaySelectedDate(date)
    apodDesc.textContent = data.explanation;
    copyRight.innerHTML = `&copy;${data.copyright}`
    apodDateInfo.innerHTML = displaySelectedDate(date)
    mediaType.innerHTML =data.media_type

}


//All planets Section

// planet items detail
const planetImg = document.getElementById('planet-detail-image')
const planetName = document.getElementById('planet-detail-name')
const planetDesc = document.getElementById('planet-detail-description')
const planetDestance = document.getElementById('planet-distance')
const planetRaduis = document.getElementById('planet-radius')
const planetMass = document.getElementById('planet-mass')
const planetDensity = document.getElementById('planet-density')
const planetOribitalPeriod = document.getElementById('planet-orbital-period')
const planetRotation = document.getElementById('planet-rotation')
const planetMoonNum = document.getElementById('planet-moons')
const planetGravity = document.getElementById('planet-gravity')

// discovery info:

const planetDiscoverer = document.getElementById('planet-discoverer')
const planetDiscoverDate = document.getElementById('planet-discovery-date')
const planetType = document.getElementById('planet-body-type')
const planetVolume = document.getElementById('planet-volume')

// planet facts

const planetFacts = document.getElementById('planet-facts').children

// Orbital Characteristics
const planetPerihelion = document.getElementById('planet-perihelion')
const planetAphelion = document.getElementById('planet-aphelion')
const planetEccentricity = document.getElementById('planet-eccentricity')
const planetInclination = document.getElementById('planet-inclination')
const planetAxialTilt = document.getElementById('planet-axial-tilt')
const planetTemp = document.getElementById('planet-temp')
const planetEscape = document.getElementById('planet-escape')



// each planet has attribute : data-planet-id == url data.id
const planetsElements = document.getElementById('planets-grid').children
for (const planet of planetsElements) {
    planet.addEventListener('click', function(){
        let planetId = planet.getAttribute('data-planet-id');
         getPlanetItem(planetId)
   })
    
} 



  let PlanetItem = ``
  let earthPlanet = {}

async function getPlanetItem(planetId){
  const url = await fetch(`https://solar-system-opendata-proxy.vercel.app/api/planets`)
  const planetsData = await url.json()
  for (const planet of planetsData.bodies) {
    if(planetId == planet.englishName.toLowerCase()){
        PlanetItem = planet  
        break;
    }

  }

  displayPlanet(PlanetItem);
}

function displayPlanet(planetItem){
    planetImg.src = planetItem.image
    planetName.innerHTML = planetItem.englishName
    planetDesc.innerHTML = planetItem.description
    planetDestance.innerHTML = (planetItem.semimajorAxis/1000000).toFixed(1) +'M km'
    planetRaduis.innerHTML = (planetItem.meanRadius).toFixed(0) +' km'
    planetMass.innerHTML =(planetItem.mass.massValue)+' x 10^'+(planetItem.mass.massExponent)+' kg'
    planetDensity.innerHTML = (planetItem.density).toFixed(2) +' g/cm³'
    planetOribitalPeriod.innerHTML = (planetItem.sideralOrbit).toFixed(2) +' days'
    planetRotation.innerHTML = (planetItem.sideralRotation).toFixed(2)

   
  if(planetItem.moons){
    planetMoonNum.innerHTML = (planetItem.moons.length)
  }
  else{
     planetMoonNum.innerHTML = '0'
  }

  planetGravity.innerHTML = `${planetItem.gravity} m/s²`

  // discovery Section
  planetDiscoverer.innerHTML = planetItem.discoveredBy ? planetItem.discoveredBy : 'Known since antiquity'
  planetDiscoverDate.innerHTML = planetItem.discoveryDate ? planetItem.discoveryDate : 'Ancient'
  planetType.innerHTML = planetItem.bodyType
  planetVolume.innerHTML = `${planetItem.vol.volValue} x 10^${planetItem.vol.volExponent} km³`

  // facts of planet
  planetFacts[0].children[1].innerHTML = `Mass: ${(planetItem.mass.massValue)} x 10^${(planetItem.mass.massExponent)} kg`
  planetFacts[1].children[1].innerHTML = `Surface gravity: ${planetItem.gravity} m/s²`
  planetFacts[2].children[1].innerHTML = `Density: ${planetItem.density} g/cm³`
  planetFacts[3].children[1].innerHTML = `Axial tilt: ${planetItem.axialTilt}°`
  

  // Orbital Characteristics
  planetPerihelion.innerHTML = `${(planetItem.perihelion/1000000).toFixed(1)}M km`
  planetAphelion.innerHTML = `${(planetItem.aphelion/1000000).toFixed(1)}M km`
  planetEccentricity.innerHTML = `${planetItem.eccentricity}`
  planetInclination.innerHTML = (planetItem.inclination).toFixed(2) == 0.00 ? 'N/A' : `${(planetItem.inclination).toFixed(2)}°`
  planetAxialTilt.innerHTML=`${(planetItem.axialTilt).toFixed(2)}°`
  planetTemp.innerHTML = `${planetItem.avgTemp}°C`
  planetEscape.innerHTML = `${(planetItem.escape/1000).toFixed(2)} km/s`
}


// the default planet
getPlanetItem('earth')



// launches Section
const launchesGrid = document.getElementById('launches-grid')
let launchesData =[]
let dates = []
let early = ''
async function getLaunches(){
   const url = await fetch(`https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`)
    launchesData = await url.json()
   displayLaunches(launchesData.results);
  //  get all dates for filter
   dates = launchesData.results.map(launch => launch.window_start)
  //  the most early date
   early = earliestDate(dates)
  let event =getFeatured(early)
  displayFeatured(event)
  
  
}
getLaunches()

function displayLaunches(launchesData){
let box =``


for(let i=0 ; i< launchesData.length ; i++){
  let imageUrl = launchesData[i].image?.image_url
  box+=`
    <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center" 
              >
                
          <img 
          src="${imageUrl ? imageUrl : 'assets/images/launch-placeholder.png'}"
          alt="launch image"
          onerror="this.onerror=null;this.src='assets/images/launch-placeholder.png'"
          class="w-full h-full object-cover"
        />
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    Go
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                   ${launchesData[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${launchesData[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${(launchesData[i].window_start).split('T',1)}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${getTime(launchesData[i].window_start)} UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${launchesData[i].rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${launchesData[i].pad.country.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>
  `


}

launchesGrid.innerHTML = box




}

// get the time in AM,PM

function getTime(fullTime){
    let time =fullTime.split("T")[1].slice(0,2)
  if(time > 12){
    time = time-12
    time+=':'+fullTime.split("T")[1].slice(3,5)+' PM'
  }
  else if(time == 0){
    time = 12
    time+=':'+fullTime.split("T")[1].slice(3,5)+' AM'
  } else{
    time+=':'+fullTime.split("T")[1].slice(3,5)+' AM'
  }
  return time
  
}

// get the earliest date 

function earliestDate(allDates) {
  let earliest = allDates[0];

  for (let i = 1; i < allDates.length; i++) {
    if (allDates[i] < earliest) {
      earliest = allDates[i];
    }
  }

  
  return earliest;
}

// show the earliest event
const featuredLaunch = document.getElementById('featured-launch')
const featuredName = document.querySelector('#featured-launch h3')


 function getFeatured(date){


 return  launchesData.results.filter(launch => launch.window_start === date)

 
}
function displayFeatured(event){
 
   let box= `<div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        Go
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                      ${event[0].name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${event[0].launch_service_provider.name}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${event[0].rocket.configuration.name}</span>
                      </div>
                    </div>
                    <div
                      class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
                    >
                      <i class="fas fa-clock text-2xl text-blue-400"></i>
                      <div>
                        <p class="text-2xl font-bold text-blue-400">${remainingDays(event[0].window_start)}</p>
                        <p class="text-xs text-slate-400">Days Until Launch</p>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${displaySelectedDate(event[0].window_start.split('T',1))}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${getTime(event[0].window_start)} UTC</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${event[0].pad.location.name}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${event[0].pad.country.name}</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                     ${event[0].status.description}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    
                    <div
                      class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
                    >
                    
                    <div
                      class="featured-img absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    >
                 ${(event[0].image.image_url) !== "" ? `<img src="${event[0].image.image_url}" alt="">` : `<i class="fas fa-rocket text-9xl text-slate-700/50"></i>`}    
                    </div>
                  </div>
                </div>
              </div>
            </div>`
  
  featuredLaunch.innerHTML = box
}


function remainingDays(day){
  let today = new Date()
  let targetDay = new Date(day)
  
   
  return Math.ceil(((targetDay - today)/ (1000 * 60 * 60 * 24)));
  
}



// show the full image