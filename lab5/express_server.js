import express from "express";
const app = express()
app.use(express.json());
const userData = [
    {
        id: 101,
        name: "Abc",
        email: "cm@abes.call.in"
    }
];
app.get("/",(req,res)=>{
    res.send("This is welcome message from server");
});
app.post("/")
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});