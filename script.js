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

    let noteStates = [0, 0.2, 0.1, 0.3]


    var invisibilityCounters = [0, 0, 0, 0]
    function myFunction2 () {
        ftxCtx.clearRect(0, 0, fxCanv.clientWidth, fxCanv.clientHeight);

        ftxCtx.fillStyle = `rgba(255, 255, 0, ${invisibilityCounters[0]})`
        ftxCtx.fillRect(0, 0, fxCanv.clientWidth * 0.25, fxCanv.clientHeight)

        ftxCtx.fillStyle = `rgba(255, 255, 0, ${invisibilityCounters[1]})`
        ftxCtx.fillRect(fxCanv.clientWidth * 0.25, 0, fxCanv.clientWidth * 0.25, fxCanv.clientHeight)

        ftxCtx.fillStyle = `rgba(255, 255, 0, ${invisibilityCounters[2]})`
        ftxCtx.fillRect(fxCanv.clientWidth * 0.50, 0, fxCanv.clientWidth * 0.25, fxCanv.clientHeight)

        ftxCtx.fillStyle = `rgba(255, 255, 0, ${invisibilityCounters[3]})`
        ftxCtx.fillRect(fxCanv.clientWidth * 0.75, 0, fxCanv.clientWidth * 0.25, fxCanv.clientHeight)
        
        for (let i = 0; i < 4; i++) {
            if (invisibilityCounters[i] - 0.05 >= 0) {
                invisibilityCounters[i] = Math.round((invisibilityCounters[i] - 0.05 + Number.EPSILON) * 100)/100
            }
        }
        window.requestAnimationFrame(myFunction2);
    }

    function draw(){
        ctx.clearRect(0 ,0, mainCanv.clientWidth, mainCanv.clientHeight);
        ctx.fillStyle = "black"
        ctx.fillRect(0, mainCanv.clientHeight * noteStates[0], mainCanv.clientWidth * 0.25, mainCanv.clientHeight * 0.1)

        ctx.fillStyle = "red"
        ctx.fillRect(mainCanv.clientWidth * 0.25, mainCanv.clientHeight * noteStates[1], mainCanv.clientWidth * 0.25, mainCanv.clientHeight * 0.1)

        ctx.fillStyle = "black"
        ctx.fillRect(mainCanv.clientWidth * 0.5, mainCanv.clientHeight * noteStates[2], mainCanv.clientWidth * 0.25, mainCanv.clientHeight * 0.1)
        
        ctx.fillStyle = "red"
        ctx.fillRect(mainCanv.clientWidth * 0.75, mainCanv.clientHeight * noteStates[3], mainCanv.clientWidth * 0.25, mainCanv.clientHeight * 0.1)


        // bottom stuff?
        ctx.fillStyle="green"
        ctx.fillRect(0, mainCanv.clientHeight * (1 - 0.25), mainCanv.clientWidth, mainCanv.clientHeight * 0.04)
        
        for (let i = 0; i < 4; i++) {
            noteStates[i] += 1/60;
            if (noteStates[i] > 0.8) {
                noteStates[i] = -0.2;
            }
        }
        
        window.requestAnimationFrame(draw);
    }

    window.requestAnimationFrame(draw);
    window.requestAnimationFrame(myFunction2);

    window.addEventListener("keydown", evont => {
        evont.preventDefault()
        if (evont.key == "d") {
            if (Math.abs(noteStates[0] - 0.6) < 0.15) {
                noteStates[0] -= 1
                score += 100 * (1 - Math.abs(noteStates[0] - 0.6))
                document.querySelector("#score_label").innerText = `Score: ${Math.round(score)}`
                invisibilityCounters[0] = 1;
            }
            console.log(invisibilityCounters);
        }
        if (evont.key == "f") {
            if (Math.abs(noteStates[1] - 0.6) < 0.15) {
                noteStates[1] -= 1
                score += 100 * (1 - Math.abs(noteStates[0] - 0.6))
                document.querySelector("#score_label").innerText = `Score: ${Math.round(score)}`
                invisibilityCounters[1] = 1;
            }
            console.log(invisibilityCounters);
        }
        if (evont.key == "j") {
            if (Math.abs(noteStates[2] - 0.6) < 0.15) {
                noteStates[2] -= 1
                score += 100 * (1 - Math.abs(noteStates[0] - 0.6))
                document.querySelector("#score_label").innerText = `Score: ${Math.round(score)}`
                invisibilityCounters[2] = 1;
            }
            console.log(invisibilityCounters);
        }
        if (evont.key == "k") {
            if (Math.abs(noteStates[3] - 0.6) < 0.15) {
                noteStates[3] -= 1
                score += 100 * (1 - Math.abs(noteStates[0] - 0.6))
                document.querySelector("#score_label").innerText = `Score: ${Math.round(score)}`
                invisibilityCounters[3] = 1;
            }
            console.log(invisibilityCounters);
        }
    })
}