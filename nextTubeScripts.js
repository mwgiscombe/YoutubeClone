

let myPlaylists = JSON.parse(localStorage.getItem('myPlaylists')) || []
document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('watchLaterVideos')
   console.log(myPlaylists)
    if (saved) {
        watchLaterVideos = JSON.parse(saved)
        populateWatchLater()
    }
    if(myPlaylists.length){
        restorePlaylists()
    }
})

const API_KEY = `AIzaSyDvvZ2sU16nORC0qXLIoK1oUb9N2ZEek1w`




let searchText = ''
async function search()
{
    inputValue = document.getElementById('searchBar').value
    if(inputValue){
        searchText = inputValue}
    
    const API_URL = `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&part=snippet&q=${searchText}&type=video&maxResults=20`
    
    try{
        const res= await fetch (API_URL)
        const data = await res.json()
        displayVideos(data)
    }catch (error){
        console.log(error)
    }
}
 if(!searchText){
    searchText = 'current events'
    search()
 }

//theme function
let style= document.createElement('style')
document.head.appendChild(style)
document.getElementById('flexSwitchCheckDefault').addEventListener('change', function(event){
   
    if(event.target.checked){
        
        document.getElementById('currentTheme').innerHTML='<small>Light Theme</small>'
        style.innerHTML= `
        #startplaylists{color: #9333EA !important}
        body{background: linear-gradient(
            to right,
            #f3e8ff, 
            #ffe4f0  
          );}
        .nav-pills .nav-link.active{background:linear-gradient(to right, #9333EA, #DB2777); border: 1px solid #9333EA; color: #DB2777; border-radius: 10px; color: white }
.nav-link{color: #DB2777}
.inspiration select{background-color: #f3e8ff; color: black}
.notification{background-color: black; color: white}`
    }else{
        document.body.style.backgroundColor = 'black'
        
        document.getElementById('currentTheme').innerHTML='<small>Dark Theme</small>'
        style.innerHTML= `
        .nav-pills .nav-link.active{background-color: rgba(0,0,0,0); border: 1px solid #9333EA; color: #DB2777; border-radius: 10px; }
.nav-link{color: #DB2777}
`
    }
})


function displayVideos(data){
    const videosList = document.getElementById('videos-list')
    videosList.innerHTML = ''
  
    data.items.forEach((video)=>{
        console.log(video)
        const colDiv = document.createElement('div')
        colDiv.classList.add('videoCard', 'col-lg-3', 'col-10', 'm-2', 'bg-white', 'shadow-sm', 'p-0')
        const videoId = video.id.videoId
        const videoTitle = video.snippet.title
        const cleanTitle = videoTitle.replace(/[^a-zA-Z0-9]/g, '')
        const videoChannel = video.snippet.channelTitle
        const cleanChannel = videoChannel.replace(/[^a-zA-Z0-9]/g, '')
        const videoEmbedCode = `https://www.youtube.com/embed/${videoId}`
        const iframe = document.createElement('iframe')
        const thumbs = video.snippet.thumbnails
        const thumbnail = thumbs.maxres?.url ||
                            thumbs.standard?.url ||
                            thumbs.high?.url ||
                            thumbs.medium?.url ||
                            thumbs.default?.url
        iframe.width = "100%"
        iframe.height = 225
        iframe.src=`https://www.youtube.com/embed/${videoId}`
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        iframe.setAttribute('allowfullscreen', 'true')
        const videoDeets = document.createElement('div')
        videoDeets.classList.add('p-2')
        videoDeets.innerHTML = `
        <h3>${video.snippet.title}</h3>
        <p>${video.snippet.channelTitle}</p>
       
        <div class="videoActions d-flex justify-content-around align-items-center py-2 flex-wrap">
  <button id="thumbsUp${videoId}" 
          class="btn btn-light" 
          onclick="like('${videoId}', '${cleanTitle}','${cleanChannel}','${videoEmbedCode}','${thumbnail}')">
    <i class="fa-solid fa-thumbs-up"></i>
  </button>

  <button id="thumbsdown${videoId}" 
          class="btn btn-light" 
          onclick="unlike('${videoId}', '${cleanTitle}','${cleanChannel}','${videoEmbedCode}','${thumbnail}')">
    <i class="fa-solid fa-thumbs-down"></i>
  </button>

  <button class="btn btn-light" 
          data-bs-toggle="modal" 
          data-bs-target="#addToPlaylist"
          data-videoid="${videoId}" 
          data-video-title="${videoTitle}" 
          data-video-channel="${videoChannel}" 
          data-video-url="${videoEmbedCode}" 
          data-video-thumbnail="${thumbnail}">
    <i class="fa-solid fa-square-plus"></i> Add to Playlist
  </button>

  <button class="btn btn-light" 
  onclick="watchLater('${videoId}', '${videoTitle}','${videoChannel}','${videoEmbedCode}','${thumbnail}')">
  <i class="fa-solid fa-clock"></i> Watch Later
</button>

</div>

        `


        colDiv.append(iframe)
        colDiv.append(videoDeets)
        videosList.append(colDiv)
    })

}

