package com.arindam.client;

import java.util.Date;
import java.util.List;

import javax.persistence.EntityManager;
import javax.persistence.EntityManagerFactory;
import javax.persistence.EntityTransaction;
import javax.persistence.Persistence;
import javax.persistence.Query;

import com.arindam.entity.Adhar;
import com.arindam.entity.Candidate;
import com.arindam.entity.Customer;
import com.arindam.entity.Employee;
import com.arindam.entity.Product;

public class ClientApp {

	public static void main(String[] args) {
		// TODO Auto-generated method stub
   //READING FROM JDBC CONFIGURATION XML FILE
		EntityManagerFactory emf=Persistence.createEntityManagerFactory("AppDB");
		//Entity Manager create,insert,update,delete operation of table
		EntityManager em=emf.createEntityManager();
		EntityTransaction tx;//puprpose commit & ROLLBACk
		tx=em.getTransaction();//TRANSACTION CRFEATED
		tx.begin();//TRANSACTION STARTED
		Customer cs1=new Customer("C1","SAYAN","KOLKATA");// here object is record of table
		Employee e1=new Employee();
		Employee e2=new Employee();
		e1.setEname("AYAN");
		e1.setDesig("MANAGER");
		e1.setSal(65000.00);
		e1.setJoindt(new Date());
		e1.setWorkhr(new Date());
		e2.setEname("ANNANYA");
		e2.setDesig("HR");
		e2.setSal(45000.00);
		e2.setJoindt(new Date());
		e2.setWorkhr(new Date());
		//em.persist(cs1);//TABLE CREATED & ROW INSERTED
		//em.persist(e1);
		//em.persist(e2);
		Adhar ah1=new Adhar("ADH1", "KOLKATA");
		Adhar ah2=new Adhar("ADH2", "DELHI");
		Candidate cd1=new Candidate("C1","ROBIN",ah1);
		Candidate cd2=new Candidate("C2","AYAN",ah2);
		//em.persist(ah1);
		//em.persist(ah2);
		//em.persist(cd1);
		//em.persist(cd2);
		//INSERT OPERATION
		Product ps1=new Product("P1", "TV", 5, 25000.00);
		Product ps2=new Product("P2", "TAB", 15, 18000.00);
		//em.persist(ps1);
		//em.persist(ps2);
		/*System.out.println("DELETE DATA========");
		Product p=em.find(Product.class,"P2");
		if(p!=null)
		{
			em.remove(p);
		}*/
		System.out.println("UPDATE DATA==========");
		Product p=em.find(Product.class,"P1");
		if(p!=null)
		{
			p.setPname("LAPTOP");
			p.setPqty(25);
			p.setPrice(45000.00);
			em.merge(p);//means update table
		}
		System.out.println("FETCHING DATA USING HQL=====");
		String hql="from Product";
		Query query=em.createQuery(hql);
		List<Product> plist=query.getResultList();
		plist.stream().forEach(System.out::println);
		tx.commit();//SAVING DATA PERMANENTLY
	}

}
