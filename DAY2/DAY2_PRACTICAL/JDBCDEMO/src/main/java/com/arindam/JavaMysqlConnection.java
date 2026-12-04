package com.arindam;
import java.sql.*;
class TestConnection
{
	private Connection cn=null;
	private Statement st=null;
	private PreparedStatement ps=null;
	private ResultSet rs=null;
	private String select_sql="select * from customer";
	private String insert_sql="insert into customer values(?,?,?)";
	private String delete_sql="delete from customer where cid=?";
	private String update_sql="update customer set cname=?,cphno=? where cid=?";
	public void deleteData()
	{
		try
		{
		   Class.forName("com.mysql.cj.jdbc.Driver");//REGISTER AND LOAD THE JDBC DRIVER
		  //ESTABLISH THE COONECTION
		   cn=DriverManager.getConnection("jdbc:mysql://localhost:3306/JDBCDB","root","arindam");
		   ps=cn.prepareStatement(delete_sql);
		   ps.setString(1, "C3");
		 	ps.executeUpdate();//TABLE UPDATED
		}
		catch(ClassNotFoundException ce)
		{
			ce.printStackTrace();
		}
		catch(SQLException se)
		{
			se.printStackTrace();
		}
	}
	public void insertData()
	{
		try
		{
		   Class.forName("com.mysql.cj.jdbc.Driver");//REGISTER AND LOAD THE JDBC DRIVER
		  //ESTABLISH THE COONECTION
		   cn=DriverManager.getConnection("jdbc:mysql://localhost:3306/JDBCDB","root","arindam");
		   ps=cn.prepareStatement(insert_sql);
		   ps.setString(1, "C3");
		   ps.setString(2, "RAVI");
		   ps.setString(3, "323223");
		   ps.executeUpdate();//TABLE UPDATED
		}
		catch(ClassNotFoundException ce)
		{
			ce.printStackTrace();
		}
		catch(SQLException se)
		{
			se.printStackTrace();
		}
	}
	public void getData()
	{
		try
		{
		   Class.forName("com.mysql.cj.jdbc.Driver");//REGISTER AND LOAD THE JDBC DRIVER
		  //ESTABLISH THE COONECTION
		   cn=DriverManager.getConnection("jdbc:mysql://localhost:3306/JDBCDB","root","arindam");
		   //CREATE THE STATEMENT
		   st=cn.createStatement();
		   //EXECUTE THE STATEMENT AND STORING DATA INTO RESULTSET
		   rs=st.executeQuery(select_sql);
		   while(rs.next())
		   {
			   System.out.println(rs.getString(1));
			   System.out.println(rs.getString(2));
			   System.out.println(rs.getString(3));
		   }
		}
		catch(ClassNotFoundException ce)
		{
			ce.printStackTrace();
		}
		catch(SQLException se)
		{
			se.printStackTrace();
		}
	}
}
public class JavaMysqlConnection {

	public static void main(String[] args) {
		// TODO Auto-generated method stub
  TestConnection ts=new TestConnection();
  //ts.insertData();
  ts.deleteData();
  ts.getData();
	}

}
