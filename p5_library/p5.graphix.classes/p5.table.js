function graphixAddon(p5, fn, lifecycles) {

    class Graph {
        constructor(options) {

            this.width = options.width || 500;
            this.height = options.height || 400;

            this.posx = options.posx ?? 50;
            this.posy = options.posy ?? 50;

            this.headings = options.headings || ["x", "y", "z"]
            this.datasets = options.datasets|| [["a", "b", "c"], [1, 2, 3], [7, 8, 9]]

            this.scale = options.scale ?? false;
        }
        
        makeTable() {

            textSize(this.scale);
            textAlign(CENTER);
            //check if eligeble for making the table or not
            rect(this.posx, this.posy, this.width, this.height);
            if (this.datasets.length === this.headings.length){
                let len_datasets = [];
                for (let i = 0; i < this.datasets.length; i++) {
                    len_datasets.push(this.datasets[i].length)
                }
                let allEqual = new Set(len_datasets).size === 1;
                if (allEqual === true) {
                    this.createTable()
                } else {
                    console.error("the data in your table does not match up gng, equal proportioons gng");
                }
            } else {
                console.error("the data in your table does not match up gng, equal proportioons gng");
            }
        }

        createTable(){
            
            let no_of_headers = this.headings.length
            let no_of_rows = this.datasets[0].length + 1

            let gap_x = this.width / no_of_headers;
            let gap_y = this.height / no_of_rows;

            for (let i = 0; i <= no_of_rows; i++) {
                let y = this.posy + gap_y * i;
                line(this.posx, y, this.posx + this.width, y);
            }

            for (let i = 0; i < no_of_headers; i++){
                let x = this.posx + i * gap_x;
                line(x, this.posy, x, this.posy + this.height);;
            }

            //labelling things

            //data in table
            for (let i = 0; i < this.datasets[0].length; i++) {
                for (let j = 0; j < this.datasets.length; j++) {

                    let x = this.posx + j * gap_x + gap_x / 2;
                    let y = this.posy + (i + 1) * gap_y + gap_y / 2;

                    text(this.datasets[j][i], x, y);
                }
            }

            for (let j = 0; j < this.headings.length; j++) {
                text(this.headings[j], this.posx + gap_x / 2 + (gap_x) * j, this.posy + gap_y/2)
            }
        }

    }

    // Create a new scatter graph function inside p5.js
    fn.makeTable = function(options) {

        let graph = new Graph(options);

        return graph;
    };
}

// Register Graphix with p5.js
p5.registerAddon(graphixAddon);
 
