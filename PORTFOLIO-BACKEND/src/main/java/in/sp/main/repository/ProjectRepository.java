package in.sp.main.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import in.sp.main.entity.Project;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long>
{

}
