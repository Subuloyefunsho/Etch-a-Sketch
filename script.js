
const itemWrapper = document.querySelector('.container');
let noOfItem = 20;
let totalSquare = noOfItem**2; // calculation for the total number of squares
let allGrids = [];

for(let i = 0; i < totalSquare; i++){
    const item = document.createElement('div');
    item.classList.add('gridItem');
    item.style.flex = `0 0 calc(100% / ${noOfItem})`;
    item.style.height = `calc(100% / ${noOfItem})`;
    itemWrapper.append(item);
    allGrids.push(item);

    
}
console.log(allGrids);
allGrids.forEach((grid) => {
    grid.addEventListener('mouseenter', () => {
        grid.style.backgroundColor = '#000000';
    });
    itemWrapper.addEventListener('mouseleave', () =>{
        grid.style.backgroundColor = "";
    })
});


const items = document.querySelectorAll('.gridItem');
let numberOfItems = prompt("Enter the number of grid you want")
