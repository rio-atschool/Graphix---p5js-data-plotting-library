let graph;

function setup() {

    createCanvas(600, 600);
    
    graph = makeScatterGraph({
        x: [1, 2, 3, 4, 5], // data in a list
    
        width: /*number, size of the pie chart*/,
      
        posx: /*number, position of the graph, on x axis*/,
        posy: /*number, positon of the graph, on y axis*/,

        colorSelector: /*list, list the colors in hexacecimal for every data value, you can write "random" to randomise the colro shown or leave it blank for a full white.*/,

        labels: /*true or false, showing the quantity in each data*/,
        labelType: /*write "raw data" for the data you put in exact,ly and write "percentage" for the percentage of the data you put in*/
        
    });

}

function draw() {
    graph.dataToArc();
}
