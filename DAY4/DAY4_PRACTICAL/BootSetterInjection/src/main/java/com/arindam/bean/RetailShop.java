package com.arindam.bean;

import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.Set;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;
@Component
@ConfigurationProperties(prefix = "myshop")
public class RetailShop {
private String rsid;
private String rsnm;
private List<String> consumer;
private Set<String> model;
private Map<String,Double> product;
private Properties status;
public RetailShop() {
	super();
	// TODO Auto-generated constructor stub
}
public RetailShop(String rsid, String rsnm, List<String> consumer, Set<String> model, Map<String, Double> product,
		Properties status) {
	super();
	this.rsid = rsid;
	this.rsnm = rsnm;
	this.consumer = consumer;
	this.model = model;
	this.product = product;
	this.status = status;
}
public String getRsid() {
	return rsid;
}
public void setRsid(String rsid) {
	this.rsid = rsid;
}
public String getRsnm() {
	return rsnm;
}
public void setRsnm(String rsnm) {
	this.rsnm = rsnm;
}
public List<String> getConsumer() {
	return consumer;
}
public void setConsumer(List<String> consumer) {
	this.consumer = consumer;
}
public Set<String> getModel() {
	return model;
}
public void setModel(Set<String> model) {
	this.model = model;
}
public Map<String, Double> getProduct() {
	return product;
}
public void setProduct(Map<String, Double> product) {
	this.product = product;
}
public Properties getStatus() {
	return status;
}
public void setStatus(Properties status) {
	this.status = status;
}
@Override
public String toString() {
	return "RetailShop [rsid=" + rsid + ", rsnm=" + rsnm + ", consumer=" + consumer + ", model=" + model + ", product="
			+ product + ", status=" + status + "]";
}

}