//LIKE
let likes=[]
let unlikes=[]
function unlike(videoid, cleanTitle, cleanChannel, url, thumbnail){
    let existingunLikes = unlikes.find(v=> v.videoid ===videoid)
    let thumbsdown = document.getElementById(`thumbsdown${videoid}`)
    let thumbsUp = document.getElementById(`thumbsUp${videoid}`)
    if(existingunLikes && existingunLikes.liked){
        existingunLikes.unliked = false
        thumbsdown.style.color='black'
       unlikes = unlikes.filter(v=> v.videoid !== videoid)
    }else{
    let video = {
        videoid,
        cleanTitle,
        url,
        cleanChannel,
        thumbnail,
        unliked: true
    }
   
        
    thumbsdown.style.color="red"
    thumbsUp.style.color="black"
    likes = likes.filter(v=> v.videoid !== videoid)

    unlikes.push(video)
    }
    notify(`Thumbs Down!`, thumbnail)
    populateLikes()
}


function like(videoid, cleanTitle, cleanChannel, url, thumbnail){
    let existingLikes = likes.find(v=> v.videoid ===videoid)
    let thumbsUp = document.getElementById(`thumbsUp${videoid}`)
    let thumbsdown = document.getElementById(`thumbsdown${videoid}`)
    if(existingLikes && existingLikes.liked){
        existingLikes.liked = false
        thumbsUp.style.color='black'
       likes = likes.filter(v=> v.videoid !== videoid)
    }else{
    let video = {
        videoid,
        cleanTitle,
        url,
        cleanChannel,
        thumbnail,
        'liked': true
    }
   
    thumbsdown.style.color="black"
    thumbsUp.style.color="green"
    unlikes = unlikes.filter(v=> v.videoid !== videoid)
    likes.push(video)
    }

    notify(`Thumbs Up!`, thumbnail)
    populateLikes()

}
function populateLikes(){
    
    const likesList = document.getElementById('likedVideos')
    likesList.innerHTML = ''
    likes.forEach(video=>{
        const colDiv = document.createElement('div')
        colDiv.classList.add('videoCard', 'col-3', 'm-2', 'bg-white', 'shadow-sm', 'p-0')
        const videoId = video.videoid
        const videoTitle = video.title
        const title = videoTitle
        const videoChannel = video.channel
        const videoEmbedCode = `https://www.youtube.com/embed/${videoId}`
        const iframe = document.createElement('iframe')
        const thumbnail = video.thumbnail
        
        iframe.width = "100%"
        iframe.height = 225
        iframe.src=`https://www.youtube.com/embed/${videoId}`
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        iframe.setAttribute('allowfullscreen', 'true')
        const videoDeets = document.createElement('div')
        videoDeets.classList.add('p-2')
        videoDeets.innerHTML = `
        
  <div class="videoActions d-flex justify-content-around align-items-center py-2 flex-wrap">
    <button id="thumbsUp${videoId}" class="btn btn-light"
      onclick="like('${videoId}', '${videoTitle}','${videoChannel}','${videoEmbedCode}','${thumbnail}')">
      <i class="fa-solid fa-thumbs-up"></i>
    </button>

    <button id="thumbsdown${videoId}" class="btn btn-light"
      onclick="unlike('${videoId}', '${videoTitle}','${videoChannel}','${videoEmbedCode}','${thumbnail}')">
      <i class="fa-solid fa-thumbs-down"></i>
    </button>

    <button class="btn btn-light"
      data-bs-toggle="modal" data-bs-target="#addToPlaylist"
      data-videoid="${videoId}" data-video-title="${videoTitle}"
      data-video-channel="${videoChannel}" data-video-url="${videoEmbedCode}"
      data-video-thumbnail="${thumbnail}">
      <i class="fa-solid fa-square-plus"></i> Add to Playlist
    </button>

    <button class="btn btn-light"
      onclick="watchLater('${videoId}', ${title}, '${videoTitle}','${videoChannel}','${videoEmbedCode}','${thumbnail}')">
      <i class="fa-solid fa-clock"></i> Watch Later
    </button>
  </div>
`;



        colDiv.append(iframe)
        colDiv.append(videoDeets)
        likesList.append(colDiv)

    })
}
//WATCH LATER FUNCTION
let watchLaterVideos = []
function watchLater(id, title, channel, url, thumbnail){
  
    let watchLaterVideo={
        id,
        title,
        channel,
        url,
        thumbnail
    }
    watchLaterVideos.push(watchLaterVideo)
    localStorage.setItem('watchLaterVideos', JSON.stringify(watchLaterVideos))
    notify('Added to Watch Later', thumbnail)
    console.log(watchLaterVideos)
    populateWatchLater()
}

