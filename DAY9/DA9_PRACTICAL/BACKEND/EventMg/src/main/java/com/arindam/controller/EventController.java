package com.arindam.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.arindam.model.Event;

import com.arindam.service.EventService;

@RestController
@RequestMapping("/event")
@CrossOrigin(origins = "http://localhost:3000/")
public class EventController {
	@Autowired
	private EventService eservice;
	@PostMapping("/add")
	public ResponseEntity<String> addData(@RequestBody Event e)
	{
		String msg="EVENT ADDED SUCCESSFULLY";
		eservice.addData(e);
		return new ResponseEntity<String>(msg,HttpStatus.CREATED);
	}
	@GetMapping("/fetch")
    public ResponseEntity<List<Event>> getData()
    {
    	List<Event> elist=eservice.getData();
    	return new ResponseEntity<List<Event>>(elist,HttpStatus.OK);
    }
	@GetMapping("/fetch/{eventid}")
	public ResponseEntity<Event> getEvenIdData(@PathVariable String eventid)
	{
		Event  e=eservice.getEvenIdData(eventid);
		return new ResponseEntity<Event>(e,HttpStatus.OK);
	}
	@DeleteMapping("/del/{eventid}")
	public ResponseEntity<String> deleteData(@PathVariable String eventid)
	{
		String msg="EVENT DATA DELETED SUCCESSFULLY";
		eservice.deleteData(eventid);
		return new ResponseEntity<String>(msg,HttpStatus.OK);
	}
	@PutMapping("/upd/{eventid}")
	public ResponseEntity<Event> updateData(@PathVariable String eventid,@RequestBody Event ps)
	{
		Event pst=eservice.updateData(eventid, ps);
		return new ResponseEntity<Event>(pst,HttpStatus.OK);
	}
}
