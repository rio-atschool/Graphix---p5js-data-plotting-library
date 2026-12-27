function graphixAddon(p5, fn, lifecycles) {
    class Graph {
        constructor(options) {
            this.x = options.x || [];

            this.width = options.width || 500;

            this.posx = options.posx ?? p5.width / 2
            this.posy = options.posy ?? p5.height / 2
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

            let angle_left = 0;
            for (let j = 0; j < angles.length; j++) {
                fill(Math.random() * 255, Math.random() * 255, Math.random() * 255);
                arc(this.posx, this.posy, this.width, this.width, angle_left, angle_left + angles[j]);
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