function populateWatchLater(){
    const saved= document.getElementById('savedVideosList')
    saved.innerHTML = ''
    watchLaterVideos.forEach(video=>{
    
    const colDiv = document.createElement('div')
        colDiv.classList.add('videoCard', 'col-lg-3', 'col-12', 'm-lg-2', 'bg-white', 'shadow-sm', 'p-0',)
        const videoId = video.id
        const videoTitle = video.title
        const videoChannel = video.channel
        const thumbnail = video.thumbnail
        const videoEmbedCode = video.url
        const iframe = document.createElement('iframe')
        
        iframe.width = "100%"
        iframe.height = 225
        iframe.src=`https://www.youtube.com/embed/${videoId}`
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        iframe.setAttribute('allowfullscreen', 'true')
        const videoDeets = document.createElement('div')
        videoDeets.classList.add('p-2')
        videoDeets.innerHTML=
        `
        <h3>${videoTitle}</h3>
        
       
        <div class="videoActions d-flex justify-content-around align-items-center py-2 flex-wrap">
        <button id="thumbsUp${videoId}" class="btn btn-light"
          onclick="like('${videoId}', '${videoTitle}','${videoChannel}','${videoEmbedCode}','${thumbnail}')">
          <i class="fa-solid fa-thumbs-up"></i>
        </button>
    
        <button id="thumbsdown${videoId}" class="btn btn-light"
          onclick="unlike('${videoId}', '${videoTitle}','${videoChannel}','${videoEmbedCode}','${thumbnail}')">
          <i class="fa-solid fa-thumbs-down"></i>
        </button>
    
        <button class="btn btn-light"
      data-bs-toggle="modal" data-bs-target="#addToPlaylist"
      data-videoid="${videoId}" data-video-title="${videoTitle}"
      data-video-channel="${videoChannel}" data-video-url="${videoEmbedCode}"
      data-video-thumbnail="${thumbnail}">
      <i class="fa-solid fa-square-plus"></i> Add to Playlist
    </button>
    
        <button class="btn btn-light"
          onclick="removefromWatchLater('${videoId}')">
          <i class="fa-solid fa-clock"></i> Remove
        </button>
      </div>
    `
        
        colDiv.append(iframe)
        colDiv.append(videoDeets)
        saved.prepend(colDiv)
}

)
}

function removefromWatchLater(videoid){
    watchLaterVideos = watchLaterVideos.filter(v=>v.id !== videoid)
    populateWatchLater()


}

//PLAYLIST FUNCTION
//create playlist

