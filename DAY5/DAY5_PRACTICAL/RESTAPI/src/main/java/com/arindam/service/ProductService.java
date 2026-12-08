package com.arindam.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.arindam.model.Product;
import com.arindam.repository.ProductRepository;

@Service
public class ProductService {
	@Autowired
private ProductRepository prepo;
	public void addData(Product p)
	{
		prepo.save(p);//TABLE CREATED AND DATA SAVED
	}
	public List<Product> getData()
	{
		return prepo.findAll();
	}
	public Product getPidData(String pid)
	{
		return prepo.findById(pid).orElse(null);
	}
	public void deleteData(String pid)
	{
		Product pt=prepo.findById(pid).orElse(null);
		if(pt!=null)
		{
			prepo.delete(pt);
		}
	}
	public Product updateData(String pid,Product pst)
	{
		Product pt=prepo.findById(pid).orElse(null);
		if(pt!=null)
		{
			pt.setPname(pst.getPname());
			pt.setPqty(pst.getPqty());
			pt.setPrice(pst.getPrice());
			prepo.save(pt);
		}
		return pt;
	}
}
