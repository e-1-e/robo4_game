let note_velocity = 500 // xx units of height per second?
/*
let songInfo = {
    "tempo": 500000, // microseconds per quarter note
    "ppq": 0, // delta notes per quarter note
    notes : {
        key1: [],
        key2: [],
        key3: [],
        key4: []
    } // (time, key1/key2/key3/key4 )
}
*/
let start_time = Date.now()/1000
let prev_time = Date.now()/1000




function game(song_info){
    let score = 0;

    const mainCanv = document.querySelector("#y44_mainCanv");
    const dpr = window.devicePixelRatio || 1;

    mainCanv.width = mainCanv.clientWidth * dpr;
    mainCanv.height = mainCanv.clientHeight * dpr;

    const fxCanv = document.querySelector("#y44_fxCanv");
    fxCanv.width = fxCanv.clientWidth * dpr;
    fxCanv.height = fxCanv.clientHeight * dpr;

    const ctx = mainCanv.getContext("2d");
    ctx.scale(dpr, dpr);

    const ftxCtx = fxCanv.getContext("2d");
    ftxCtx.scale(dpr, dpr);

    // song_info.notes.key1 =  song_info.notes.key1.map(a => a + 5)
    // song_info.notes.key2 =  song_info.notes.key2.map(a => a + 5)
    // song_info.notes.key3 =  song_info.notes.key3.map(a => a + 5)
    // song_info.notes.key4 =  song_info.notes.key4.map(a => a + 5)




    var invisibilityCounters = [0, 0, 0, 0]
    /*
     1 for yellow
     0 for red
     2 for green
     */
    var fxColor = [1, 1, 1, 1] 
    function myFunction2 () {
        ftxCtx.clearRect(0, 0, fxCanv.clientWidth, fxCanv.clientHeight);

        switch (fxColor[0]) {
            case 0:
                ftxCtx.fillStyle = `rgba(255, 0, 0, ${invisibilityCounters[0]})`
                break;
            case 2:
                ftxCtx.fillStyle = `rgba(0, 255, 0, ${invisibilityCounters[0]})`
                break;
            default:
                ftxCtx.fillStyle = `rgba(255, 255, 0, ${invisibilityCounters[0]})`
                break;
        }
        ftxCtx.fillRect(0, 0, fxCanv.clientWidth * 0.25, fxCanv.clientHeight)

        switch (fxColor[1]) {
            case 0:
                ftxCtx.fillStyle = `rgba(255, 0, 0, ${invisibilityCounters[1]})`
                break;
            case 2:
                ftxCtx.fillStyle = `rgba(0, 255, 0, ${invisibilityCounters[1]})`
                break;
            default:
                ftxCtx.fillStyle = `rgba(255, 255, 0, ${invisibilityCounters[1]})`
                break;
        }
        ftxCtx.fillRect(fxCanv.clientWidth * 0.25, 0, fxCanv.clientWidth * 0.25, fxCanv.clientHeight)

        switch (fxColor[2]) {
            case 0:
                ftxCtx.fillStyle = `rgba(255, 0, 0, ${invisibilityCounters[2]})`
                break;
            case 2:
                ftxCtx.fillStyle = `rgba(0, 255, 0, ${invisibilityCounters[2]})`
                break;
            default:
                ftxCtx.fillStyle = `rgba(255, 255, 0, ${invisibilityCounters[2]})`
                break;
        }
        ftxCtx.fillRect(fxCanv.clientWidth * 0.50, 0, fxCanv.clientWidth * 0.25, fxCanv.clientHeight)

        switch (fxColor[3]) {
            case 0:
                ftxCtx.fillStyle = `rgba(255, 0, 0, ${invisibilityCounters[3]})`
                break;
            case 2:
                ftxCtx.fillStyle = `rgba(0, 255, 0, ${invisibilityCounters[3]})`
                break;
            default:
                ftxCtx.fillStyle = `rgba(255, 255, 0, ${invisibilityCounters[3]})`
                break;
        }
        ftxCtx.fillRect(fxCanv.clientWidth * 0.75, 0, fxCanv.clientWidth * 0.25, fxCanv.clientHeight)
        
        for (let i = 0; i < 4; i++) {
            if (invisibilityCounters[i] - 0.05 >= 0) {
                invisibilityCounters[i] = Math.round((invisibilityCounters[i] - 0.05 + Number.EPSILON) * 100)/100
            }
        }
        window.requestAnimationFrame(myFunction2);
    }

    function draw(){
        document.querySelector("div").style.backgroundColor = "orange";
        let current_time = Date.now()/1000

        if (document.querySelector("#game_music").paused) {
            prev_time = current_time;
            window.requestAnimationFrame(draw);

            if (document.querySelector("#game_music").ended) {
                document.querySelector("#game_over_box").style.visibility = "visible";
                document.querySelector("#game_over_music").play();
                document.querySelector("#game_over_score").innerText = `Score: ${Math.round(score)}`
            }
            return;
        }

        ctx.clearRect(0 ,0, mainCanv.clientWidth, mainCanv.clientHeight);

        ctx.fillStyle = "black"
        for (let i = 0; i < song_info.notes.key1.length; i++) {
            if (song_info.notes.key1[i] < mainCanv.clientHeight/note_velocity) {
                ctx.fillRect(0, mainCanv.clientHeight - note_velocity * song_info.notes.key1[i], mainCanv.clientWidth * 0.25, 10)
            }
            song_info.notes.key1[i] -= current_time - prev_time
        }
        if (song_info.notes.key1[0] < target_time - t_margin) {
            updateScore(-50)
            song_info.notes.key1.shift()
            
        }

        
        ctx.fillStyle = "orange"
        for (let i = 0; i < song_info.notes.key2.length; i++) {
            if (song_info.notes.key2[i] < mainCanv.clientHeight/note_velocity) {
                ctx.fillRect(mainCanv.clientWidth * 0.25, mainCanv.clientHeight - note_velocity * song_info.notes.key2[i], mainCanv.clientWidth * 0.25, 10)
            }
            song_info.notes.key2[i] -= current_time - prev_time
        }
        if (song_info.notes.key2[0] < target_time - t_margin) {
            updateScore(-50)
            song_info.notes.key2.shift()
        }

        
        ctx.fillStyle = "black"
        for (let i = 0; i < song_info.notes.key3.length; i++) {
            if (song_info.notes.key3[i] < mainCanv.clientHeight/note_velocity) {
                ctx.fillRect(mainCanv.clientWidth * 0.5, mainCanv.clientHeight - note_velocity * song_info.notes.key3[i], mainCanv.clientWidth * 0.25, 10)
            }
            song_info.notes.key3[i] -= current_time - prev_time
        }
        if (song_info.notes.key3[0] < target_time - t_margin) {
            updateScore(-50)
            song_info.notes.key3.shift()
        }

        
        ctx.fillStyle = "orange"
        for (let i = 0; i < song_info.notes.key4.length; i++) {
            if (song_info.notes.key4[i] < mainCanv.clientHeight/note_velocity) {
                ctx.fillRect(mainCanv.clientWidth * 0.75, mainCanv.clientHeight - note_velocity * song_info.notes.key4[i], mainCanv.clientWidth * 0.25, 10)
            }
            song_info.notes.key4[i] -= current_time - prev_time
        }
        if (song_info.notes.key4[0] < target_time - t_margin) {
            updateScore(-50)
            song_info.notes.key4.shift()
        }

        // bottom stuff?
        ctx.fillStyle="green"
        ctx.fillRect(0, mainCanv.clientHeight * (1 - 0.25), mainCanv.clientWidth, mainCanv.clientHeight * 0.04)
        

        prev_time = current_time
        window.requestAnimationFrame(draw);
    }

    setTimeout(()=>{
        document.querySelector("#game_music").play()
    }, 0)
    window.requestAnimationFrame(draw);
    window.requestAnimationFrame(myFunction2);

    function processKeyStroke(keyNum) {
        keyArray = `key${keyNum}`
        if (Math.abs(song_info.notes[keyArray][0] - target_time) < t_margin) {
            updateScore(100 * (1 - Math.abs(song_info.notes[keyArray][0] - target_time)))
            song_info.notes[keyArray].shift()
            
            fxColor[keyNum - 1] = 2;
            setTimeout(()=>{
                fxColor[keyNum - 1] = 1;
            }, 1000)

        } else if (Math.abs(song_info.notes[keyArray][0] - target_time) < t_margin + 1) {
            updateScore(-50)
            fxColor[keyNum - 1] = 0;
            setTimeout(()=>{
                fxColor[keyNum - 1] = 1;
            }, 1000)
        }
    }

    function updateScore(ds) {
        score += ds;
        document.querySelector("#score_label").innerText = `Score: ${Math.round(score)}`
    }
    
    console.log(`Threshold time: ${mainCanv.clientHeight/note_velocity}`)
    let target_time = mainCanv.clientHeight * 0.25/note_velocity
    let t_margin = 0.5
    console.log(`Target time: ${target_time}`)
    window.addEventListener("keydown", evont => {
        evont.preventDefault()
        if (evont.key == keybinds[0]) {
            processKeyStroke(1)
            invisibilityCounters[0] = 1

        }
        if (evont.key == keybinds[1]) {
            processKeyStroke(2)
            invisibilityCounters[1] = 1

        }
        if (evont.key == keybinds[2]) {
            processKeyStroke(3)
            invisibilityCounters[2] = 1

        }
        if (evont.key == keybinds[3]) {
            processKeyStroke(4)
            invisibilityCounters[3] = 1

        }
    })
}