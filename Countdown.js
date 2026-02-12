let realtime;
setInterval(() => {
    const dayeven = new Date('feb 15 2026 00:53');
    let time = new Date;
    realtime = dayeven - time; /*in Milli */
    let dayys = Math.floor(realtime / 1000 / 60 / 60 / 24);
    let heurs = Math.floor(realtime / 1000 / 60 / 60) % 24;
    let minuts = Math.floor(realtime / 1000 / 60) % 60;
    let seconds = Math.floor(realtime / 1000) % 60;
    if (realtime < 0) {
        let zero = 0;
        document.querySelector('.days').innerHTML = zero.toString().padStart(2, 0);
        document.querySelector('.hours').innerHTML = zero.toString().padStart(2, 0);
        document.querySelector('.mins').innerHTML = zero.toString().padStart(2, 0);
        document.querySelector('.secs').innerHTML = zero.toString().padStart(2, 0);
        document.querySelector('h1').innerHTML = '🥳🎈See You🎈🥳';
    }
    else {
        document.querySelector('.days').innerHTML = dayys.toString().padStart(2, 0);
        document.querySelector('.hours').innerHTML = heurs.toString().padStart(2, 0);
        document.querySelector('.mins').innerHTML = minuts.toString().padStart(2, 0);
        document.querySelector('.secs').innerHTML = seconds.toString().padStart(2, 0);
    }
}, 1000);