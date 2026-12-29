function graphixAddon(p5, fn, lifecycles) {

    class Graph {
        constructor(options) {

            this.x = options.x || [];
            this.y = options.y || [];

            this.width = options.width || 500;
            this.height = options.height || 400;

            this.xLabel = options.xLabel || "X";
            this.yLabel = options.yLabel || "Y";

            this.scale = options.scale ?? 0;

            this.yMin = Math.min(...this.y);
            this.yMax = Math.max(...this.y);

            this.xMin = Math.min(...this.x);
            this.xMax = Math.max(...this.x);

            this.posx = options.posx ?? 50;
            this.posy = options.posy ?? p5.height - 50;

            this.xTickCount = options.xTickCount ?? 10;
            this.yTickCount = options.yTickCount ?? 10;

            this.grid = options.grid ?? false;
        }

        dataXToPixel(value) {
            return this.posx + ((value - this.xMin) / (this.xMax - this.xMin)) * this.width;
        }

        dataYToPixel(value) {
            return this.posy - (value / this.yMax) * this.height;
        }

        drawAxis(label_x, label_y) {

            textSize(this.scale);
            const offset_for_bar = 20

            // X axis - change if needed
            line(this.posx - offset_for_bar, this.posy, this.posx + this.width, this.posy);

            // Y axis
            line(this.posx - offset_for_bar, this.posy, this.posx - offset_for_bar, this.posy - this.height);

            // X label
            text(label_x, this.posx + (this.width / 2), this.posy + 40);

            // Y label
            push();
            translate(this.posx - 35 - offset_for_bar, this.posy - (this.height / 2));
            rotate(HALF_PI * 3);
            text(label_y, 0, 0);
            pop();

            // X ticks
            let gap_x = this.width / this.xTickCount;
            let valueGapX = (this.xMax - this.xMin) / this.xTickCount;

            for (let i = 0; i <= this.xTickCount; i++) {
                let x = this.posx + (i * gap_x);
                let value = this.xMin + (i * valueGapX);

                if (this.grid === true) {

                    line(x, this.posy + 10, x, this.posy - this.height);
                    text(value.toFixed(2), x, this.posy + 25);

                } else {
                    line(x, this.posy + 10, x, this.posy - 10);
                    text(value.toFixed(2), x, this.posy + 25);
                }
            }

            // Y ticks
            let gap_y = this.height / this.yTickCount;
            let valueGapY = this.yMax / this.yTickCount;

            for (let j = 0; j <= this.yTickCount; j++) {
                let y = this.posy - (j * gap_y);
                let value = j * valueGapY;

                if (this.grid === true) {
                    line(this.posx - offset_for_bar,y,this.posx - offset_for_bar + this.width + offset_for_bar,y);
                    text(value.toFixed(2), this.posx - offset_for_bar - 30, y);
                } else {
                    line(this.posx - offset_for_bar - 10,y,this.posx - offset_for_bar + 10,y);
                    text(value.toFixed(2), this.posx - offset_for_bar - 30, y);
                }  

            }
        }


        drawPoints() {

            if (this.x.length !== this.y.length) {
                throw new Error("The x and y datasets don't match!");
            }

            this.drawAxis(this.xLabel, this.yLabel);

            let yPixelLen = [];
            let xPixelLen = [];

            // Convert coordinates
            for (let i = 0; i < this.x.length; i++) {
                yPixelLen.push(this.dataYToPixel(this.y[i]));
                xPixelLen.push(this.dataXToPixel(this.x[i]));
            }
            
            strokeWeight(20);
            strokeCap(SQUARE);
            
            for (let k = 0; k < this.x.length; k++) {
                line(xPixelLen[k], this.posy, xPixelLen[k], yPixelLen[k]);
            }

            return {
                x: xPixelLen,
                y: yPixelLen
            };
        }
    }

    // Create a new scatter graph function inside p5.js
    fn.makeBarChart = function(options) {

        let graph = new Graph(options);

        return graph;
    };
}

// Register Graphix with p5.js
p5.registerAddon(graphixAddon);
 
