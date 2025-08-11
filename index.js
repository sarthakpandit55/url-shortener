const express = require('express');
const {connectToMongoDB} = require('./connect');
const urlRoute = require('./routes/url');
const URL = require('./models/url');

const app = express();
const Port = 8001;

app.use(express.json());
app.use(express.urlencoded({extended : true}));

connectToMongoDB('mongodb://localhost:27017/short-url')
.then(() => console.log('connected to mongoDB'))

app.use('/url', urlRoute);

app.get('/:shortId', async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId
    }, 
    { 
        $push :{
        visitedHistory : {
            timestamp : Date.now(),
        },
        },
    });
    res.redirect(entry.redirectUrl);
});

app.listen(Port, ()=>console.log(`App is running on port ${Port}`))