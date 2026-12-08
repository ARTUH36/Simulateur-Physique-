
// const electron = document.getElementById("He")

// const proton = document.getElementById("Li")
let elementsbuffer = []
const elbutton = document.getElementById("elec")
const pbutton = document.getElementById("prot")
const nbutton = document.getElementById("neut")
const button4 = document.getElementById("but")
const select = document.getElementById("rectangle")

let nucleus = new Set()
let pause = false
let temp = []
let dt = 0.6
frame = 0
let dragging = false
let toDraw = 0
let offsetxs = 0
let offsetys = 0
let offsetx = 0
let offsety = 0
let elist = []
let tempcoordsx = 0
let tempcoordsy = 0
let plist = []
let nlist = []
let temp1 = []
let pending = false
let listmap = {
    "plist": plist,
    "nlist": nlist,
    "elist": elist
}
function loop() {

    
  if (!dragging && !pause || dragging && !pause) {
    
    frame++
    
    
    temp = []
    
    // console.log(frame)

    

    
    // console.log(nucleus)

    // xd = parseFloat(electron.style.left) - parseFloat(proton.style.left)
    // yd = parseFloat(electron.style.top) - parseFloat(proton.style.top)
    // dis = Math.sqrt(Math.pow(xd, 2) + Math.pow(yd, 2)) 

    // if (dis > 50) {
    // force = -1000 / dis**2

    // console.log(force)

    // movex = force * xd 
    // movey = force * yd 
    // velocity_x(movex, electron)
    // velocity_y(movey, electron)
    // }

    


    for (let i of elist) {

        i.force = 0;
        i.movex = 0;
        i.movey = 0;
    for (let x of plist) {
        let currentforce = 0
        let currentx = 0
        let currenty = 0
        let dis = 0
        currentx = parseFloat(i.style.left) - parseFloat(x.style.left)
        currenty = parseFloat(i.style.top) - parseFloat(x.style.top)
        dis = Math.sqrt(Math.pow(currentx, 2) + Math.pow(currenty, 2)) 
        dis = Math.max(dis, 15)

        currentforce = (500000 / dis**3) - (2500 / dis**2);
        i.movex += currentforce * currentx 
        i.movey += currentforce * currenty
        

    }

    for (let j of elist) {
        
        if (i === j) continue; 
        let currentforce = 0
        let currentx = 0
        let currenty = 0
        let edis = 0

   
        currentx = parseFloat(i.style.left) - parseFloat(j.style.left);
        currenty = parseFloat(i.style.top) - parseFloat(j.style.top);
        edis = Math.sqrt(currentx**2 + currenty**2);
        edis = Math.max(edis, 15)


        if (edis < 900 && edis > 0) {

            currentforce = 1440 / edis**2
            i.movex += currentforce * currentx 
            i.movey += currentforce * currenty

            

        } 
    }
    if (parseFloat(i.style.left) < 0 || parseFloat(i.style.left) > window.innerWidth - 100) {
        i.style.left = parseFloat(i.style.left) < 0 ? "0px" : `${window.innerWidth - 100}px` 
    }
    if (parseFloat(i.style.top) < 0 || parseFloat(i.style.top) > window.innerHeight - 100) {
        i.style.top = parseFloat(i.style.top) < 0 ? "0px" : `${window.innerHeight - 100}px` 
    }
    velocity_x(i.movex, i)
    velocity_y(i.movey, i)
}
for (let i of plist) {
    // console.log(i.nuclear)
    
    i.movex = 0;
    
    i.movey = 0;
    i.isConnected = false 
    group = nearest(nlist, i)
    distoo2 = disto(nlist, i)
    if (distoo2 > 80) {
    console.log(distoo2)}
    if (group && distoo2 < 100) {
    i.nuclear = group.nuclear
    
    
}
    for (let x of elist) {
        let dis = 0;
        let currentforce = 0;
        let currentx = 0;
        let currenty = 0;
        currentx = parseFloat(i.style.left) - parseFloat(x.style.left)
        currenty = parseFloat(i.style.top) - parseFloat(x.style.top)
        dis = Math.sqrt(Math.pow(currentx, 2) + Math.pow(currenty, 2)) 
        dis = Math.max(dis, 15)

        if (dis > 50) {
        currentforce = (500000 / dis**3) - (2500 / dis**2);

        
        i.movex += currentforce * currentx / 1
        i.movey += currentforce * currenty / 1

        }
        if (dis < 100) {
            Shielded = true
        }
    }
    for (let x of nlist) {
        currentx = parseFloat(i.style.left) - parseFloat(x.style.left)
        currenty = parseFloat(i.style.top) - parseFloat(x.style.top)
        dis = Math.sqrt(Math.pow(currentx, 2) + Math.pow(currenty, 2)) 
        if (dis < 130) {i.isConnected = true
            
        } else {i.isConnected = false
            
        }
        dis = Math.max(dis, 15)
        if (dis > 50 && dis < 150) {
        currentforce = -6200 / dis**2
        
        i.movex += currentforce * currentx 
        i.movey += currentforce * currenty 
        }
    }


    for (let j of plist) {
        
        let other = false
        
        if (i === j) continue; 

   
        let exd = parseFloat(i.style.left) - parseFloat(j.style.left);
        let eyd = parseFloat(i.style.top) - parseFloat(j.style.top);
        let edis = Math.sqrt(exd**2 + eyd**2);
        edis = Math.max(edis, 15)

        if (edis < 400 && i.nuclear !== j.nuclear) {
            other = true
            
        } 

        if (other) {
            // console.log("STOPPP")
        }


        if (edis < 900 && edis > 0) {
            // console.log(i.divfactor)
            let e_force = 920 / (edis**2) * (i.isConnected ? 0.1 : 1) * (other ? 10 : 1) / i.divfactor
            if (e_force > 3.0) {console.log(e_force)}
            i.movex += e_force * exd
            i.movey += e_force * eyd
        }

        

    }
    if (parseFloat(i.style.left) < 0 || parseFloat(i.style.left) > window.innerWidth - 100) {
        i.style.left = parseFloat(i.style.left) < 0 ? "0px" : `${window.innerWidth - 100}px` 
    }
    if (parseFloat(i.style.top) < 0 || parseFloat(i.style.top) > window.innerHeight - 100) {
        i.style.top = parseFloat(i.style.top) < 0 ? "0px" : `${window.innerHeight - 100}px` 
    }
        velocity_x(i.movex, i);
        velocity_y(i.movey, i);
    
}
// console.log(pending)
for (let i of nlist) {

    // console.log(i.nuclear)
    let distooo = Infinity
    i.amp = 1
    i.ncount = [i]
    i.pcount = []
    i.elcount = []
    i.movex = 0;
    i.movey = 0;

    i.multiplier = 1
        // distooo = disto(plist, i)
        // if (distooo < 100) {
        // i.ncount.push(i)
        // }
    
    for (let x of nlist) {
        
        if (x == i) continue;
        
        
        currentforce = 0
        currentx = 0
        currenty = 0

        currentx = parseFloat(i.style.left) - parseFloat(x.style.left)
        currenty = parseFloat(i.style.top) - parseFloat(x.style.top)
        dis = Math.sqrt(Math.pow(currentx, 2) + Math.pow(currenty, 2))
        dis = Math.max(dis, i.ncount.length > 6 ? 60 : 15) 

        if (i.nuclear && x.nuclear && i.nuclear !== x.nuclear && dis < 350 && temp.includes(x.id)) {
            i.multiplier = 5


        } else {i.multiplier = 1}

        if (dis < 170 || dis < 300 && i.multiplier === 5) {

        
        if (!i.ncount.includes(x) && dis < 170) {
        i.ncount.push(x)
        }
        i.factor = i.ncount.length > 9 ? (i.ncount.length * 1.5) : 1;
        // console.log(i.ncount.length)
        // let factor = 1 / (1 + (i.ncount * 0.1));
        if (x.nuclear === i.nuclear) {
        currentforce = ((500000) / i.factor * i.multiplier2 / dis**3) - (6000 / dis**2) / i.factor;
        }

        if (x.nuclear !== i.nuclear && dis > 200) {
        currentforce = ((10000000) * i.multiplier2 / dis**3) - (6000 / dis**2);
        }

        if (currentforce > 3) currentforce = 3;
        if (currentforce < -3) currentforce = -3;
        
        i.movex += currentforce * currentx 
        i.movey += currentforce * currenty

        
        if (i.nuclear && i.ncount.length > 5) {
        i.movex *= 0.9;
        i.movey *= 0.9;
}  
            
        } else {currentforce = 0;

        }
        // if (dis < 50) {
        // i.force = 3000 / dis**2
        
        // i.movex = i.force * currentx 
        // i.movey = i.force * currenty 
        // }
       
        
    }
    console.log(i.ncount.length)
    i.multiplier2 = 1;
    let hasProtonAnchor = i.ncount.some(neutron => disto(plist, neutron) < 100);

    if (i.ncount.length > 0 && hasProtonAnchor) {
    let sorted = [...i.ncount].sort((a, b) => a.id.localeCompare(b.id))
    leader = sorted[0]
    i.nuclear = `nucl-${leader.id}`
    if (!temp.includes(leader.id)) {
    temp.push(leader.id)
    leader.classList.add('nt_boss')
    leader.classList.remove('nt')
    leader.style.zIndex = 20 
    }

    
    
    
    // for (const [key, value] of nucleus) {
    //     let origin = [...value].sort.join(',')

    //     if seen.has(origin)
    // 
} else {i.nuclear = undefined}

    
    for (let x of elist) {
        currentx = parseFloat(i.style.left) - parseFloat(x.style.left)
        currenty = parseFloat(i.style.top) - parseFloat(x.style.top)
        dis = Math.sqrt(Math.pow(currentx, 2) + Math.pow(currenty, 2)) 
        dis = Math.max(dis, 15)

        if (dis < 500 && !i.elcount.includes(x)) {
            i.elcount.push(x)
            x.nuclear = i.nuclear
            // console.log(i.nuclear)
            

            
        }
    }

    for (let x of elist) {
        

        if (!i.elcount.includes(x)) continue
        let dis = 0;
        let currentforce = 0;
        let currentx = 0;
        let currenty = 0;
        currentx = parseFloat(i.style.left) - parseFloat(x.style.left)
        currenty = parseFloat(i.style.top) - parseFloat(x.style.top)
        dis = Math.sqrt(Math.pow(currentx, 2) + Math.pow(currenty, 2)) 
        dis = Math.max(dis, 15)

        if (dis > 250) {
        currentforce = (500000 / dis**3) / i.divfactor - (2500 / dis**2) / i.divfactor;

        
        i.movex += currentforce * currentx / 1
        i.movey += currentforce * currenty / 1
    }}


    for (let x of plist) {
        let currentforce = 0;
        currentx = parseFloat(i.style.left) - parseFloat(x.style.left)
        currenty = parseFloat(i.style.top) - parseFloat(x.style.top)
        dis = Math.sqrt(Math.pow(currentx, 2) + Math.pow(currenty, 2)) 


        if (dis > 100) {

        } else if (dis < 120) {
        currentforce = 1000 / dis**2
        if (!i.pcount.includes(x)) {
        i.pcount.push(x)
        }

        i.movex += currentforce * currentx / 50
        i.movey += currentforce * currenty / 50
        
        }
    }
    
    if (parseFloat(i.style.left) < 0 || parseFloat(i.style.left) > window.innerWidth - 100) {
        i.style.left = parseFloat(i.style.left) < 0 ? "0px" : `${window.innerWidth - 100}px` 
    }
    if (parseFloat(i.style.top) < 0 || parseFloat(i.style.top) > window.innerHeight - 100) {
        i.style.top = parseFloat(i.style.top) < 0 ? "0px" : `${window.innerHeight - 100}px` 
    }
    velocity_x(i.movex, i)
    velocity_y(i.movey, i)

    }
  


    
nucleus.clear()

for (let i of temp) {
        let NewAtom = {
            id: `nucl-${i}`,
            neutrons: nlist.filter(element => element.nuclear === `nucl-${i}`),
            protons: plist.filter(element => element.nuclear === `nucl-${i}`),
            electrons: elist.filter(element => element.nuclear === `nucl-${i}`)
        }
        nucleus.add(NewAtom)
    }

for (let i of nucleus) {
    // console.log(`neutrons: ${i['neutrons']}`)
        if (i['protons'].length !== i['neutrons'].length && i['protons'].length > 0) {
            // console.log(`overflow! protons: ${i['protons'].length}, neutrons ${i['neutrons'].length}`)
            if (i['protons'].length !== i['neutrons'].length && i['protons'].length > 0) {
    // console.log(`💥 ВИБУХ ЯДРА: ${i.id}`);
    // console.log(`Нейтронів у Set: ${i['neutrons'].length}`, i['neutrons'].map(n => n.id));
    // console.log(`Протонів у Set: ${i['protons'].length}`, i['protons'].map(p => p.id));
    
    // Перевіримо, може якийсь протон взагалі втратив ядро або отримав чуже?
    for(let p of plist) {
        if(p.nuclear && p.nuclear !== i.id) {
            console.log(`Протон ${p.id} має чуже ядро: ${p.nuclear}`);
        }
    }
}
            for (j of i['neutrons']) {
                j.multiplier2 = 5
            }
        } 
        for (let j of i['protons']) {
            if (i['protons'].length <= 2) {j.divfactor = 30} else {
                console.log("slowness")
            j.divfactor = 200 //i['protons'].length / 2
            }
        }
        for (let j of i['neutrons']) {
            if (i['neutrons'].length <= 5) {j.divfactor = 1} else {
            j.divfactor = i['neutrons'].length / 3
            }
        }
    }

    for (let j of temp) {
        let bossname = document.getElementById(j)

        if (bossname) {
        bossname.classList.remove('nt_boss')
        bossname.classList.add('nt')
        bossname.classList.zIndex = 4
        }
    }
    console.log(temp)
}
    
requestAnimationFrame(loop)
}


