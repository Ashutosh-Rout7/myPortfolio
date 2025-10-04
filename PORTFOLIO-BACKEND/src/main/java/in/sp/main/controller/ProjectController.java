package in.sp.main.controller;

import java.io.File;
import java.io.IOException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import in.sp.main.entity.Project;
import in.sp.main.service.ProjectService;

@RestController
public class ProjectController 
{
	@Autowired
	private ProjectService projectserv;

	@PostMapping("/set-project")
	public ResponseEntity<Project> addProject(
	        @RequestParam("title") String title,
	        @RequestParam("description") String description,
	        @RequestParam("techstack") String techstack,
	        @RequestParam("imageurl") MultipartFile file) throws IOException {

	    // ✅ Absolute path (Windows example)
	    String uploadDir = "E:/SPRING-BOOT1/PORTFOLIO-BACKEND/uploads/";

	    File uploadPath = new File(uploadDir);
	    if (!uploadPath.exists()) {
	        uploadPath.mkdirs(); // create if missing
	    }

	    File myfile = new File(uploadPath, file.getOriginalFilename());
	    file.transferTo(myfile);

	    String myimageUrl = "/uploads/" + file.getOriginalFilename();

	    Project project = new Project();
	    project.setTitle(title);
	    project.setDescription(description);
	    project.setTechstack(techstack);
	    project.setImageurl(myimageUrl);

	    projectserv.setprojectfields(project);

	    return ResponseEntity.ok(project);
	}


	@GetMapping("/get-project")
	public ResponseEntity<?> getmyproject()
	{
		return new ResponseEntity<>(projectserv.getprojectfields(),HttpStatus.OK);
	}
}
