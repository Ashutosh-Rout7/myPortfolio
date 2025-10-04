package in.sp.main.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import in.sp.main.entity.Skill;
import in.sp.main.service.SkillService;

@RestController
public class SkillController
{
	@Autowired
	private SkillService skillserv;
     
	@PostMapping("/set-skill")
	public ResponseEntity<?> setmyskills(@RequestBody Skill skill)
	{
		skillserv.setallskills(skill);
		return new ResponseEntity<>("skills set successfully",HttpStatus.OK);
	}
	
	@GetMapping("/get-skill")
	public ResponseEntity<?> getmyskills()
	{
		return new ResponseEntity<>(skillserv.getallskills(),HttpStatus.OK);
	}
}