let count = 0
elbutton.addEventListener("click", (e) => {
    count++
    let el1 = document.createElement("div")
    el1.classList.add("el")
    el1.style.top = `${e.ClientX}px`
    el1.style.left = `${e.ClientY}px`
    el1.id = `el-${count}`

    
    document.body.appendChild(el1)
    elist.push(el1)
    el1.addEventListener("mousedown", () => {
    if (e.button === 0) {
    dragging = true
    toDraw = el1
    pending = false
        }})
    el1.addEventListener("contextmenu", () => {
        el1.nuclear = undefined
        el1.remove()
        let index = elist.indexOf(el1)
        if (index > -1) {
        elist.splice(index, 1)
    }})
    el1.addEventListener("auxclick", (e) => {
        clone(e, el1) 
    })
})
button4.addEventListener("click", () => {
    pause = !pause
    console.log(pause)
})
pbutton.addEventListener("click", (e) => {
    count++
    let p1 = document.createElement("div")
    p1.classList.add("pt")
    p1.style.top = `${e.ClientX}px`
    p1.style.left = `${e.ClientY}px`
    p1.id = `pr-${count}`

    
    document.body.appendChild(p1)
    plist.push(p1)
    p1.addEventListener("mousedown", () => {
    if (e.button === 0) {
    dragging = true
    toDraw = p1
    pending = false
        }})
    p1.addEventListener("contextmenu", () => {
        p1.nuclear = undefined
        p1.remove()
        let index = plist.indexOf(p1)
        if (index > -1) {
        plist.splice(index, 1)
    }})
    p1.addEventListener("auxclick", (e) => {
        if (e.button === 1) {
        clone(e, p1) 
        }
    })
})
nbutton.addEventListener("click", (e) => {
    count++
    let n1 = document.createElement("div")
    n1.classList.add("nt")
    n1.style.top = `${e.ClientX}px`
    n1.style.left = `${e.ClientY}px`
    n1.id = `nt-${count}`

    
    document.body.appendChild(n1)
    nlist.push(n1)
    n1.addEventListener("mousedown", (e) => {
        if (e.button === 0 && e.ctrlKey) {
            
            let nn = n1.nuclear
            let converted = nn.replace('nucl-', '')
            console.log(`press ${converted}`)
            let id = document.getElementById(converted)
            dragging = true
            toDraw = id
            pending = false
        }
       else if (e.button === 0 && !e.ctrlKey) {
    dragging = true
    toDraw = n1
    pending = false
    
        
    }})
    n1.addEventListener("auxclick", (e) => {
        clone(e, n1) 
    })
    n1.addEventListener("contextmenu", () => {
        n1.nuclear = undefined
        n1.remove()
        let index = nlist.indexOf(n1)
        if (index > -1) {
        nlist.splice(index, 1)
    }})
})
//     electron.addEventListener("mousedown", () => {
//     dragging = true
//     toDraw = electron
// })
//     proton.addEventListener("mousedown", () => {
//     dragging = true
//     toDraw = proton
// })
    window.addEventListener("mouseup", (e) => {
    dragging = false
    if (pending === true && e.button === 1) {
    lastcoordsx = e.clientX
    lastcoordsy = e.clientY
    console.log(lastcoordsx)
    select.style.width = Math.abs(lastcoordsx - tempcoordsx) + "px"
    select.style.height = Math.abs(lastcoordsy - tempcoordsy) + "px"
    console.log(select.style.width)
    pending = false
   
    }})
    window.addEventListener("mousemove", (e) => {
    if (dragging && !pending) {
        toDraw.style.left = e.clientX - 25 + "px"
        toDraw.style.top = e.clientY - 25 + "px"
    }
})

