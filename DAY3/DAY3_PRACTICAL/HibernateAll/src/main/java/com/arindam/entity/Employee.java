package com.arindam.entity;

import java.util.Date;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;
import javax.persistence.Temporal;
import javax.persistence.TemporalType;
@Entity
@Table(name="EMP")
public class Employee {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
private Integer eid;
	@Column(length = 25,nullable = false)
private String ename;
	@Column(name="edesig",length = 25)
private String desig;
private Double sal;
@Temporal(TemporalType.DATE)
private Date joindt;
@Temporal(TemporalType.TIMESTAMP)
private Date workhr;
public Employee() {
	super();
	// TODO Auto-generated constructor stub
}
public Employee(Integer eid, String ename, String desig, Double sal, Date joindt, Date workhr) {
	super();
	this.eid = eid;
	this.ename = ename;
	this.desig = desig;
	this.sal = sal;
	this.joindt = joindt;
	this.workhr = workhr;
}
public Integer getEid() {
	return eid;
}
public void setEid(Integer eid) {
	this.eid = eid;
}
public String getEname() {
	return ename;
}
public void setEname(String ename) {
	this.ename = ename;
}
public String getDesig() {
	return desig;
}
public void setDesig(String desig) {
	this.desig = desig;
}
public Double getSal() {
	return sal;
}
public void setSal(Double sal) {
	this.sal = sal;
}
public Date getJoindt() {
	return joindt;
}
public void setJoindt(Date joindt) {
	this.joindt = joindt;
}
public Date getWorkhr() {
	return workhr;
}
public void setWorkhr(Date workhr) {
	this.workhr = workhr;
}
@Override
public String toString() {
	return "Employee [eid=" + eid + ", ename=" + ename + ", desig=" + desig + ", sal=" + sal + ", joindt=" + joindt
			+ ", workhr=" + workhr + "]";
}

}
