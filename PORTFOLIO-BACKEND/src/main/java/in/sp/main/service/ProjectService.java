package in.sp.main.service;

import java.util.List;

import in.sp.main.entity.Project;

public interface ProjectService 
{
   //setting all projects fields(title,description,techstack,image,imagetype)
	public void setprojectfields(Project project);
	
	
	//getting all projects fields(title,description,techstack,image,imagetype)
	  public List<Project> getprojectfields();
}
