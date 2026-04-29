import { createDeflate } from "node:zlib";
import { pool } from "./db"

export const createEvent = async(data: any)=>{
    const{title, description, date, venue, category, organizer}= data;

    const result= await pool.query(
        `insert into events (title, description, date, venue, category, organizer) values ($1, $2, $3, $4, $5, $6) returning *`, 
        [title, description, date, venue, category, organizer]
    );
    return result.rows[0];
}

export const getEventById = async(id: number)=>{
    const result= await pool.query(
        `select * from events where id= $1`, [id]
    )

    return result.rows[0];
}

export const getEvents= async(filters: any)=>{
    const {category, date, venue, search, page=1, limit=10}= filters;
    let query= `select * from events where 1=1`;
    const values: any[]= [];
    let index=1;
    
    if(category)
    {
        query+= `and category ilike $${index++}`;
        values.push(category);
    }

    if(date){
        query+= `and date = $${index++}`;
        values.push(date);
    }

    if(venue){
        query+= `and venue ilike $${index++}`;
        values.push(`%${venue}%`);
    }

    if(search){
        query+= `and (title ilike $${index} or organizer ilike $${index} or venue ilike $${index})`
        values.push(`%${search}%`);
        index++;
    }

    const offset= (page -1)*limit;
    query+= `order by date desc offset = $${index++} limit = $${index++}`;
    values.push(offset, limit);
    const results= await pool.query(query, values);
    return results.rows;
}