document.addEventListener('contextmenu', function(event) {
    event.preventDefault();
});

select.addEventListener('mousedown', (e) => {
    if (e.button === 0) {
    dragging = true
    toDraw = select
    pending = false
    // offsetxs = parseInt(select.style.left)
    // offsetys = parseInt(select.style.top)
    }
})
select.addEventListener('mouseup', (e) => {
    if (e.button === 0) {
        offsetx = parseInt(select.style.left)
        offsety = parseInt(select.style.top)
        console.log(offsetx - offsetxs)
    }
})
document.addEventListener('mousedown', (e) => {
    if (e.button === 1) {
        e.preventDefault()
        select.style.height = "20px"
        select.style.width = "20px"
        tempcoordsx = e.clientX
        tempcoordsy = e.clientY
        offsetxs = e.clientX
        offsetys = e.clientY

        pending = true

    } else {pending = false}
})

document.addEventListener('mousemove', (e) => {
    if (pending) {
    select.style.top = Math.min(tempcoordsy, e.clientY) + "px"
    select.style.left = Math.min(tempcoordsx, e.clientX) + "px"
    }
})


document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key.toLowerCase() === "c") {
        e.preventDefault()
        console.log("attempt")
        for (i of plist) {
            if (parseInt(i.style.left) > tempcoordsx && parseInt(i.style.left) < lastcoordsx) {
                if (parseInt(i.style.top) > tempcoordsy && parseInt(i.style.top) < lastcoordsy) {
                    // i.offsetxx = parseInt(i.style.left) - offsetxs
                    // i.offsetyy = parseInt(i.style.top) - offsetys
                    elementsbuffer.push(i)
                    console.log("copy")
                    offsetxs = parseInt(select.style.left)
                    offsetys = parseInt(select.style.top)
                }
            }
        }
        for (i of nlist) {
            if (parseInt(i.style.left) > tempcoordsx && parseInt(i.style.left) < lastcoordsx) {
                if (parseInt(i.style.top) > tempcoordsy && parseInt(i.style.top) < lastcoordsy) {
                    // i.offsetxx = parseInt(i.style.left) - offsetxs
                    // i.offsetyy = parseInt(i.style.top) - offsetys
                    elementsbuffer.push(i)
                    console.log("copy")
                    offsetxs = parseInt(select.style.left)
                    offsetys = parseInt(select.style.top)
                }
            }
        }
        for (i of elist) {
            if (parseInt(i.style.left) > tempcoordsx && parseInt(i.style.left) < lastcoordsx) {
                if (parseInt(i.style.top) > tempcoordsy && parseInt(i.style.top) < lastcoordsy) {
                    // i.offsetxx = parseInt(i.style.left) - offsetxs
                    // i.offsetyy = parseInt(i.style.top) - offsetys
                    elementsbuffer.push(i)
                    console.log("copy")
                    offsetxs = parseInt(select.style.left)
                    offsetys = parseInt(select.style.top)
                }
            }
        }
    }
    if (e.ctrlKey && e.key.toLowerCase() === "v") {
        e.preventDefault()
        for (i of elementsbuffer) {
            let obj = document.createElement("div")
            obj.classList.add(i.className)

            const allArrays = {plist, nlist, elist}
            const foundIn = Object.keys(allArrays).filter(key => allArrays[key].includes(i));
            // coordsx = offsetx - offsetxs
            // coordsy = offsety - offsetys
            // console.log(coordsx)
            // console.log(coordsy)
            deltax = offsetx - offsetxs
            deltay = offsety - offsetys 
            obj.id = `${foundIn}-${foundIn.length + 1}`
            obj.style.top = parseInt(i.style.top) + deltay + "px"
            obj.style.left = parseInt(i.style.left) + deltax + "px"
            document.body.appendChild(obj)
            obj.ncount = []
            obj.pcount = []
            obj.elcount = []
            obj.movex = 0
            obj.movey = 0
            obj.nuclear = undefined
            listmap[foundIn[0]].push(obj)
            
            console.log("paste")
            obj.addEventListener("contextmenu", () => {
        
        obj.remove()
        let index = listmap[foundIn[0]].indexOf(obj)
        if (index > -1) {
        listmap[foundIn[0]].splice(index, 1)
        obj.nuclear = undefined
    }}) 
        obj.addEventListener("mousedown", (e) => {
        if (e.button === 0) {
    dragging = true
    toDraw = obj
    pending = false
        }})
        obj.addEventListener("auxclick", (e) => {
            if (e.button === 1) {
        clone(e, obj) 
            }
    })
        
        }
    }
})

