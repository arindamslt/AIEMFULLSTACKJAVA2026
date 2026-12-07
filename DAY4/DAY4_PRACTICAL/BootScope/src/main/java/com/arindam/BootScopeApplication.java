package com.arindam;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import com.arindam.bean.Item;

@SpringBootApplication
public class BootScopeApplication implements CommandLineRunner {
	@Autowired
private Item i1;
	@Autowired
private Item i2;
	public static void main(String[] args) {
		SpringApplication.run(BootScopeApplication.class, args);
	}
	@Override
	public void run(String... args) throws Exception {
		// TODO Auto-generated method stub
	 i1.setIcode("I1");	
	 i1.setInm("MOBILE");
	 i1.setIqty(5);
	 i1.setIprice(20000.00);
	 i2.setIcode("I2");
	 i2.setInm("LAPTOP");
	 i2.setIqty(10);
	 i2.setIprice(60000.00);
	 System.out.println(i1);
	 System.out.println(i2);
	}

}
