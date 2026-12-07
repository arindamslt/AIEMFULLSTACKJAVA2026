package com.arindam.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Student {
	@Id
private Integer rollno;
	@Column(length = 25,nullable = false)
private String sname;
	@Column(length = 10,nullable = false)
private String phno;
	@Column(length = 25,nullable = false)
private String sdept;
public Student() {
	super();
	// TODO Auto-generated constructor stub
}
public Student(Integer rollno, String sname, String phno, String sdept) {
	super();
	this.rollno = rollno;
	this.sname = sname;
	this.phno = phno;
	this.sdept = sdept;
}
public Integer getRollno() {
	return rollno;
}
public void setRollno(Integer rollno) {
	this.rollno = rollno;
}
public String getSname() {
	return sname;
}
public void setSname(String sname) {
	this.sname = sname;
}
public String getPhno() {
	return phno;
}
public void setPhno(String phno) {
	this.phno = phno;
}
public String getSdept() {
	return sdept;
}
public void setSdept(String sdept) {
	this.sdept = sdept;
}
@Override
public String toString() {
	return "Student [rollno=" + rollno + ", sname=" + sname + ", phno=" + phno + ", sdept=" + sdept + "]";
}

}
