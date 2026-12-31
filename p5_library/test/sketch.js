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

    graph = makeBarChart({

        x: [0, 2, 4, 6, 8, 10, 12],
        y: [20, 40, 60, 80, 10, 20, 30],

        width: 500,
        height: 500,
    
        xLabel: "x",
        yLabel: "y",

        scale: 10,

        posx: 70,
        posy: 550,

        xTickCount: 10,
        yTickCount: 10,

        grid: true

    });

    graph = makeTable({

        width: 500,
        height: 500,

        posx: 50,
        posy: 50,
        
        headings: ["x", "y", "z"],
        datasets: [[1, 2, 3], [4, 5, 6], [7, 8, 9]],

        scale: 20

    });

    graph.drawPoints();
    graph.dataToArc();
    graph.drawPoints();
    graph.drawPoints();
    graph.drawPoints();
    graph.makeTable();
}
