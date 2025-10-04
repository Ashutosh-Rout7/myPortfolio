package in.sp.main.service;

import java.util.List;

import in.sp.main.entity.Skill;

public interface SkillService
{
	//setting all skills(name,proficiency)
	public void setallskills(Skill skill);
	
	//getting all skills(name,proficiency)
	public List<Skill> getallskills();

}
