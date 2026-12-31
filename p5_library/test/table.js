let graph;

function setup() {

    createCanvas(600, 600);
    
    graph = makeScatterGraph({
      
        width: /*number, width of table */,
        height: /*number, height of table */,
      
        posx: /*number, position of the graph, on x axis*/,
        posy: /*number, positon of the graph, on y axis*/,

        headings: /*list, list your headings as strings like shown on the code*/,

        datasets: /*list, for every heading make one list within one list. eg for 3 headigs the array would look like [[], [], []]. Then in each array add your data and ensure that the sngth of each sub array is squal to sach other and is in the respective column*/,
        scale: /*number, sets the size of the texts in the graph*/
        
    });

}

function draw() {
    graph.dataToArc();
}
