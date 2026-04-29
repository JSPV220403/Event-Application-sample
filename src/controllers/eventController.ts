import {Request, Response} from 'express';
import * as EventService from '../services/eventService';

let controller= {}

export const createEvent = async(req: Request, res: Response)=>{
    try{
        const event = await EventService.createEventService(req.body);
        res.status(201).json(event);
    }catch(err: any){
        res.status(400).json({message: err.message});
    }
}

export const getEventById= async(req: Request, res: Response)=>{
    const id= Number(req?.params?.id);
    const event= await EventService.getEvetByIdService(id);
    if(!event) return res.status(404).json({message: "Event not found"});
    res.json(event);
};

export const getEvents= async(req: Request, res: Response)=>{
    const events= await EventService.getEventsService(req?.body);
    res.json(events);
}