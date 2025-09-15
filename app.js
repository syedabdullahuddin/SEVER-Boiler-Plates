const express=require('express')
const app = express();
const PORT= 3000;
app.use(express.json())
app.use (express.urlencoded({extended: true}));


app.get(('/syed'), function (req, res, next) {
    res.send('Hello Mr.Syed Abdullah');
})
app.listen(PORT, ()=>{
    console.log('server is runing on ${PORT}')
})