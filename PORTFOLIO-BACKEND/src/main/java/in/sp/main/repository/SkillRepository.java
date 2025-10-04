package in.sp.main.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import in.sp.main.entity.Skill;

@Repository
public interface SkillRepository extends JpaRepository<Skill, Integer>
{
   
}
