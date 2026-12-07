//----------------------------------------------
// AUTHOR: Jesse Streight
//----------------------------------------------

// INITIALIZE MOBILE NAVIGATION
var navigation = document.getElementById('mobile-nav');

function displayMenu(){
    if(navigation.style.visibility == "visible"){
        // RESOURCES: https://www.youtube.com/watch?v=r1iul4uRFuE
        gsap.to('.mobile-nav',{ height: '0vw', visibility: 'hidden', opacity: 0, y:-20, duration:2})
    }

    else{
        gsap.to('.mobile-nav',{ height: 'fit-content', opacity: 1, visibility: 'visible', display: 'block', y:30, duration:2})
    }
}
