package in.sp.main;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import in.sp.main.service.EmailService;

@SpringBootTest
public class EmailTest 
{
	@Autowired
	private EmailService emailserv;
	
	@Test
    void testemail()
     {
    	  emailserv.sendemail("hello ashutosh i am intrested to ur work,glad to meet u !!");
     }
}