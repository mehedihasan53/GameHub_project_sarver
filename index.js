const express = require('express');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const cors = require('cors');
require('dotenv').config();
const port = process.env.PORT || 3000;

const app = express();
app.use(cors());
app.use(express.json());




const uri = "mongodb+srv://GameHubDB:egQCTDQDHlhneLe9@cluster0.ktf2bwl.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {

        await client.connect();

        const database = client.db('gameHub')
        const addGame = database.collection('games')

        // post or insert data
        app.post('/addUser', async (req, res) => {

            const user = req.body;
            const date = new Date();
            user.createdAt = date;

            console.log(user);
            const result = await addGame.insertOne(user);
            res.send(result);

        })

        // get data from database
        app.get('/addUser', async (req, res) => {
            const result = await addGame.find().toArray();
            res.send(result);
        })

        app.get('/addUser/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };
            const result = await addGame.findOne(query);
            res.send(result);
        })

        app.get('/my-game', async (req, res) => {
            const { email } = req.query;
            // console.log(email);
            const query = { email: email }
            const result = await addGame.find(query).toArray();
            res.send(result);
        })

        //   update data
        app.put('/addUser/:id', async (req, res) => {
            const id = req.params.id;
            const updatedData = req.body;

            console.log('Updating game:', id);
            console.log('New data:', updatedData);

            const filter = { _id: new ObjectId(id) };
            const updateDoc = {
                $set: updatedData
            };

            const result = await addGame.updateOne(filter, updateDoc);
            res.send(result);
        })


        // delete data
        app.delete('/delete/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };
            const result = await addGame.deleteOne(query);
            res.send(result);
        })


        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {

        // await client.close();
    }
}
run().catch(console.dir);

app.get('/', (req, res) => {
    res.send('Hello, Developer Mehedi!')
})

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`)
})