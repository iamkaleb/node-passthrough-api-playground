import express from 'express';
import patientRouter from './Routes/patientRouter.js'

const app = express();

app.use(express.json());
app.use('/patients', patientRouter);

app.use((error, req, res, next) => {
    console.error(error);
    res.status(500).json({error: "An internal server error occurred."});
})

app.listen(3001, () => {
    console.log('Server is running on port 3001');
});