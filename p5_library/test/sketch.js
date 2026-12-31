let graph;

function setup() {

    createCanvas(600, 600);
    
    graph = makeScatterGraph({
        x: [1, 2, 3, 4, 5], // x axis data in a list
        y: [5, 8, 7, 12, 15], // y axis data in a list
    
        width: /*number*/,
        height: /*number*/,

        xLabel: /*Text*/,
        yLabel: /*Text*/,

        scale: /*num, scale of text*/,
        posx: /*number, position of the graph, on x axis*/,
        posy: /*number, positon of the graph, on y axis*/,

        xTickCount: /*number, number of ticks on the x axis of the graph*/,
        yTickCount: /*number, number of ticks on the y axis of the graph*/,

        grid: /*True or False, weatehr you want a grid on your graoh based on your ticks*/   
        
    });

}

function draw() {
    graph.drawPoints();
}
