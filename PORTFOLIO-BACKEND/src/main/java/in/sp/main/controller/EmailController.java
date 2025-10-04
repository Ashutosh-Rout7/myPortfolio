package in.sp.main.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import in.sp.main.entity.Emailentity;
import in.sp.main.service.EmailService;

@RestController
public class EmailController
{
	@Autowired
	private EmailService emailserv;
	
	@PostMapping("/send-email")
	public ResponseEntity<String> sendemailmsg(@RequestBody Emailentity emailentity)
	{
		emailserv.sendemail(emailentity.getEmailmsg());
		return ResponseEntity.ok("email sended clearly");
	}

}
