package in.sp.main.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import in.sp.main.entity.Project;
import in.sp.main.repository.ProjectRepository;

@Service
public class ProjectServiceimpl implements ProjectService
{
	@Autowired
	private ProjectRepository projectrepo;

	@Override
	public void setprojectfields(Project project) 
	{
		try {
			projectrepo.save(project);
		  } 
		catch (Exception e) {
			System.out.println("error occured");
			System.out.println(e.getMessage());
		}
	}

	@Override
	public List<Project> getprojectfields()
	{
		return projectrepo.findAll();
	}

}
