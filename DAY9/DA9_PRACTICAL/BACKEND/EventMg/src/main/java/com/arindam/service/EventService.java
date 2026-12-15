package com.arindam.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.arindam.model.Event;

import com.arindam.repository.EventRepository;

@Service
public class EventService {
	@Autowired
private EventRepository erepo;
	public void addData(Event e)
	{
		erepo.save(e);
	}
	public List<Event> getData()
	{
		return erepo.findAll();
	}
	public Event getEvenIdData(String eventid)
	{
		return erepo.findById(eventid).orElse(null);
	}
	public void deleteData(String eventid)
	{
		Event pt=erepo.findById(eventid).orElse(null);
		if(pt!=null)
		{
			erepo.delete(pt);
		}
	}
	public Event updateData(String eventid,Event pst)
	{
		Event pt=erepo.findById(eventid).orElse(null);
		if(pt!=null)
		{
			pt.setEventdt(pst.getEventdt());
			pt.setEventtm(pst.getEventtm());
			pt.setPrice(pst.getPrice());
			erepo.save(pt);
		}
		return pt;
	}
}
