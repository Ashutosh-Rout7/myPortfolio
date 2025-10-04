package in.sp.main.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import in.sp.main.entity.Contact;
import in.sp.main.repository.ContactRepository;

@Service
public class ContactServiceimpl implements ContactService
{
	@Autowired
	private ContactRepository contactrepo;

	@Override
	public void setcontactfields(Contact contact) 
	{
		try {
			contactrepo.save(contact);
		  } 
		catch (Exception e) {
			System.out.println("error occured");
			System.out.println(e.getMessage());
		}
	}

	@Override
	public List<Contact> getcontactfields() 
	{
		return contactrepo.findAll();
	}

}
