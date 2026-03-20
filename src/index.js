const express = require("express");
const app = express();
const PORT = 3009;


const productRoutes = require("./routes/productRouters");

app.use(express.json());
app.use(productRoutes);

//menjalankan server
app.listen(PORT, () => {
    console.log(`berjalan di: ${PORT}`);
});