let playlistId = 0
function createPlaylist(){
    
    let name1 =document.getElementById('playlistName')?.value || ''
    let name2 = document.getElementById('playlistName1')?.value || ''
    let playlistName = name1 || name2
    if (!playlistName){
        alert('Please enter a name')
    }else{
        playlistId++
        let form=document.getElementById('createPlaylistForm')
        let form2 = document.getElementById('createPlaylistForm1')
    let cleanPlaylistName = playlistName.replace(/[^a-zA-Z0-9]/g, '')
    
   
    let desc1 = document.getElementById('playListDesc')?.value || ''
    let desc2= document.getElementById('playListDesc1')?.value || ''
    let playlistDesc = desc1 || desc2
    let playlist={
        cleanPlaylistName,
        playlistName,
        playlistDesc,
        videos: [],
        playlistId
    }
    myPlaylists.push(playlist)
    console.log(myPlaylists)
    
    
    let playlistTab= document.getElementById('v-pills-watchlater')
    let playListList = document.getElementById('extraPlaylistsList')
    let playListItem = document.createElement('button')
    playListItem.classList.add('nav-link', 'text-end')
    playListItem.id=`v-pills-playlist-${playlist.playlistId}-tab`
    playListItem.setAttribute('data-bs-toggle', 'pill')
    playListItem.setAttribute('data-bs-target', `#v-pills-playlist-${playlist.playlistId}`)
    playListItem.type='button'
    playListItem.role='tab'
    playListItem.setAttribute('aria-controls', `v-pills-playlist-${playlist.playlistId}`)
    playListItem.innerHTML= '<i class="fa-solid fa-play"></i> ' + playlistName
    playListList.append(playListItem)

    //create tab
    let newTab=document.createElement('div')
    newTab.classList.add('tab-pane', 'fade')
    newTab.id=`v-pills-playlist-${playlist.playlistId}`
    newTab.role='tabpanel'
    newTab.setAttribute('aria-labelledby', `v-pills-playlist-${playlist.playlistId}-tab`)
    newTab.tabindex="0"
    newTab.innerHTML = `<div class="row">
    <div class="col-lg-3 col-12 playlistimage rounded shadow-sm mb-3 d-flex flex-column align-items-center justify-content-center text-center" id="pli_${playlist.playlistId}">
      <div class=" p-2 playlistTitle bg-white rounded shadow-sm w-75 opacity-75" id="plt_${playlist.playlistId}"><small>My Playlist:</small><h2>${playlistName}</h2><p>${playlistDesc}</p>
      </div>
      <button class="btn btn-light mt-5" onclick="removePlaylists(${playlist.playlistId})">Delete</button>
    </div>
    <div class="col-9 p-2 d-flex flex-row flex-wrap" id="playlistvideos_${playlist.playlistId}">

    </div>

  </div>
   `

    

    playlistTab.after(newTab)

    let playlistSelect = document.getElementById('playlistSelect')
    let newOption = document.createElement('option')
    newOption.value=playlistId
    newOption.innerText = playlistName
    newOption.selected=true
    playlistSelect.appendChild(newOption)
    
    form.reset()
    form2.reset()
}
    
}

function restorePlaylists(){
    let playlistTab= document.getElementById('extraPlaylists')
    let playListList = document.getElementById('extraPlaylistsList')
    playlistTab.innerHTML=''
    playListList.innerHTML=''
    myPlaylists.forEach(playlist=>{
        let playlistId = playlist.playlistId
        let cleanPlaylistName = playlist.cleanPlaylistName
        let playlistName = playlist.playlistName
       
    let playListItem = document.createElement('button')
    playListItem.classList.add('nav-link')
    playListItem.id=`v-pills-playlist-${playlist.playlistId}-tab`
    playListItem.setAttribute('data-bs-toggle', 'pill')
    playListItem.setAttribute('data-bs-target', `#v-pills-playlist-${playlist.playlistId}`)
    playListItem.type='button'
    playListItem.role='tab'
    playListItem.setAttribute('aria-controls', `v-pills-playlist-${playlist.playlistId}`)
    playListItem.innerText= playlistName
    playListList.append(playListItem)

    //create tab
    let newTab=document.createElement('div')
    newTab.classList.add('tab-pane', 'fade')
    newTab.id=`v-pills-playlist-${playlist.playlistId}`
    newTab.role='tabpanel'
    newTab.setAttribute('aria-labelledby', `v-pills-playlist-${playlist.playlistId}-tab`)
    newTab.tabindex="0"
    newTab.innerHTML = `why hello there. <button onclick="removePlaylists(${playlistId})">Delete</button>`

    playlistTab.append(newTab)

    let playlistSelect = document.getElementById('playlistSelect')
    let newOption = document.createElement('option')
    newOption.value=cleanPlaylistName
    newOption.innerText = playlistName
    newOption.selected=true
    playlistSelect.appendChild(newOption)
    
    })

}

function removePlaylists(playlistId){
    let playlist = myPlaylists.find(p=>p.id===playlistId)
    if(confirm(`Are you sure you want to remove your playlist?`)){
    myPlaylists = myPlaylists.filter(p=>p.playlistId !== playlistId )
    let playlistTab = document.getElementById(`v-pills-playlist-${playlistId}`)
    playlistTab.remove()
    let selector = document.getElementById('playlistSelect')
    Array.from(selector.options).forEach(option=>{
        if(Number(option.value) === playlistId){
           option.remove()
        }
    })

    restorePlaylists()}


}


