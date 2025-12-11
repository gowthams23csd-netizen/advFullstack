import express from 'express';
import { createStudyPlan } from '../controllers/studyPlanController.js'


const router = express.Router();


router.post('/Studyplan', createStudyPlan);
 


export default router;
