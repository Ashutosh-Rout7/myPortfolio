package in.sp.main.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import in.sp.main.entity.Contact;
import in.sp.main.service.ContactService;

@RestController
public class ContactController
{
	@Autowired
   private ContactService contactserv;
	
	@PostMapping("/set-contact")
	public ResponseEntity<?> setmycontact(@RequestBody Contact contact)
	{
		contactserv.setcontactfields(contact);
		return new ResponseEntity<>("contact set successfully",HttpStatus.OK);
	}
	
	@GetMapping("/get-contact")
	public ResponseEntity<?> getmycontact()
	{
		return new ResponseEntity<>(contactserv.getcontactfields(),HttpStatus.OK);
	}
}