requestAnimationFrame(loop) 

function velocity_y(y, data) {
    slow = y * dt
    data.style.top = parseFloat(data.style.top) + slow + "px"
}

function velocity_x(x, data) {
    slow = x * dt
    data.style.left = parseFloat(data.style.left) + slow + "px"
}

function nearest(group, self) {
    let min = Infinity
    let mini = 0
    let cout = -1
    for (let i of group) {
    cout++
    let currentx = parseFloat(i.style.left) - parseFloat(self.style.left)
    let currenty = parseFloat(i.style.top) - parseFloat(self.style.top)
    let dis = Math.sqrt(Math.pow(currentx, 2) + Math.pow(currenty, 2)) 
    
    

    if (dis < min) {
        min = dis
        mini = cout

    } else {}
    
    

    }
    return group[mini]
}

function disto(group, self) {
    let min = Infinity
    let mini = 0
    let cout = -1
    for (let i of group) {
    cout++
    let currentx = parseFloat(i.style.left) - parseFloat(self.style.left)
    let currenty = parseFloat(i.style.top) - parseFloat(self.style.top)
    let dis = Math.sqrt(Math.pow(currentx, 2) + Math.pow(currenty, 2)) 
    
    

    if (dis < min) {
        min = dis
        mini = cout

    } else {}
    
    

    }
    return min
}

function clone(e, n1) {
    if (e.button === 1) {
            let n1cloned = n1.cloneNode(true)
            const allArrays = {plist, nlist, elist}
            const foundIn = Object.keys(allArrays).filter(key => allArrays[key].includes(n1));
            n1cloned.id = `${foundIn}-${foundIn.length + 1}`
            n1cloned.style.left = parseFloat(n1.style.left) + 100 + "px";
            n1cloned.style.top = parseFloat(n1.style.top) + 100 + "px";
            
            document.body.appendChild(n1cloned)
            listmap[foundIn[0]].push(n1cloned)

            
            console.log("click")
            n1cloned.ncount = []
            
        n1cloned.addEventListener("mousedown", (e) => {
             if (e.button === 0) {
               dragging = true
               toDraw = n1cloned
               pending = false
        }
        })
        n1cloned.addEventListener("contextmenu", () => {
        
        n1cloned.remove()
        let index = foundIn[0].indexOf(n1cloned)
        if (index > -1) {
        foundIn[0].splice(index, 1)
        n1cloned.nuclear = undefined
    }})
        n1cloned.addEventListener("auxclick", (e) => {
            if (e.button === 1) {
        clone(e, n1cloned) 
            }
    })

        }
}