//ADD TO PLAYLIST
const playlistModal = document.getElementById('addToPlaylist')
playlistModal.addEventListener('show.bs.modal', event =>{
    const trigger = event.relatedTarget

    const id = trigger.getAttribute('data-videoid')
    const title = trigger.getAttribute('data-video-title')
    const channel = trigger.getAttribute('data-video-channel')
    const url = trigger.getAttribute('data-video-url')
    const thumbnail = trigger.getAttribute('data-video-thumbnail')
    
    document.getElementById('videoId').value=id
    document.getElementById('videoTitle').value=title
    document.getElementById('videoChannel').value=channel
    document.getElementById('videoThumbnail').value=thumbnail
    document.getElementById('videourl').value=url
})
function addToPlaylist(){
    const playlist = Number(document.getElementById('playlistSelect').value)
    
   
    const video1 = document.getElementById('videoTitle').value
    const id1 = document.getElementById('videoId').value
    const channel1 = document.getElementById('videoChannel').value
    const thumb1 = document.getElementById('videoThumbnail').value
    const url1 = document.getElementById('videourl').value

   let thePlaylist = myPlaylists.find(p=>p.playlistId === playlist)

   let video = {
    'title': video1,
    'vidid': id1,
    'channel': channel1,
    'thumbnail': thumb1,
    'url': url1
   }
thePlaylist.videos.push(video)
   console.log(myPlaylists)
   let playlistvideos=document.getElementById(`playlistvideos_${playlist}`)
   
      
   playlistvideos.innerHTML=''
   thePlaylist.videos.forEach((video)=>{
    

    let videoCard = document.createElement('div')
    videoCard.classList.add('videoCard', 'col-lg-5', 'col-12', 'm-2', 'bg-white', 'shadow-sm', 'p-0')
    const videoId = video.vidid
    const videoTitle = video.title
    const videoChannel = video.channel
    const thumbnail = video.thumbnail
    const videoEmbedCode = `https://www.youtube.com/embed/${videoId}`
    const iframe = document.createElement('iframe')
    
    iframe.width = "100%"
    iframe.height = 225
    iframe.src=`https://www.youtube.com/embed/${videoId}`
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    iframe.setAttribute('allowfullscreen', 'true')
    const videoDeets = document.createElement('div')
    videoDeets.classList.add('p-2')
    videoDeets.innerHTML = `
    <h3>${videoTitle}</h3>
    <p>${videoChannel}</p>
   
    <div class="videoActions d-flex justify-content-around align-items-center py-2 flex-wrap">
    <button id="thumbsUp${videoId}" class="btn btn-light"
      onclick="like('${videoId}', '${videoTitle}','${videoChannel}','${videoEmbedCode}','${thumbnail}')">
      <i class="fa-solid fa-thumbs-up"></i>
    </button>

    <button id="thumbsdown${videoId}" class="btn btn-light"
      onclick="unlike('${videoId}', '${videoTitle}','${videoChannel}','${videoEmbedCode}','${thumbnail}')">
      <i class="fa-solid fa-thumbs-down"></i>
    </button>

    <button class="btn btn-light"
      
      data-videoid="${videoId}" data-video-title="${videoTitle}"
      data-video-channel="${videoChannel}" data-video-url="${videoEmbedCode}"
      data-video-thumbnail="${thumbnail}" onclick="removeFromPlaylist('${videoId}', ${playlistId})">
      <i class="fa-solid fa-square-plus"></i> Remove from Playlist
    </button>

    <button class="btn btn-light"
      onclick="watchLater('${videoId}', '${videoTitle}','${videoChannel}','${videoEmbedCode}','${thumbnail}')">
      <i class="fa-solid fa-clock"></i> Watch Later
    </button>
  </div>
`
    videoCard.append(iframe)
    videoCard.append(videoDeets)
    playlistvideos.append(videoCard)
    
   })
  let playlistImage = document.getElementById(`pli_${playlist}`)
  let playlistthumbnail = thePlaylist.videos[0].thumbnail
  playlistImage.style=`background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${playlistthumbnail}); background-size:cover;`

notify(`Added to ${thePlaylist.playlistName}`, thumb1)
}

