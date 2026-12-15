
let y44_var1;

fetch("./12 13 25 test mid file.mid")
.then(async (a) => {
    let c = await a.arrayBuffer()
    let h = new Uint8Array(c)
    console.log(h)
    y44_var1 = h.toHex()

    return y44_var1
})
.then( b => {
    // parse midi data 
    let headerString = y44_var1.substring(0, y44_var1.indexOf("4d54726b"))
    let bananaStirng = y44_var1.substring(y44_var1.indexOf("4d54726b"))
    let bangana = bananaStirng.split("4d54726b")

    let tempo = parseInt(
    bananaStirng.substring(
        bananaStirng.indexOf("ff5103") + 6,
        bananaStirng.indexOf("ff5103") + 12
    ),
    16
    )

    

    //console.log(b)
    look_at_me(b);
})
.catch( e => {
    console.log(e)
})

/*
One hex digit = 4 bits = 0.5 bytes
*/
function look_at_me(myHexString) {
    let track_header = "4d54726b"
    let conveyor_belt = myHexString.split(track_header)

    console.log(conveyor_belt);

    // Song information
    let songInfo = {
        "tempo": 500000
    }

    for (let i = 0; i < conveyor_belt.length; i++) {
        if (i == 0){
            continue; // header part
        }

        let current_track_data = new String(conveyor_belt[i])
        let track_length = current_track_data.substring(0, 8)
        current_track_data = current_track_data.substring(8)

        let deltaTimeString = ""
        //'00ff58040402180800ff2f00'
        while (current_track_data.length > 0) {
            console.log(current_track_data)
            while (parseInt(current_track_data[0], 16) >= 8) {
                deltaTimeString += current_track_data.substring(0, 2)
                current_track_data = current_track_data.substring(2)
            }
            deltaTimeString += current_track_data.substring(0, 2)
            current_track_data = current_track_data.substring(2)

            console.log(`Delta time: ${deltaTimeString}`)

            console.log(current_track_data)

            // meta-event switch?
            if (current_track_data.substring(0, 2) == "ff") {
                switch (current_track_data.substring(2, 4)) {
                    case "51": // FF51
                        songInfo.tempo = parseInt(current_track_data.substring(6, 12), 16)
                        
                        current_track_data = current_track_data.substring(12)
                        break;
                    case "2f":
                        current_track_data = "";
                        break;
                    default:
                        let oop = vlq_bullshit(current_track_data.substring(4))
                        console.log(`woot: ${current_track_data.substring(0, 4 + oop.vlq_len + (oop.num_result) * 2)}`)
                        current_track_data = current_track_data.substring(4 + oop.vlq_len + (oop.num_result) * 2)
                        
                        break;
                }
            }

            break;
        }
        
    }

}


function vlq_bullshit(read_me){
    let stupidLen = 0;
    let full_data_string = "";
    while (true) {
        stupidLen += 2;
        // Read in a byte at a time
        let current_byte = read_me.substring(0, 2)
        
        // Convert byte to binary string?
        let VLQ_binary = parseInt(current_byte, 16).toString(2).padStart(8, 0);
        console.log(`VLQ bin: ${VLQ_binary}`)

        // Every regular VLQ byte works like this: leftmost bit is the MSB and the other 7 bits are the actual data. 
        full_data_string = full_data_string.concat(VLQ_binary.substring(1))

        if (parseInt(read_me[0], 16) < 8) {
            break; //MSB = 0 therefore our VLQ ends
        } else {
            read_me = read_me.substring(2)
        }
    }
    console.log(`Full data string: ${full_data_string}`)
    let decimal_result = parseInt(full_data_string, 2)
    return {
        "vlq_len": stupidLen,
        "num_result":decimal_result
    }
}