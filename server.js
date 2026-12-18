const express = require('express');
const fs = require('fs')
const path = require('path')
const app = express();
const port = 3000;

// Tell Express to use EJS for templates
app.set('view engine', 'ejs');

// Serve CSS, images, and static files from the 'public' folder
app.use(express.static('public'));

app.get('/', (request, response) => {

    const jsonFilePath = path.join(__dirname, 'data', 'Andmed.json')

    fs.readFile(jsonFilePath, (error, dataFromFile) => {
        if(error) {
            console.error('Kui sa näed seda viga, siis ma kardan oma hinde pärast', error);
            return response.status(500).send('miski on väga pähh')
        }

        const jsonData = JSON.parse(dataFromFile);

        response.render('index', jsonData)

    })

});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
