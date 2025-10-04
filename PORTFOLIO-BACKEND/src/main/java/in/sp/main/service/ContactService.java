package in.sp.main.service;

import java.util.List;

import in.sp.main.entity.Contact;

public interface ContactService 
{
    //set contact fields(name,email,phoneno,message)
	public void setcontactfields(Contact contact);
	
	
	//get contact fields(name,email,phoneno,message)
	  public List<Contact> getcontactfields();
}
