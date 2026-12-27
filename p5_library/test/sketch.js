let graph;

function setup() {

    createCanvas(600, 600);

    graph = makePieChart({
        x: [100, 234, 268, 2000, 2637],
        width: 500,
        posx: 300,
        posy: 300
    });

    graph = makeLineGraph({
        x: [1, 2, 3, 4, 5],
        y: [10, 15, 12, 20, 25],

        width: 500,
        height: 400,
    
        lineColour: "blue",
        lineThickness: 3,
        pointSize: 8,
        showPoints: true
    });

    graph = makeScatterGraph({
        x: [1, 2, 3, 4, 5],
        y: [5, 8, 7, 12, 15],
    
        width: 500,
        height: 400,
    
        pointColour: "red",
        pointSize: 10,
        showGrid: true
    });

    graph.dataToArc();
    graph.drawPoints();
    graph.drawPoints();
}
