const {response} = require('express');
const Event = require('../models/event');

const getEvent = async(req,res = response) => {
    // const token = await generateJWT(uid, name);

    const events = await Event.find()
                    .populate('user','name');

    res.json({
        ok: true,
        events
    })
};

const createEvent = async(req,res = response) => {

    const event = new Event(req.body);

    try {

        event.user = req.uid;

        const savedEvent = await event.save();

        res.json({
            ok: true,
            event: savedEvent
        })
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Ocurrio un error'
        });
    }

    
}

const updateEvent = async(req,res = response) => {

    const eventId = req.params.id;
    const uid = req.uid;

    try {

        const event = await Event.findById(eventId);

        if(!event){
            return res.status(404).json({
                ok: false,
                msg: 'Evento no encontrado'
            });
        }

        if(event.user.toString() !== uid){
            return res.status(401).json({
                ok: false,
                msg: 'No tiene privilegio de edicion'
            });
        }

        const newEvent = {
            ...req.body,
            user: uid
        }

        const updateEvent = await Event.findByIdAndUpdate(eventId, newEvent, {new: true});

        res.json({
            ok: true,
            event: updateEvent
        });
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: 'Ocurrio un error'
        });
    }
    
}

const deleteEvent = async(req,res = response) => {

    const eventId = req.params.id;
    const uid = req.uid;

    try {
        
        const event = await Event.findById(eventId);

        if(!event){
            res.status(404).json({
                ok: false,
                msg: 'Evento no encontrado'
            });
        }

        if(event.user.toString() !== uid){
            res.status(401).json({
                ok: false,
                msg: 'No tiene privilegio de eliminacion'
            });
        }

        await Event.findByIdAndDelete(eventId, {new: true});

        res.json({
            ok: true
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'Ocurrio un error'
        });
    }

    res.json({
        ok: true,
        msg: 'deleteEvent'
    })
}

module.exports = {getEvent,createEvent,updateEvent,deleteEvent}