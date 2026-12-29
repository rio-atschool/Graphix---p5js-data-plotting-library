function graphixAddon(p5, fn, lifecycles) {
    class Graph {
        constructor(options) {
            this.x = options.x || [];

            this.width = options.width || 500;

            this.posx = options.posx ?? p5.width / 2
            this.posy = options.posy ?? p5.height / 2

            this.colorSelector = options.colorSelector ?? ["#ffffff"]

            this.labels = options.labels ?? false
            this.labelType = options.labelType ?? "raw data"
        }

        dataToArc() {
            if (this.x.length === 1) {
                fill(Math.random() * 255, Math.random() * 255, Math.random() * 255);
                circle(this.posx, this.posy, this.width);
                return;
            }
            let sum = this.x.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
            let angles = [];
            for(let i = 0; i < this.x.length; i++) {
                //angle in radians
                let angle = (this.x[i] / sum) * Math.PI * 2;
                angles.push(angle);
            }

            //labels
            let all_labels = [];
            if (this.labels === true) {
                if (this.labelType === "raw data") {
                    all_labels = this.x;
                } else if (this.labelType === "percentage") {
                    for (let i = 0; i < this.x.length; i++) {
                        let percentage = this.x[i] / this.x.reduce((accumulator, currentValue) => accumulator + currentValue, 0) * 100
                        all_labels.push(Number(percentage.toFixed(2)));
                    }
                }
            }

            let angle_left = 0;
            for (let j = 0; j < angles.length; j++) {
                if (this.colorSelector.length === this.x.length) {
                    fill(this.colorSelector[j]);
                } else if (this.colorSelector[0] === "random"){
                    fill(Math.random() * 255, Math.random() * 255, Math.random() * 255);
                } else {
                    fill("#ffffff");
                    console.error("The number of colors you put in is nit enough for every segment of the pie chart. lil bro");
                }
                arc(this.posx, this.posy, this.width, this.width, angle_left, angle_left + angles[j]);

                let middleAngle = angle_left + angles[j] / 2;

                let labelRadius = this.width / 1.9;

                let labelX = Math.cos(middleAngle) * labelRadius;
                let labelY = Math.sin(middleAngle) * labelRadius;
                push();
                translate(this.posx, this.posy);
                fill(0);
                textAlign(CENTER, CENTER);
                text(all_labels[j], labelX, labelY);
                pop();

                push();
                translate(this.posx, this.posy);
                rotate(angle_left + angles[j]);
                line(0, 0, this.width / 2, 0);
                pop();

                fill(0);

                angle_left += angles[j];
                
            }
    
    }
    
}

    // Create a new scatter graph function inside p5.js
    fn.makePieChart = function(options) {
        let graph = new Graph(options);
        return graph;
    };

}

p5.registerAddon(graphixAddon);