//remove
function removeFromPlaylist(videoid, playlistId){
    let playlist = myPlaylists.find(p=>p.playlistId===playlistId)
    playlist.videos = playlist.videos.filter(v=>v.vidid !== videoid)

    let playlistvideos=document.getElementById(`playlistvideos_${playlistId}`)
   
      
    playlistvideos.innerHTML=''
    playlist.videos.forEach((video)=>{
     
 
     let videoCard = document.createElement('div')
     videoCard.classList.add('videoCard', 'col-3', 'm-2', 'bg-white', 'shadow-sm', 'p-0')
     const videoId = video.vidid
     const videoTitle = video.title
     const videoChannel = video.channel
     const thumbnail = video.thumbnail
     const videoEmbedCode = `https://www.youtube.com/embed/${videoId}`
     const iframe = document.createElement('iframe')
     
     iframe.width = "100%"
     iframe.height = 225
     iframe.src=`https://www.youtube.com/embed/${videoId}`
     iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
     iframe.setAttribute('allowfullscreen', 'true')
     const videoDeets = document.createElement('div')
     videoDeets.classList.add('p-2')
     videoDeets.innerHTML = `
     <h3>${videoTitle}</h3>
     <p>${videoChannel}</p>
    
     <div class="videoActions d-flex justify-content-around align-items-center py-2 flex-wrap">
     <button id="thumbsUp${videoId}" class="btn btn-light"
       onclick="like('${videoId}', '${videoTitle}','${videoChannel}','${videoEmbedCode}','${thumbnail}')">
       <i class="fa-solid fa-thumbs-up"></i>
     </button>
 
     <button id="thumbsdown${videoId}" class="btn btn-light"
       onclick="unlike('${videoId}', '${videoTitle}','${videoChannel}','${videoEmbedCode}','${thumbnail}')">
       <i class="fa-solid fa-thumbs-down"></i>
     </button>
 
     <button class="btn btn-light"
       
       data-videoid="${videoId}" data-video-title="${videoTitle}"
       data-video-channel="${videoChannel}" data-video-url="${videoEmbedCode}"
       data-video-thumbnail="${thumbnail}" onclick="removeFromPlaylist('${videoId}', ${playlistId})">
       <i class="fa-solid fa-square-plus"></i> Add to Playlist
     </button>
 
     <button class="btn btn-light"
       onclick="watchLater('${videoId}', '${videoTitle}','${videoChannel}','${videoEmbedCode}','${thumbnail}')">
       <i class="fa-solid fa-clock"></i> Watch Later
     </button>
   </div>
 `
     videoCard.append(iframe)
     videoCard.append(videoDeets)
     playlistvideos.append(videoCard)
     
    })
   let playlistImage = document.getElementById(`pli_${playlist}`)
   let playlistthumbnail = playlist.videos[0].thumbnail
   playlistImage.style=`background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${playlistthumbnail}); background-size:cover;`
 
 notify(`Removed from ${thePlaylist.playlistName}`, thumb1)
 }
 
    


//SEARCH INSPIRATION

let animals = document.getElementById('animals')
let tech = document.getElementById('tech')
let currentevents = document.getElementById('currentevents')
let enter = document.getElementById('enter')
let health = document.getElementById('health')


animals.addEventListener('change', function(event){
    value= event.target.value.replace('-', ' ')
    document.getElementById('searchBar').value =value
    search()
    resetSelect(animals)
})

tech.addEventListener('change', function(event){
    value= event.target.value.replace('-', ' ')
    document.getElementById('searchBar').value =value
    search()
    resetSelect(tech)
})

currentevents.addEventListener('change', function(event){
    value= event.target.value.replace('-', ' ')
    document.getElementById('searchBar').value =value
    search()
    resetSelect(currentevents)
})

enter.addEventListener('change', function(event){
    value= event.target.value.replace('-', ' ')
    document.getElementById('searchBar').value =value
    search()
    resetSelect(enter)
})
health.addEventListener('change', function(event){
    value= event.target.value.replace('-', ' ')
    document.getElementById('searchBar').value =value
    search()
    resetSelect(health)
})

function resetSelect(selector){
    selector.value='default'
}



//NOTIFICATION POPUP
function notify(text, thumbnail){
    let myAction = document.getElementById('myAction')
    myAction.style.display="block"
    myAction.innerHTML = `<div class="d-flex justify-content-between flex-row"><img src="${thumbnail}"> <p class="p-2">${text}</p></div>`
    setTimeout(()=>{myAction.style.display='none'},2000)

}

//WATCH history
let history = []