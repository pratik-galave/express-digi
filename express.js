import express from 'express';

const app = express();
const port = 3000;

// app.get('/', (req, res) => {
//     res.status(200).send('Hello World, how you doing\n');  
// });

// app.get('/about', (req, res) => {
//     res.status(200).send('Hello World, what you doin on about page\n');  
// });

// app.get('/twiter', (req, res) => {
//     res.status(200).send('Hello World, what you doin on twiter page\n');  
// });

// app.get('/insta', (req, res) => {
//     res.status(200).send('Hello World, what you doin on insta page\n');  
// });

app.use(express.json());

let  users = [];
let nextid=1;

app.post('/teas',(req, res) => {
    const {name,price}=req.body;
    const tea={id:nextid++,name,price};
    users.push(tea);
    res.status(201).send(tea);
});
  
app.get('/teas',(req, res) => {
    res.status(200).send(users);
});

app.get('/teas/:id',(req, res) => {
    const tea= users.find(t => t.id===parseInt(req.params.id))  
    if(tea){
        res.status(200).send(tea);
    }else{
        res.status(404).send({message:'Tea not found'});
    } 
});

app.put('/teas/:id',(req, res) => {
    const tea= users.find(t => t.id===parseInt(req.params.id))  
    if(tea){
        const {name,price}=req.body;
        tea.name=name;
        tea.price=price;
        res.status(200).send(tea);
    }else{
        res.status(404).send({message:'Tea not found'});
    }
});

app.delete('/teas/:id',(req, res) => {
    const index= users.findIndex(t => t.id===parseInt(req.params.id));
    if(index!==-1){
        users.splice(index,1);
        res.status(204).send();
    }else{
        res.status(404).send({message:'Tea not found'});
    }
})

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});