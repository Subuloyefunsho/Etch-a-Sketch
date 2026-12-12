
const itemWrapper = document.querySelector('.container');
const inputBtn = document.querySelector('button'); // calculation for the total number of squares
let allGrids = [];

inputBtn.addEventListener('click', () =>{

        newGrid();
})

function newGrid(){
    let noOfItem = +prompt("enter the number of grid per side", 0);
    let totalSquare = noOfItem**2;

    if(noOfItem > 100){
        alert("Enter a value less than 100");
        return;
    }
    
    itemWrapper.innerHTML = '';
    allGrids.length = 0;

    for(let i = 0; i < totalSquare; i++){
        const item = document.createElement('div');
        let eventCount = 0;
        item.classList.add('gridItem');
        item.style.flex = `0 0 calc(100% / ${noOfItem})`;
        item.style.height = `calc(100% / ${noOfItem})`;
        itemWrapper.append(item);
        allGrids.push(item);
        item.addEventListener('mouseenter', () =>{
            eventCount++
            const randomColor = Math.floor(Math.random() * 360);
            item.style.backgroundColor = `hsl(${randomColor} 75% 60% / ${eventCount / 10})`;
        });
    }
}

itemWrapper.addEventListener('mouseleave', () => {
    allGrids.forEach((grid) => {
        grid.style.backgroundColor = ""
    });
});
