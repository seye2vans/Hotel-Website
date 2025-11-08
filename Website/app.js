// Create 5 objects(5 rooms)

// Create an array to take customer info: 1. Name, 2. check in and 3. check out date)
// Create a function that resets the rooms everyday and check if theres any bookings for that day



// check if roomnumber is available everyday when the rooms are resizeTo


//check in function: Removes the selected room from [] available rooms and adds it to booked

// function check-in: returns the selected room back to available rooms for booking
// standardrooms.datset to access data in the array

// 1. Display available rooms and amount
// 2. choose your preferred room
// 3. Display booking form
// 4. OnCLick "Submit" change room availability to false

const rooms = [
    {
    standard: [
    {roomNumber: 100, roomType: "standard", roomPrice: "$100", roomAvailability: true},
    {roomNumber: 101, roomType: "standard", roomPrice: "$100", roomAvailability: true},
    {roomNumber: 102, roomType: "standard", roomPrice: "$100", roomAvailability: false},
    {roomNumber: 103, roomType: "standard", roomPrice: "$100", roomAvailability: false},
    {roomNumber: 104, roomType: "standard", roomPrice: "$100", roomAvailability: true},
    ]
},
{
    presidential:[
  

    {roomNumber: 105, roomType: "presidential", roomPrice: "$1000", roomAvailability: true},
    {roomNumber: 106, roomType: "presidential", roomPrice: "$1000", roomAvailability: true},
    {roomNumber: 107, roomType: "presidential", roomPrice: "$1000", roomAvailability: true},
    {roomNumber: 108, roomType: "presidential", roomPrice: "$1000", roomAvailability: true},
    {roomNumber: 109, roomType: "presidential", roomPrice: "$1000", roomAvailability: true}
    ]
}
];
const presidentialBtn = document.getElementById("presidential-suites");
const standardBtn = document.getElementById("standard-rooms");
var dispRoomPrice = document.getElementById("price");
var select1 = document.getElementById("room-number");
var standardRooms = rooms[0].standard;
var presidentialSuites = rooms[1].presidential;
var roomIndex = 0;
const submit = document.getElementById("submit");



standardBtn.addEventListener("click", function(){
    dispRoomPrice.innerHTML =`Standard Room Price: ${standardRooms[roomIndex].roomPrice}`;
    //remove any previous rooms that were being displayed
    reset();

    // create new element/room to be displayed        
    for(var i =0; i<standardRooms.length;i++){
        var standardDisplay = document.createElement("option");
        standardDisplay.setAttribute('id', standardRooms[i].roomNumber);
        standardDisplay.setAttribute('value', standardRooms[i].roomNumber);
        standardDisplay.innerHTML = standardRooms[i].roomNumber;    
        standardDisplay.dataset.roomAvailability = standardRooms[i].roomAvailability;
        standardDisplay.dataset.roomtype = standardRooms[i].roomType;
        
        //add css to class list below
        // standardDisplay.classList.add("");
        
        //      display room number if the roomAvailabity = true
        if (standardDisplay.dataset.roomAvailability == "true"){
            select1.append(standardDisplay);            
        }
        
    }
    if (!select1.firstChild){
        document.getElementById("finalspan").innerHTML = "OUT OF STANDARD ROOMS";
    }
});

presidentialBtn.addEventListener("click", function(){
    dispRoomPrice.innerHTML = `Presidential Suite Price: ${presidentialSuites[roomIndex].roomPrice}`;
    //remove previous display
    reset();
    //create elements to be appended
    for(var i=0; i<presidentialSuites.length;i++){
        var presidentialDisplay = document.createElement("option");
        presidentialDisplay.setAttribute('id', presidentialSuites[i].roomNumber);
        presidentialDisplay.setAttribute('value', presidentialSuites[i].roomNumber);
        presidentialDisplay.innerHTML = presidentialSuites[i].roomNumber;
        presidentialDisplay.dataset.roomtype = presidentialSuites[i].roomType;
        presidentialDisplay.dataset.roomAvailability = presidentialSuites[i].roomAvailability;

        //add css to each display using classList
        //presidentialDisplay.classList,add("");

        // display room number if room availability = true
        if (presidentialDisplay.dataset.roomAvailability == "true"){
            select1.append(presidentialDisplay); 
        }
        //if select1 does not have any parameters, display we do not have any available rooms at the moment

    }
    if (!select1.firstChild){
        document.getElementById("finalspan").innerHTML = "OUT OF PRESIDENTIAL SUITES";
    }
});







submit.addEventListener("click", function(e){
    e.preventDefault();

    

    //get the room selected when filling the form
    var getRooms = document.getElementById("room-number");
    var selectedRoom = getRooms.options[getRooms.selectedIndex]
    
    
    //assign the value of roomAvailability to false
    // selectedRoom.dataset.roomAvailability = "false";
    // console.log(selectedRoom.value);

    var roomPrototype
    if (selectedRoom.dataset.roomtype == "standard") {
        // roomPrototype = standardRooms;
        for(var i =0; i < standardRooms.length; i++){
            if (selectedRoom.value == standardRooms[i].roomNumber){
                standardRooms[i].roomAvailability= "false";                
            }
        }
        
    } else if(selectedRoom.dataset.roomtype == "presidential"){
        // roomPrototype = presidentialSuites;
        for(var i =0; i < presidentialSuites.length; i++){
            if (selectedRoom.value == presidentialSuites[i].roomNumber){
                presidentialSuites[i].roomAvailability= "false";                
            }
        }

    }
       
    
    //display you have successfully booked this room use this ticketID to get your room key
    document.getElementById("finalspan").innerHTML =   "Welcome to ROOM " + selectedRoom.value;
    setTimeout(callmeback, 2500);
    reset();
    function callmeback(){

        // var nextURL = './index.html';
        // var nextTitle = 'HOMEPAGE';
        // var nextState = {additionalInformation: 'YOU HAVE SUCCESSFULLY BOOKED ROOM ' + selectedRoom.value}

        // window.history.replaceState(nextState, nextTitle, nextURL);

        // var link = document.createElement('a');
        // link.href = 'https://www.google.com';
        // document.body.appendChild(link);
        
        document.getElementById("finalspan").innerHTML = "";
    }   
});





function reset(){
    while (select1.firstChild){
        select1.removeChild(select1.firstChild);
    }
}



