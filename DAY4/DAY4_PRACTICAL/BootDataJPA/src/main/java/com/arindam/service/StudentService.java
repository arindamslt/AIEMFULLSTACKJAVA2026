package com.arindam.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.arindam.model.Student;
import com.arindam.repository.StudentRepository;
@Service //OBJECT CREATION+TRANSACTION MANAGEMENT
public class StudentService {
	@Autowired
private StudentRepository srepo;
	public void addData(Student s)
	{
		srepo.save(s);//TABLE CREATE AND DATA SAVED 
	}
	public List<Student> getData()
	{
		return srepo.findAll();
	}
	public Student getByRollno(Integer rollno)
	{
		return srepo.findById(rollno).orElse(null);
	}
	public void deleteData(Integer rollno)
	{
		Student sds=srepo.findById(rollno).orElse(null);
		if(sds!=null)
		{
			srepo.delete(sds);
		}
	}
	public void updateData(Integer rollno,Student st)
	{
		Student sds=srepo.findById(rollno).orElse(null);
		if(sds!=null)
		{
			sds.setSname(st.getSname());
			sds.setPhno(st.getPhno());
			sds.setSdept(st.getSdept());
			srepo.save(sds);
		}
	}
}