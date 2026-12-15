package com.arindam.model;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
@Entity
public class Event {
	@Id
	@Column(length = 10)
	private String eventid;
	@Column(length = 25,nullable = false)
	private String eventnm;
	private LocalDate eventdt;
	@Column(length = 15,nullable = false)
	private String eventtm;
	@Column(length = 25,nullable = false)
	private String category;
	@Column(length = 25,nullable = false)
	private String venue;
	private Double price;
	private String imgurl;
	public Event() {
		super();
		// TODO Auto-generated constructor stub
	}
	public Event(String eventid, String eventnm, LocalDate eventdt, String eventtm, String category, String venue,
			Double price, String imgurl) {
		super();
		this.eventid = eventid;
		this.eventnm = eventnm;
		this.eventdt = eventdt;
		this.eventtm = eventtm;
		this.category = category;
		this.venue = venue;
		this.price = price;
		this.imgurl = imgurl;
	}
	public String getEventid() {
		return eventid;
	}
	public void setEventid(String eventid) {
		this.eventid = eventid;
	}
	public String getEventnm() {
		return eventnm;
	}
	public void setEventnm(String eventnm) {
		this.eventnm = eventnm;
	}
	public LocalDate getEventdt() {
		return eventdt;
	}
	public void setEventdt(LocalDate eventdt) {
		this.eventdt = eventdt;
	}
	public String getEventtm() {
		return eventtm;
	}
	public void setEventtm(String eventtm) {
		this.eventtm = eventtm;
	}
	public String getCategory() {
		return category;
	}
	public void setCategory(String category) {
		this.category = category;
	}
	public String getVenue() {
		return venue;
	}
	public void setVenue(String venue) {
		this.venue = venue;
	}
	public Double getPrice() {
		return price;
	}
	public void setPrice(Double price) {
		this.price = price;
	}
	public String getImgurl() {
		return imgurl;
	}
	public void setImgurl(String imgurl) {
		this.imgurl = imgurl;
	}
	@Override
	public String toString() {
		return "Event [eventid=" + eventid + ", eventnm=" + eventnm + ", eventdt=" + eventdt + ", eventtm=" + eventtm
				+ ", category=" + category + ", venue=" + venue + ", price=" + price + ", imgurl=" + imgurl + "]";
	}
	
}
