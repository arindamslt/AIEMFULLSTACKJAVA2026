package com.arindam.client;

import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

import com.arindam.bean.Category;
import com.arindam.bean.Customer;
import com.arindam.bean.DBConn;
import com.arindam.bean.Employee;
import com.arindam.config.SpringConfig;

public class ClientApp {

	public static void main(String[] args) {
		// TODO Auto-generated method stub
ApplicationContext ac=new AnnotationConfigApplicationContext(SpringConfig.class);
   //  Customer cst=(Customer)ac.getBean("cs");
DBConn dbs=(DBConn) ac.getBean("db");    
//System.out.println(cst);
//System.out.println(dbs);
Employee e=(Employee)ac.getBean("emp");
//System.out.println(e);
Category cg=(Category)ac.getBean("cgs");
System.out.println(cg);
	}

}
