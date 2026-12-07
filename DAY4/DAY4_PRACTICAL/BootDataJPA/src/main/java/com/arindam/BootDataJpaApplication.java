package com.arindam;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import com.arindam.model.Student;
import com.arindam.service.StudentService;

@SpringBootApplication
public class BootDataJpaApplication implements CommandLineRunner {
	@Autowired
private StudentService sservice;
	public static void main(String[] args) {
		SpringApplication.run(BootDataJpaApplication.class, args);
	}
	@Override
	public void run(String... args) throws Exception {
		// TODO Auto-generated method stub
		Student sd1=new Student(1,"AJOY","76667","CSE");
		Student sd2=new Student(2,"ALOKE","3456","ECE");
		//sservice.addData(sd1);
		//sservice.addData(sd2);
		
		System.out.println("GETTING THE DATA BASED ON PRIMARY KEY====");
		Student st=sservice.getByRollno(1);
		System.out.println(st);
		System.out.println("DELETE DATA FROM TABLE");
		//sservice.deleteData(2);
		System.out.println("UPDATE DATA==========");
		Student updst=new Student(1, "JAYANTA", "766667","IT");
		sservice.updateData(1, updst);
		System.out.println("FETCHING DATA=======");
		List<Student> slist=sservice.getData();
		slist.stream().forEach(System.out::println);
	}

}
