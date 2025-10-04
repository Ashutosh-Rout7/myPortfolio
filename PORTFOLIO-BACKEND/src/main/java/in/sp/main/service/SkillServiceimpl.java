package in.sp.main.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import in.sp.main.entity.Skill;
import in.sp.main.repository.SkillRepository;

@Service
public class SkillServiceimpl implements SkillService
{
	@Autowired
	private SkillRepository skillrepo;

	@Override
	public void setallskills(Skill skill) 
	{
		try {
			skillrepo.save(skill);
		   } 
		  catch (Exception e) {
			  System.out.println("skills are set successfully");
			  System.out.println(e.getMessage());
		   }		
	}

	@Override
	public List<Skill> getallskills()
	{
		return skillrepo.findAll();
	}
   
}
