package com.arindam.bean;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

@Component
//@Scope("prototype")
//@Scope("singleton")
public class Item {
private String icode;
private String inm;
private Integer iqty;
private Double iprice;
public Item() {
	super();
	// TODO Auto-generated constructor stub
}
public Item(String icode, String inm, Integer iqty, Double iprice) {
	super();
	this.icode = icode;
	this.inm = inm;
	this.iqty = iqty;
	this.iprice = iprice;
}
public String getIcode() {
	return icode;
}
public void setIcode(String icode) {
	this.icode = icode;
}
public String getInm() {
	return inm;
}
public void setInm(String inm) {
	this.inm = inm;
}
public Integer getIqty() {
	return iqty;
}
public void setIqty(Integer iqty) {
	this.iqty = iqty;
}
public Double getIprice() {
	return iprice;
}
public void setIprice(Double iprice) {
	this.iprice = iprice;
}
@Override
public String toString() {
	return "Item [icode=" + icode + ", inm=" + inm + ", iqty=" + iqty + ", iprice=" + iprice + "]";
}

}
