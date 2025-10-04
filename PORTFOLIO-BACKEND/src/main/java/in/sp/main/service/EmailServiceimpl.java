package in.sp.main.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
public class EmailServiceimpl implements EmailService
{
	@Autowired
    private JavaMailSender mailsender;
	
	private Logger logger = LoggerFactory.getLogger(EmailServiceimpl.class);
	@Override
	public void sendemail(String visitormsg) 
	{
		MimeMessage mimemessage = mailsender.createMimeMessage();
		  try 
		  {
			MimeMessageHelper helper = new MimeMessageHelper(mimemessage,true, "UTF-8");
			  helper.setTo("ashutoshbiki786@gmail.com");
			  helper.setFrom("ashutoshbiki786@gmail.com");
			  helper.setSubject("Hello bhai message...");
			  
			  String finalHtml = "<h2> New Message From Portfolio</h2>" + "<p>" + visitormsg + "</p>";
			  helper.setText(finalHtml, true);
			  
			  mailsender.send(mimemessage);
			  logger.info("emeail message sent successfully !!");
		  } 
		  catch (MessagingException e) {
			System.out.println("email sending failed");
			e.printStackTrace();
		}
		
	}

}
