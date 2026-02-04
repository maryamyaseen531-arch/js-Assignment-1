var season = prompt(` Select your favorite season 
    1. Summer
    2.Winter
    3.Autumn
    4.Spring
    5.Rainy
    6.Snowy
    7.Thunderstorm
    8.fog`
  ).toLocaleLowerCase();


    // 1. Summer
    if(season === "summer"){
        document.writeln(`
             <div class="d-flex align-items-center justify-content-center" style="height: 100vh;
width: 100vw;
background: url(sumerbg.png) no-repeat center center/cover;
overflow: hidden;
">

     <div class="card animate__animated animate__backInDown" style="width: 18rem;">
       <img src="gif-summer.png" alt="...">
       <div class="card-body  animate__animated animate__backInRight">
         <h5 class="card-title">Summer</h5>
         <p class="card-text">Summer is hot and sunny. Bright days fill the world with warmth and energy.</p>
       </div>
     </div>


   </div>`)
    }
    // 2.Winter
     else if(season === "winter"){
        document.writeln(`
             <div class="d-flex align-items-center justify-content-center" style="height: 100vh;
width: 100vw;
background: url(bg-winter.jpg) no-repeat center center/cover;
overflow: hidden;
">

     <div class="card animate__animated animate__backInDown" style="width: 18rem;">
       <img src="wintercrd.png" alt="...">
       <div class="card-body animate__animated animate__backInRight">
         <h5 class="card-title">Winter</h5>
         <p class="card-text">Winter is cold and calm. Warm clothes and chilly winds define the season.</p>
       </div>
     </div>


   </div>`)
    }
    // 3.Autumn
     else if(season === "autumn"){
        document.writeln(`
            
 <div class="d-flex align-items-center justify-content-center" style="height: 100vh;
width: 100vw;
background: url(autumnbg.png) no-repeat center center/cover;
overflow: hidden;
">

     <div class="card  animate__animated animate__backInDown" style="width: 18rem;">
       <img src="autumncrd.png" alt="...">
       <div class="card-body animate__animated animate__backInRight">
         <h5 class="card-title">Autumn</h5>
         <p class="card-text">Autumn is cool and colorful. Leaves fall and nature slowly changes.</p>
       </div>
     </div>


   </div>
`)
    }
    // 4.Spring
     else if(season === "spring"){
        document.writeln(`    
 <div class="d-flex align-items-center justify-content-center" style="height: 100vh;
width: 100vw;
background: url(springbg.png) no-repeat center center/cover;
overflow: hidden;
">

     <div class="card animate__animated animate__backInDown" style="width: 18rem;">
       <img src="springcrd.png" alt="...">
       <div class="card-body animate__animated animate__backInRight">
         <h5 class="card-title">Spring</h5>
         <p class="card-text">Spring is fresh and pleasant. Flowers bloom and life begins again.</p>
       </div>
     </div>


   </div>`)
    }
    // 5.Rainy
     else if(season === "rainy"){
        document.writeln(`
            
 <div class="d-flex align-items-center justify-content-center" style="height: 100vh;
width: 100vw;
background: url(rainybg.png) no-repeat center center/cover;
overflow: hidden;
">

     <div class="card animate__animated animate__backInDown" style="width: 18rem;">
       <img src="rainycard.jpg" alt="...">
       <div class="card-body animate__animated animate__backInRight">
         <h5 class="card-title">Rainy</h5>
         <p class="card-text">The rainy season is cool and refreshing. Raindrops bring life to the earth.</p>
       </div>
     </div>


   </div>
`)
    }
    // 6.Snowy
     else if(season === "snowy"){
        document.writeln(`
              
 <div class="d-flex align-items-center justify-content-center" style="height: 100vh;
width: 100vw;
background: url(snowybg.png) no-repeat center center/cover;
overflow: hidden;
">

     <div class="card animate__animated animate__backInDown" style="width: 18rem;">
       <img src="snowycrd.png" alt="...">
       <div class="card-body animate__animated animate__backInRight">
         <h5 class="card-title">Snowy</h5>
         <p class="card-text">The snowy season is cold and magical. White snow covers everything.</p>
       </div>
     </div>


   </div>
`)
    }
    // 7.Thunderstorm
     else if(season === "thunderstorm"){
        document.writeln(`
               
 <div class="d-flex align-items-center justify-content-center" style="height: 100vh;
width: 100vw;
background: url(stormbg.png) no-repeat center center/cover;
overflow: hidden;
">

     <div class="card animate__animated animate__backInDown" style="width: 18rem;">
       <img src="stormcrd.png" alt="...">
       <div class="card-body animate__animated animate__backInRight">
         <h5 class="card-title">Thunderstorm</h5>
         <p class="card-text">A thunderstorm is loud and powerful. Lightning and thunder fill the sky.</p>
       </div>
     </div>


   </div>
`)
    }
    // 8.fog
       else if(season === "fog"){
        document.writeln(`
               
 <div class="d-flex align-items-center justify-content-center" style="height: 100vh;
width: 100vw;
background: url(fogbg.png) no-repeat center center/cover;
overflow: hidden;
">

     <div class="card animate__animated animate__backInDown" style="width: 18rem;">
       <img src="foggy-fog.gif" alt="...">
       <div class="card-body animate__animated animate__backInRight">
         <h5 class="card-title">Fog</h5>
         <p class="card-text">A foggy morning where everything is wrapped in silence, and the world seems to slow down under a soft grey veil.</p>
       </div>
     </div>


   </div>
`)
    }

   