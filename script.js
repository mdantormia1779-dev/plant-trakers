let thriveList=[];
let strugglingList=[]; 
let total=document.getElementById('total');
let thrive=document.getElementById('thrive');
let struggling=document.getElementById('struggling');
let currentStatus="all";

const allcardSection=document.getElementById('allCards');
const mainSection=document.querySelector('main');

const allFilterBtn=document.getElementById('allfilterBtn');
const thrivingBtn=document.getElementById('thrivingBtn');
const strugglingBtn=document.getElementById('strugglingBtn');

// filter section
const filterSection=document.getElementById('filtered-section');

// struggling section 
const strugglSection=document.getElementById('struggleing-section');

function calculateCount(){
    total.innerText=allcardSection.children.length;
    thrive.innerText=thriveList.length;
    struggling.innerText=strugglingList.length;
}

calculateCount();

function toggleStyle(id){

    allFilterBtn.classList.remove('bg-black','text-white');
    thrivingBtn.classList.remove('bg-black','text-white');
    strugglingBtn.classList.remove('bg-black','text-white');

    allFilterBtn.classList.add('bg-gray-300','text-black');
    thrivingBtn.classList.add('bg-gray-300','text-black');
    strugglingBtn.classList.add('bg-gray-300','text-black');

    const selected=document.getElementById(id);
    currentStatus=id

    selected.classList.remove('bg-gray-300','text-black')
    selected.classList.add('bg-black','text-white');
    // hide all section 
    allcardSection.classList.add("hidden");
    filterSection.classList.add("hidden");
    strugglSection.classList.add("hidden");
    if(id == 'thrivingBtn'){
        filterSection.classList.remove("hidden");
        renderthriving();
    }
    else if(id == 'allfilterBtn'){
        allcardSection.classList.remove("hidden");
    }
    else if(id == 'strugglingBtn'){
        strugglSection.classList.remove("hidden");
        renderStruggling();
    }
}


mainSection.addEventListener('click',function(event){
    if(event.target.classList.contains('thriving-btn')){
    let parentNodes=event.target.closest('.card');
    const plantName=parentNodes.querySelector('.plantName').innerText;
    const latinName=parentNodes.querySelector(".latinName").innerText;
    const light=parentNodes.querySelector(".light").innerText;
    const water=parentNodes.querySelector(".water").innerText;
    const status=parentNodes.querySelector(".status").innerText;
    parentNodes.querySelector(".status").innerText="Thrive";
    const cardInfo={
        plantName,
        latinName,
        light,
        water,
        status:"Thrive",
    };
    let findPlantName=thriveList.find(item => item.plantName == cardInfo.plantName);
    if(!findPlantName){
        thriveList.push(cardInfo);
    }
    strugglingList=strugglingList.filter(item => item.plantName !=cardInfo.plantName);
    if(currentStatus == 'thrivingBtn'){
        renderthriving();
    }
    if(currentStatus == 'strugglingBtn'){
        renderStruggling();
    }
    calculateCount();
    }
    else if(event.target.classList.contains('struggle-btn')){
    let parentNodes=event.target.closest('.card');
    const plantName=parentNodes.querySelector('.plantName').innerText;
    const latinName=parentNodes.querySelector(".latinName").innerText;
    const light=parentNodes.querySelector(".light").innerText;
    const water=parentNodes.querySelector(".water").innerText;
    const status=parentNodes.querySelector(".status").innerText;
    parentNodes.querySelector(".status").innerText="Struggling";
    const cardInfo={
        plantName,
        latinName,
        light,
        water,
        status:"Struggling",
    };
    let findPlantName=strugglingList.find(item => item.plantName == cardInfo.plantName);
    if(!findPlantName){
        strugglingList.push(cardInfo);
    }
    thriveList=thriveList.filter(item => item.plantName !=cardInfo.plantName);
    if(currentStatus == 'thrivingBtn'){
        renderthriving();
    }
    if(currentStatus == 'strugglingBtn'){
        renderStruggling();
    }
    calculateCount();
    }
})

function renderthriving(){
    filterSection.innerHTML="";
    for (let thrive of thriveList){
        let div=document.createElement('div');
        div.className="card flex justify-between p-8 border";
        div.innerHTML=`
        <!-- maincard left  -->
                <div class="space-y-6">
                    <div>
                        <p class="plantName text-4xl">${thrive.plantName}</p>
                        <p class="latinName">${thrive.latinName}</p>
                    </div>
                    <!-- part 2 -->
                    <div class="flex gap-3">
                        <p class="light bg-gray-200 px-5">${thrive.light}</p>
                        <p class="water bg-gray-200 px-5">${thrive.water}</p>
                    </div>
                    <!-- part - 3 -->
                    <p class="status">${thrive.status}</p>
                    <p class="notes">New leaf unfurling by the east window</p>
                    <!-- part 4 -->
                    <div class="flex gap-5">
                        <button class="thriving-btn bg-green-200 px-4 py-2">Thrive</button>
                        <button class="struggle-btn bg-red-200 px-4 py-2">Stuggle</button>
                    </div>
                </div>
                <!-- maincard left  -->
                <div>
                    <button class="delete-btn bg-red-200 text-red-600 px-6 py-2">Delete</button>
                </div>
        `
        filterSection.appendChild(div)
    }
}

function renderStruggling(){
    strugglSection.innerHTML="";
    for (let struggle of strugglingList){
        let div=document.createElement('div');
        div.className="card flex justify-between p-8 border";
        div.innerHTML=`
        <!-- maincard left  -->
                <div class="space-y-6">
                    <div>
                        <p class="plantName text-4xl">${struggle.plantName}</p>
                        <p class="latinName">${struggle.latinName}</p>
                    </div>
                    <!-- part 2 -->
                    <div class="flex gap-3">
                        <p class="light bg-gray-200 px-5">${struggle.light}</p>
                        <p class="water bg-gray-200 px-5">${struggle.water}</p>
                    </div>
                    <!-- part - 3 -->
                    <p class="status">${struggle.status}</p>
                    <p class="notes">New leaf unfurling by the east window</p>
                    <!-- part 4 -->
                    <div class="flex gap-5">
                        <button class="thriving-btn bg-green-200 px-4 py-2">Thrive</button>
                        <button class="struggle-btn bg-red-200 px-4 py-2">Stuggle</button>
                    </div>
                </div>
                <!-- maincard left  -->
                <div>
                    <button class="delete-btn bg-red-200 text-red-600 px-6 py-2">Delete</button>
                </div>
        `
        strugglSection.appendChild(div)
    }
}