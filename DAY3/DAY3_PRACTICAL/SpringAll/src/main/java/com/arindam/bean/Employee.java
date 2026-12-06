package com.arindam.bean;

import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.Set;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
@Component(value="emp")
public class Employee {
	@Value("${eid}")
private String eid;
	@Value("${ename}")
private String ename;
	@Value("${coleagues}")
private List<String> coleagues;
	@Value("${phno}")
private Set<String> phno;
	@Value("#{${purchase}}")
private Map<String,Double> purchase;
	@Value("#{${addr}}")
private Properties addr;
public Employee() {
	super();
	// TODO Auto-generated constructor stub
}
public Employee(String eid, String ename, List<String> coleagues, Set<String> phno, Map<String, Double> purchase,
		Properties addr) {
	super();
	this.eid = eid;
	this.ename = ename;
	this.coleagues = coleagues;
	this.phno = phno;
	this.purchase = purchase;
	this.addr = addr;
}
public String getEid() {
	return eid;
}
public void setEid(String eid) {
	this.eid = eid;
}
public String getEname() {
	return ename;
}
public void setEname(String ename) {
	this.ename = ename;
}
public List<String> getColeagues() {
	return coleagues;
}
public void setColeagues(List<String> coleagues) {
	this.coleagues = coleagues;
}
public Set<String> getPhno() {
	return phno;
}
public void setPhno(Set<String> phno) {
	this.phno = phno;
}
public Map<String, Double> getPurchase() {
	return purchase;
}
public void setPurchase(Map<String, Double> purchase) {
	this.purchase = purchase;
}
public Properties getAddr() {
	return addr;
}
public void setAddr(Properties addr) {
	this.addr = addr;
}
@Override
public String toString() {
	return "Employee [eid=" + eid + ", ename=" + ename + ", coleagues=" + coleagues + ", phno=" + phno + ", purchase="
			+ purchase + ", addr=" + addr + "]";
}

}
