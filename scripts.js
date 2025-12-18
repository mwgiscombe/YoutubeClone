console.log('hi')
const API_KEY = `AIzaSyBDEb5V_Itz56gHSh-DrExaN8JZAjL_rxU` //remove before commiting
async function search(){
    const searchText = document.getElementById('search-text').value
    const API_URL = `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&part=snippet&q=${searchText}&type=video&maxResults=3`
    console.log(API_URL)



    try{
        const res= await fetch (API_URL)
        const data = await res.json()
        displayVideos(data)
    }catch (error){
        console.log(error)
    }
}

function displayVideos(data){
    const videosList = document.getElementById('videos-list')
data.items.forEach((video)=>{
    const colDiv = document.createElement('div')
    colDiv.classList.add('col-md-6', 'col-lg-4', 'col-xl-3', 'text-center')
    const videoId = video.id.videoId
    const iframe = document.createElement('iframe')
    iframe.width = 400
    iframe.height = 225
    iframe.src = `https://www.youtube.com/embed/${videoId}`
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    iframe.setAttribute('allowfullscreen', 'true')

colDiv.append(iframe)
videosList.append(colDiv)

})
}
const badges = document.getElementsByClassName('badge')
Array.from(badges).forEach(badge => {
    badge.addEventListener('click', (event)=>{
        removeActiveSelection()
        badge.classList.add('text-bg-light')
        badge.classList.remove('text-bg-dark')
        
        console.log(badge.innerText)
        document.getElementById('search-text').value = badge.innerText
        search()
    })
    
})

function removeActiveSelection(){
    Array.from(badges).forEach(badge =>{
        badge.classList.remove('text-bg-light')
        badge.classList.add('text-bg-dark')
    })
}

// //  <div class="col-md-6 col-lg-4 col-xl-3 text-center">
// <iframe width="400" height="225" src="https://www.youtube.com/embed/gkqRcPVuCCE" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
// </div>
