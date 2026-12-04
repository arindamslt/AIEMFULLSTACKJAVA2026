package com.arindam.client;

import java.util.Date;

import javax.persistence.EntityManager;
import javax.persistence.EntityManagerFactory;
import javax.persistence.EntityTransaction;
import javax.persistence.Persistence;

import com.arindam.entity.Customer;
import com.arindam.entity.Employee;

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
		em.persist(e1);
		em.persist(e2);
		tx.commit();//SAVING DATA PERMANENTLY
	}

}
