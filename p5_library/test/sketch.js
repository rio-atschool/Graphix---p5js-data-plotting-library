let graph;

function setup() {

    createCanvas(600, 600);

    graph = makePieChart({
        x: [100, 234, 268, 2000, 2637],
        width: 500,
        posx: 300,
        posy: 300
    });

    graph.dataToArc()
}
