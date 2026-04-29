import * as EventModel from "../models/eventModel"

export const createEventService= (eventData: any)=>{
    if(!eventData.title) throw new Error('Title is required');
    return EventModel.createEvent(eventData);
}

export const getEventsService= (filter: any)=>{
    return EventModel.getEvents(filter);
}

export const getEvetByIdService= (id: number)=>{
    return EventModel.getEventById(id)
}