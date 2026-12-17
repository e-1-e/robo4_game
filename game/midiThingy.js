
let y44_var1;
let my_song_info;

// Load song
document.querySelector("#play_btn").addEventListener("click", async () => {
    if (has_user_opened_settings == false) {
        alert("check your settings first")
        return;
    }

    await new Promise(resolve => setTimeout(resolve, 1000))

    fetch("./Lofi Thursday Song but worse.mid")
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
        my_song_info = look_at_me(b);
        game(my_song_info)
        return my_song_info;
    })
    .catch( e => {
        console.log(e)
    })
})

/*
One hex digit = 4 bits = 0.5 bytes

Key1 -> 4b657931
Key2 -> 4b657932
and so forth
*/
function look_at_me(myHexString) {
    let track_header = "4d54726b"
    let conveyor_belt = myHexString.split(track_header)

    console.log(conveyor_belt);

    /*
    Song information

    Seconds = delta notes * (1/ppq) * tempo * (1 second/1000000 microseconds)
    */
    let songInfo = {
        "tempo": 500000, // microseconds per quarter note
        "ppq": 0, // delta notes per quarter note
        notes : {
            key1: [],
            key2: [],
            key3: [],
            key4: []
        }, // (time, key1/key2/key3/key4 ),
        baseNotes : {
            key1: [],
            key2: [],
            key3: [],
            key4: []
        }
    }

    for (let i = 0; i < conveyor_belt.length; i++) {
        let current_track_data = new String(conveyor_belt[i])
        
        if (i == 0){
            let division = current_track_data.slice(-4)
            songInfo.ppq = parseInt(division, 16)
            continue; // header part
        }

        let track_length = current_track_data.substring(0, 8)
        current_track_data = current_track_data.substring(8)
        let time_counter = 0;



        let current_track_name = "";
        // Iterate through the track event by event
        while (current_track_data.length > 0) {
            //console.log(current_track_data)
            
            current_delta_stuff = vlq_bullshit(current_track_data)

            if (current_delta_stuff.num_result == 64) {
                console.log("ALERRRR")
                console.log(current_track_data)
            }
            
            current_track_data = current_track_data.substring(current_delta_stuff.vlq_len)

            //console.log(current_track_data)

            // meta-event switch?
            if (current_track_data.substring(0, 2) == "ff") {
                switch (current_track_data.substring(2, 4)) {
                    case "51": // ff51
                        songInfo.tempo = parseInt(current_track_data.substring(6, 12), 16)
                        
                        current_track_data = current_track_data.substring(12)
                        break;
                    case "2f":
                        current_track_data = "";
                        break;
                    case "03": //ff0304 (in my case the 04 is predetermined so idc)
                        current_track_name = current_track_data.substring(6, 14)
                        break;
                    default:
                        let oop = vlq_bullshit(current_track_data.substring(4))
                        console.log(`woot: ${current_track_data.substring(0, 4 + oop.vlq_len + (oop.num_result) * 2)}`)
                        current_track_data = current_track_data.substring(4 + oop.vlq_len + (oop.num_result) * 2)
                        
                        break;
                }
            }
            else { // for general tracks
                switch (current_track_data.substring(0, 2)) {
                    case "e1":
                    case "e2":
                    case "e3":
                    case "e4":
                    case "b1":
                    case "b2":
                    case "b3":
                    case "b4":
                        current_track_data = current_track_data.substring(6)
                        break;
                    case "c1":
                    case "c2":
                    case "c3":
                    case "c4":
                        current_track_data = current_track_data.substring(4)
                        break;
                    case "92":
                    case "94":
                    case "93":
                    case "90":
                    case "91": //note on
                        // Add to song.notes but make sure to add to right track (reason why we have yet another switch)
                        let mappings = {
                            "4b657931": "key1",
                            "4b657932": "key2",
                            "4b657933": "key3",
                            "4b657934": "key4"
                        }
                        let t_in_seconds = (time_counter + current_delta_stuff.num_result) * (1/songInfo.ppq) * songInfo.tempo * (1/1000000)
                        console.log(`${current_track_name}, ${current_delta_stuff.num_result}`)
                        songInfo.notes[mappings[current_track_name]].push(t_in_seconds)
                        songInfo.baseNotes[mappings[current_track_name]].push(time_counter + current_delta_stuff.num_result)
                        time_counter += current_delta_stuff.num_result
                        current_track_data = current_track_data.substring(6)
                        break;
                    case "81":
                    case "82":
                    case "83":
                    case "84":
                    case "80":
                        console.log(`${current_track_name}, ${current_delta_stuff.num_result}`)
                        time_counter += current_delta_stuff.num_result
                        current_track_data = current_track_data.substring(6)
                        break;
                    default:
                        break;
                }
            }
            
            
            
        }
        
    }
    console.log("Complete song info: ")
    console.log(songInfo)
    return JSON.parse(JSON.stringify(songInfo));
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
        //console.log(`VLQ bin: ${VLQ_binary}`)

        // Every regular VLQ byte works like this: leftmost bit is the MSB and the other 7 bits are the actual data. 
        full_data_string = full_data_string.concat(VLQ_binary.substring(1))

        if (parseInt(read_me[0], 16) < 8) {
            break; //MSB = 0 therefore our VLQ ends
        } else {
            read_me = read_me.substring(2)
        }
    }
    //console.log(`Full data string: ${full_data_string}`)
    let decimal_result = parseInt(full_data_string, 2)
    return {
        "vlq_len": stupidLen,
        "num_result":decimal_result
    }
}